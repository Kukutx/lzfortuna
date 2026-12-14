import { resolveChromePath } from "./chrome.mjs";
import { chromium } from "playwright-core";
import fs from "node:fs/promises";
import { loadQaProfile } from "./profile.mjs";
import { installServiceFixtures } from "./service-fixtures.mjs";
import { onlyFor, qaTemplate } from "./template.mjs";

const base = process.env.BASE_URL || "http://127.0.0.1:4181";
const chrome = resolveChromePath();
const results = [];
const profile = loadQaProfile();
const template = qaTemplate(profile);
const timelineFirstTitle = profile.about?.timeline?.[0]?.title;
const expectedPhotoCount = profile.features.photography ? profile.photography.images.length : 0;
const enabledProjects = (profile.projects ?? []).filter(
  (project) => profile.features.work && project.enabled,
);
const carouselProjects = enabledProjects.filter(
  (project) => project.media?.kind === "carousel",
);
const screensProjects = enabledProjects.filter(
  (project) => project.media?.kind === "screens",
);
const mobileProject = enabledProjects.find(
  (project) =>
    (project.media?.kind === "carousel"
      ? project.media.images.some((image) => image.mobile)
      : project.media?.image?.mobile),
);

const commonArgs = [
  "--renderer-process-limit=1",
  "--disable-gpu",
  "--disable-extensions",
  "--disable-component-update",
  "--no-first-run",
];

async function test(name, fn) {
  try {
    const detail = await fn();
    results.push({ name, ok: true, detail });
    console.log(
      `PASS ${name}${detail !== undefined ? ` :: ${JSON.stringify(detail)}` : ""}`,
    );
  } catch (error) {
    results.push({ name, ok: false, error: String(error) });
    console.log(`FAIL ${name} :: ${error}`);
  }
}

const assert = (value, message) => {
  if (!value) throw new Error(message);
};

async function absent(page, selector) {
  assert(await page.locator(selector).count() === 0, `disabled content rendered: ${selector}`);
  return { enabled: false };
}

async function launch(extraArgs = []) {
  return chromium.launch({
    executablePath: chrome,
    headless: true,
    args: [...commonArgs, ...extraArgs],
  });
}

// Every screens project shows its screens in content order, aligned, with
// `visible` of them in view and the rest reachable by scrolling the row.
async function checkScreenRows(page, visible) {
  const rows = page.locator(".work-item .screen-row__list");
  assert(
    (await rows.count()) === screensProjects.length,
    `expected ${screensProjects.length} screen rows`,
  );
  const checked = [];
  for (let index = 0; index < screensProjects.length; index++) {
    const project = screensProjects[index];
    const row = rows.nth(index);
    await row.scrollIntoViewIfNeeded();
    await row
      .locator("img")
      .evaluateAll((nodes) => Promise.all(nodes.map((img) => img.decode())));
    const state = await row.evaluate((list) => {
      const box = list.getBoundingClientRect();
      const nodes = [...list.children];
      const items = nodes.map((item) => item.getBoundingClientRect());
      const dots = [
        ...(list.parentElement?.querySelectorAll(".screen-row__dot") ?? []),
      ].filter((dot) => dot.getBoundingClientRect().width > 0);
      // Layout positions: the entrance animation moves screens vertically
      // with a transform until each one has come into view.
      return {
        alts: [...list.querySelectorAll("img")].map((img) => img.alt),
        inView: items.filter(
          (item) => item.left >= box.left - 1 && item.right <= box.right + 1,
        ).length,
        tops: new Set(nodes.map((item) => item.offsetTop)).size,
        heights: new Set(nodes.map((item) => item.offsetHeight)).size,
        scrollable: list.scrollWidth > list.clientWidth + 1,
        dots: dots.length,
      };
    });
    const screens = project.media.screens;
    assert(
      state.alts.join("|") === screens.map((screen) => screen.alt).join("|"),
      `${project.id}: screens out of order`,
    );
    assert(state.tops === 1 && state.heights === 1, `${project.id}: screens misaligned`);
    const expected = Math.min(visible, screens.length);
    assert(state.inView === expected, `${project.id}: ${state.inView}/${expected} screens in view`);
    assert(
      state.scrollable === screens.length > visible,
      `${project.id}: scrollable ${state.scrollable} with ${screens.length} screens`,
    );
    const positions = state.scrollable ? screens.length - visible + 1 : 0;
    assert(
      state.dots === positions,
      `${project.id}: ${state.dots} dots for ${positions} positions`,
    );
    const container = page.locator(".work-item .screen-row").nth(index);
    if (state.scrollable) {
      // A dot moves the row, the screen it reveals rises in, and the dot
      // follows the row.
      const dots = container.locator(".screen-row__dot:visible");
      await dots.last().click();
      await page.waitForFunction(
        (rowIndex) => {
          const list = document.querySelectorAll(
            ".work-item .screen-row__list",
          )[rowIndex];
          const box = list.getBoundingClientRect();
          const last = list.lastElementChild;
          const rect = last.getBoundingClientRect();
          return (
            rect.left >= box.left - 1 &&
            rect.right <= box.right + 1 &&
            getComputedStyle(last).opacity === "1"
          );
        },
        index,
        { timeout: 5000 },
      );
      assert(
        (await dots.last().getAttribute("aria-current")) === "true",
        `${project.id}: dots did not follow the row`,
      );
      await row.evaluate((list) => list.scrollTo({ left: 0 }));
    } else {
      // The card's media zooms under the pointer like every other card.
      await row.hover();
      await page.waitForFunction(
        (rowIndex) => {
          const element = document.querySelectorAll(".work-item .screen-row")[
            rowIndex
          ];
          return new DOMMatrix(getComputedStyle(element).transform).a > 1.02;
        },
        index,
        { timeout: 3000 },
      );
      await page.mouse.move(0, 0);
    }
    checked.push({
      project: project.id,
      inView: state.inView,
      scrollable: state.scrollable,
      dots: state.dots,
    });
  }
  return checked;
}

// The camera's lens, named by the words printed on it (WCAG 2.5.3).
const CAMERA_LENS =
  '[role="button"][aria-label="Tap lens to start the camera"]';

async function waitForHydratedElement(page, selector) {
  await page.waitForFunction(
    (value) => {
      const element = document.querySelector(value);
      return Boolean(
        element &&
          Object.keys(element).some(
            (key) =>
              key.startsWith("__reactProps$") || key.startsWith("__reactFiber$"),
          ),
      );
    },
    selector,
    { timeout: 10_000 },
  );
}

async function runHomeCore() {
  const browser = await launch();
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      acceptDownloads: true,
    });
    const page = await context.newPage();
    await installServiceFixtures(context, profile);
    const localBad = [];
    const consoleErrors = [];
    const requestFailures = [];
    page.on("response", (response) => {
      if (response.url().startsWith(base) && response.status() >= 400) {
        localBad.push({ url: response.url(), status: response.status() });
      }
    });
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("requestfailed", (request) => {
      requestFailures.push({
        url: request.url(),
        error: request.failure()?.errorText || "failed",
      });
    });
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(700);


    await test("designer cursors preserve reference desktop behavior", async () => {
      const designerOverlay = page.locator("[data-designer-overlay]");
      const userPointer = page.locator("[data-user-pointer]");
      await designerOverlay.waitFor({ state: "attached", timeout: 3000 });
      await userPointer.waitFor({ state: "attached", timeout: 3000 });
      await page.mouse.move(500, 300);
      await page.waitForTimeout(80);
      assert(
        await userPointer.getByText("You", { exact: true }).isVisible(),
        "reference You cursor is not visible on desktop",
      );
      assert(
        (await page.evaluate(() => getComputedStyle(document.body).cursor)) === "none",
        "native cursor is not hidden while the reference cursor treatment is active",
      );
      return { cursor: "You", nativeCursor: "none" };
    });

    // A brand with a project is a link that brings that Work card into view.
    // A brand with its own href (an employer, say) opens that page instead and
    // is not counted here.
    const linkedBrands = [
      ...(profile.hero.roleLine ?? []),
      ...(profile.hero.summary ?? []),
    ].filter(
      (segment) =>
        segment.brand?.project &&
        enabledProjects.some((project) => project.id === segment.brand.project),
    );
    await test("hero brands scroll to their project", async () => {
      const links = page.locator('a.hero-brand-inline[href^="#"]');
      assert(
        (await links.count()) === linkedBrands.length,
        `expected ${linkedBrands.length} linked brands, found ${await links.count()}`,
      );
      if (!linkedBrands.length) return { linked: 0 };
      const anchor = `work-${linkedBrands[0].brand.project}`;
      await links.first().click();
      await page.waitForFunction(
        (id) => {
          const box = document.getElementById(id)?.getBoundingClientRect();
          return Boolean(box) && box.top >= 0 && box.top < innerHeight / 2;
        },
        anchor,
        { timeout: 6000 },
      );
      assert(new URL(page.url()).hash === `#${anchor}`, "the address does not name the project");
      await page.evaluate(() => {
        window.__lenis?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        history.replaceState(null, "", location.pathname);
      });
      await page.waitForTimeout(500);
      return { linked: linkedBrands.length, project: anchor };
    });

    await test("hero greeting cycles", async () => {
      const first = (await page.locator(".hero-greeting").innerText()).trim();
      if (new Set(profile.hero.greetings).size === 1) {
        assert(first === `${profile.hero.greetings[0]},`, "single greeting differs from configuration");
        return { single: first };
      }
      await page.waitForFunction(
        (value) =>
          document.querySelector(".hero-greeting")?.textContent?.trim() !== value,
        first,
        { timeout: 5000 },
      );
      const second = (await page.locator(".hero-greeting").innerText()).trim();
      assert(first !== second, `greeting did not change: ${first}`);
      return { first, second };
    });

    await test("portrait cycles on click", async () => {
      const card = page.locator(".card-polaroid");
      const img = card.locator("img.polaroid-photo-image");
      const first = await img.getAttribute("src");
      await card.click();
      if (new Set(profile.hero.portraits).size === 1) {
        assert(await img.getAttribute("src") === first, "single portrait changed");
        return { single: first };
      }
      await page.waitForFunction(
        (value) =>
          document
            .querySelector("img.polaroid-photo-image")
            ?.getAttribute("src") !== value,
        first,
        { timeout: 5000 },
      );
      const second = await card
        .locator("img.polaroid-photo-image")
        .last()
        .getAttribute("src");
      assert(first !== second, "portrait source did not change");
      return { first, second };
    });

    await test("nav smooth-scroll About", async () => {
      if (!profile.features.about) return absent(page, '#about, .nav-links a[href="#about"]');
      if (!profile.site.navigation.some((item) => item.href === "#about")) return absent(page, '.nav-links a[href="#about"]');
      await page.locator('.nav-links a[href="#about"]').click();
      await page.waitForFunction(() => scrollY > 700, undefined, {
        timeout: 5000,
      });
      return { scrollY: Math.round(await page.evaluate(() => scrollY)) };
    });

    await test("About TLDR and Timeline switch", async () => {
      if (!profile.features.about) return absent(page, "#about");
      const root = page.locator("#about");
      const tldr = root
        .locator("button:visible")
        .filter({ hasText: "TL;DR" })
        .first();
      await tldr.click();
      await root.locator(".profile-about-content.is-tldr").waitFor({
        state: "attached",
        timeout: 3000,
      });
      const timeline = root
        .locator("button:visible")
        .filter({ hasText: "Timeline" })
        .first();
      await timeline.click();
      assert(timelineFirstTitle, "timeline config is empty");
      await root.getByText(timelineFirstTitle, { exact: true }).waitFor({
        state: "visible",
        timeout: 3000,
      });
      return { firstTitle: timelineFirstTitle };
    });

    await test("resume printer opens the sheet and downloads PDF", async () => {
      if (!profile.features.resume) return absent(page, ".resume-printer");
      // The sheet is fetched on demand, never with the page.
      assert(
        (await page.locator(".resume-paper img").count()) === 0,
        "the resume sheet loads with the page",
      );
      await page.evaluate(() => scrollTo(0, 0));
      await page.locator("button.resume-print-button").click();
      const downloadButton = page.locator("button.resume-download-button");
      await downloadButton.waitFor({ state: "visible", timeout: 7000 });
      // A click on the printed sheet opens it at reading size.
      const paper = page.locator(".resume-paper");
      await paper.click();
      const viewer = page.getByRole("dialog", { name: "Resume preview" });
      await viewer.waitFor({ state: "visible", timeout: 3000 });
      const sheet = viewer.locator("img");
      await page.waitForFunction(
        (element) => element?.complete && element.naturalWidth > 0,
        await sheet.elementHandle(),
        { timeout: 5000 },
      );
      assert(
        (await sheet.getAttribute("src")) === profile.site.resume.image,
        "the preview shows another sheet",
      );
      assert(
        await page.evaluate(() =>
          document
            .querySelector("dialog[open]")
            ?.contains(document.activeElement),
        ),
        "focus did not move into the preview",
      );
      // The keyboard reads a sheet taller than the screen.
      const scroller = await sheet.evaluateHandle((image) => image.parentElement);
      if (
        await scroller.evaluate((node) => node.scrollHeight > node.clientHeight + 1)
      ) {
        await page.keyboard.press("PageDown");
        await page.waitForFunction((node) => node.scrollTop > 0, scroller, {
          timeout: 3000,
        });
      }
      await page.keyboard.press("Escape");
      await viewer.waitFor({ state: "detached", timeout: 3000 });
      assert(
        await page.evaluate(() =>
          document.activeElement?.classList.contains("resume-paper"),
        ),
        "focus did not return to the sheet",
      );
      // The keyboard opens it from the sheet too.
      await page.keyboard.press("Enter");
      await viewer.waitFor({ state: "visible", timeout: 3000 });
      // A profile with a Word copy offers it next to the PDF.
      const docxLink = viewer.getByRole("link", { name: "Download DOCX" });
      if (profile.site.resume.docx) {
        const [docx] = await Promise.all([
          page.waitForEvent("download", { timeout: 5000 }),
          docxLink.click(),
        ]);
        const docxName = docx.suggestedFilename();
        assert(docxName.toLowerCase().endsWith(".docx"), `unexpected file ${docxName}`);
      } else {
        assert((await docxLink.count()) === 0, "a DOCX link without a DOCX");
      }
      await page.keyboard.press("Escape");
      await viewer.waitFor({ state: "detached", timeout: 3000 });
      const [download] = await Promise.all([
        page.waitForEvent("download", { timeout: 5000 }),
        downloadButton.click(),
      ]);
      const name = download.suggestedFilename();
      assert(name.toLowerCase().endsWith(".pdf"), `unexpected file ${name}`);
      // Download feeds the sheet back in, so later checks start from the plain hero.
      await page.waitForFunction(
        () =>
          document.querySelector(".resume-printer")?.className.trim() ===
          "resume-printer",
        undefined,
        { timeout: 8000 },
      );
      return { filename: name };
    });

    await test("contact hover cycles style/text", async () => {
      await page.evaluate(() => scrollTo(0, 0));
      await waitForHydratedElement(page, ".nav .cycle-btn");
      const btn = page.locator(".nav .cycle-btn");
      const first = (await btn.innerText()).trim();
      await btn.hover();
      await page.waitForFunction(
        (value) =>
          document.querySelector(".nav .cycle-btn")?.textContent?.trim() !==
          value,
        first,
        { timeout: 5000 },
      );
      const second = (await btn.innerText()).trim();
      assert(first !== second, "contact button did not cycle");
      return { first, second };
    });

    await test("offline screen appears and recovers", async () => {
      await context.setOffline(true);
      try {
        const offline = page.locator(".offline-screen");
        await offline.waitFor({ state: "visible", timeout: 2500 });
        assert(
          (await offline.innerText()).includes("No internet connection"),
          "offline message mismatch",
        );
        await context.setOffline(false);
        await offline.waitFor({ state: "detached", timeout: 4000 });
        return true;
      } finally {
        await context.setOffline(false);
      }
    });

    await test("weather widget respects its feature flag", async () => {
      if (!profile.features.weather) {
        const response = await context.request.get(`${base}/api/weather`);
        assert(response.status() === 404, "disabled weather endpoint is published");
        return absent(page, ".weather-label");
      }
      assert((await page.locator(".weather-label").innerText()).includes("21°"), "fixture temperature missing");
      return { state: "fresh" };
    });

    await test("time zone label follows configured daylight-saving rules", async () => {
      if (!profile.features.weather) return { enabled: false };
      const actual = await page.locator(".timezone-label").innerText();
      const expected = await page.evaluate(
        ({ locale, timeZone }) =>
          new Intl.DateTimeFormat(locale, { timeZone, timeZoneName: "short" })
            .formatToParts(new Date())
            .find((part) => part.type === "timeZoneName")?.value ?? "",
        {
          locale: profile.site.identity.locale,
          timeZone: profile.site.location.timeZone,
        },
      );
      assert(actual === expected, `time zone label ${actual} !== ${expected}`);
      return { label: actual };
    });

    await test("no same-origin 4xx/5xx during core homepage interactions", async () => {
      assert(localBad.length === 0, JSON.stringify(localBad));
      return true;
    });
    await test("no browser console errors during core homepage interactions", async () => {
      const relevant = consoleErrors.filter(
        (message) =>
          !message.includes("favicon") &&
          !message.includes("ERR_INTERNET_DISCONNECTED"),
      );
      assert(
        relevant.length === 0,
        JSON.stringify({ consoleErrors: relevant, requestFailures }),
      );
      return true;
    });

    await context.close();
  } finally {
    await browser.close().catch(() => {});
  }
}

async function runHomeMedia() {
  const browser = await launch();
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "domcontentloaded" });

    await test("carousel project controls", async () => {
      if (!carouselProjects.length) return { skipped: true };
      const carousels = page.locator(".media-carousel");
      assert(
        (await carousels.count()) === carouselProjects.length,
        `expected ${carouselProjects.length} carousels`,
      );
      const tested = [];
      for (let index = 0; index < carouselProjects.length; index++) {
        const project = carouselProjects[index];
        const carousel = carousels.nth(index);
        await carousel.scrollIntoViewIfNeeded();
        await carousel.hover();
        await page.waitForTimeout(250);
        const images = carousel.locator("img.media-carousel-image");
        const first = await images.last().getAttribute("src");
        if (project.media.images.length > 1) {
          await carousel.locator('button[aria-label="Next image"]').click();
          await page.waitForFunction(
            ({ carouselIndex, value }) => {
              const nodes = document.querySelectorAll(".media-carousel");
              return nodes[carouselIndex]
                ?.querySelector("img.media-carousel-image:last-of-type")
                ?.getAttribute("src") !== value;
            },
            { carouselIndex: index, value: first },
            { timeout: 3000 },
          );
        }
        const second = await images.last().getAttribute("src");
        if (project.media.images.length > 1) {
          assert(first !== second, `${project.id} carousel did not advance`);
        }
        assert(
          (await carousel.locator(".media-carousel-dot").count()) ===
            project.media.images.length,
          `${project.id}: expected ${project.media.images.length} dots`,
        );
        tested.push({ project: project.id, first, second });
      }
      return tested;
    });

    await test("screens projects show three aligned screens", async () => {
      if (!screensProjects.length) return { skipped: true };
      return checkScreenRows(page, 3);
    });

    await test("photography cards reveal on demand without stalled loaders", async () => {
      if (!profile.features.photography) return absent(page, "#photography");
      const section = page.locator("#photography");
      const cards = section.locator(".captures-grid > div");
      const count = await cards.count();
      assert(count === expectedPhotoCount, `photo cards ${count}/${expectedPhotoCount}`);
      for (let index = 0; index < count; index++) {
        await cards.nth(index).scrollIntoViewIfNeeded();
        await page.waitForFunction(
          (itemIndex) => {
            const card = document.querySelectorAll(
              "#photography .captures-grid > div",
            )[itemIndex];
            const img = card?.querySelector("img");
            return Boolean(
              img &&
                img.complete &&
                img.naturalWidth > 0 &&
                Number(getComputedStyle(img).opacity) >= 0.99,
            );
          },
          index,
          { timeout: 5000 },
        );
      }
      const state = await section.evaluate((root) => {
        const items = [...root.querySelectorAll(".captures-grid > div")];
        const visible = items.filter((card) => {
          const img = card.querySelector("img");
          return (
            img &&
            img.complete &&
            img.naturalWidth > 0 &&
            Number(getComputedStyle(img).opacity) >= 0.99
          );
        }).length;
        return {
          cards: items.length,
          visible,
          skeletons: root.querySelectorAll(".skeleton-loader").length,
        };
      });
      assert(
        state.visible === expectedPhotoCount,
        `visible photos ${state.visible}/${expectedPhotoCount}`,
      );
      assert(state.skeletons === 0, `stale skeletons ${state.skeletons}`);
      return state;
    });

    await test("photography lightbox keyboard navigation and close", async () => {
      if (!expectedPhotoCount) return absent(page, "#photography .captures-grid > div");
      const photo = page
        .locator("#photography .captures-grid")
        .locator(":scope > div")
        .first();
      await photo.scrollIntoViewIfNeeded();
      await photo.focus();
      await page.keyboard.press("Enter");
      const overlay = page.locator(".gallery-overlay");
      await overlay.waitFor({ state: "visible", timeout: 2000 });
      assert(
        await overlay.locator('[aria-label="Close gallery"]').evaluate(
          (button) => document.activeElement === button,
        ),
        "lightbox did not focus its close control",
      );
      assert(
        (await page.locator("body").evaluate((body) => body.style.overflow)) === "hidden",
        "lightbox did not lock background scrolling",
      );
      const counter = overlay
        .locator("div")
        .filter({ hasText: /^\d+ \/ \d+$/ })
        .last();
      const counter1 = await counter.innerText();
      await page.keyboard.press("ArrowRight");
      if (expectedPhotoCount > 1) await page.waitForFunction(
        (value) =>
          [...document.querySelectorAll(".gallery-overlay div")].some(
            (node) =>
              /^\d+ \/ \d+$/.test(node.textContent?.trim() || "") &&
              node.textContent.trim() !== value,
          ),
        counter1,
        { timeout: 3000 },
      );
      const counter2 = await counter.innerText();
      assert(expectedPhotoCount > 1 ? counter1 !== counter2 : counter1 === counter2, "lightbox index disagrees with its image count");
      await page.keyboard.press("Escape");
      await overlay.waitFor({ state: "detached", timeout: 2000 });
      assert(await photo.evaluate((card) => document.activeElement === card), "lightbox did not restore focus");
      assert(
        (await page.locator("body").evaluate((body) => body.style.overflow)) !== "hidden",
        "lightbox did not restore background scrolling",
      );
      return { counter1, counter2 };
    });

    await context.close();
  } finally {
    await browser.close().catch(() => {});
  }
}

async function runCamera() {
  const browser = await launch([
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ]);
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    });
    await context.grantPermissions(["camera"], { origin: base });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "domcontentloaded" });
    if (profile.features.photography) await waitForHydratedElement(page, CAMERA_LENS);

    await test("camera starts, captures, and exposes Retake/Download", async () => {
      if (!profile.features.photography) return absent(page, CAMERA_LENS);
      const lens = page.locator(CAMERA_LENS);
      await lens.scrollIntoViewIfNeeded();
      await lens.click();
      await page.waitForFunction(
        () => {
          const video = document.querySelector("video.lens-media");
          return video && video.readyState >= 2;
        },
        undefined,
        { timeout: 8000 },
      );
      const shutter = page.locator("button.shutter");
      assert(await shutter.isEnabled(), "shutter not enabled");
      await shutter.click();
      await page.getByRole("button", { name: "Retake" }).waitFor({
        state: "visible",
        timeout: 6000,
      });
      await page.getByRole("button", { name: /Download/ }).waitFor({
        state: "visible",
        timeout: 2000,
      });
      return true;
    });

    await context.close();
  } finally {
    await browser.close().catch(() => {});
  }
}

async function runMobile() {
  const browser = await launch();
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    await installServiceFixtures(context, profile, base);
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await waitForHydratedElement(page, "button.mobile-menu-toggle");

    await test("mobile menu opens and scrolls", async () => {
      const toggle = page.locator("button.mobile-menu-toggle");
      await toggle.click();
      assert(
        (await page.locator(".mobile-nav-overlay.open").count()) === 1,
        "overlay not open",
      );
      const about = page.locator('.mobile-nav-menu a[href^="#"]:not([href="#home"])').first();
      if (!await about.count()) {
        await page.keyboard.press("Escape");
        assert(await toggle.getAttribute("aria-expanded") === "false", "empty section menu did not close");
        return { sectionLinks: 0 };
      }
      await about.waitFor({ state: "visible" });
      await about.dispatchEvent("click");
      await page.waitForFunction(() => scrollY > 700, undefined, {
        timeout: 5000,
      });
      // Reaching the section is not the end of Lenis's animation. Otherwise
      // the next test's native scroll can be overwritten before a lazy image
      // enters the viewport, making currentSrc stay empty indefinitely.
      await page.waitForFunction(() => !window.__lenis?.isScrolling);
      return true;
    });

    await test("mobile screens projects show two and scroll to the rest", async () => {
      if (!screensProjects.length) return { skipped: true };
      return checkScreenRows(page, 2);
    });

    await test("mobile uses configured art-directed work image", async () => {
      if (!mobileProject) return { skipped: true };
      const selector = `.work-list > .work-item:nth-child(${enabledProjects.indexOf(mobileProject) + 1}) .work-image-container img`;
      const image = page.locator(selector);
      await image.scrollIntoViewIfNeeded();
      const expected =
        mobileProject.media.kind === "carousel"
          ? (mobileProject.media.images[0].mobile ?? mobileProject.media.images[0].src)
          : (mobileProject.media.image.mobile ?? mobileProject.media.image.src);
      await page.waitForFunction(
        ({ value, src }) => {
          const image = document.querySelector(value);
          if (!image?.currentSrc) return false;
          const selected = new URL(image.currentSrc, location.href);
          return (selected.searchParams.get("url") ?? selected.pathname) === src;
        },
        { value: selector, src: expected },
        { timeout: 5000 },
      );
      const src = await image.evaluate((element) => {
        const selected = new URL(element.currentSrc, location.href);
        return selected.searchParams.get("url") ?? selected.pathname;
      });
      assert(src === expected, `unexpected ${src}`);
      return { project: mobileProject.id, src };
    });

    await test("mobile camera controls remain available", async () => {
      if (!profile.features.photography) return absent(page, CAMERA_LENS);
      const count = await page.locator(CAMERA_LENS).count();
      assert(count === 1, `camera lens count ${count}`);
      return true;
    });

    await context.close();
  } finally {
    await browser.close().catch(() => {});
  }
}

// A shop's checks follow its store block; everything above is Classic's.
if (template.store) {
  await import("./store-functionality.mjs");
} else if (!onlyFor(template, template.classic, "Classic functionality")) {
  await runHomeCore();
  await runHomeMedia();
  await runCamera();
  await runMobile();
  await writeReport();
}

async function writeReport() {
  const failed = results.filter((result) => !result.ok);
  const summary = {
    total: results.length,
    passed: results.length - failed.length,
    failed: failed.length,
    failures: failed,
  };
  await fs.writeFile(
    "qa/functionality-report.json",
    JSON.stringify({ base, summary, results }, null, 2),
  );
  console.log("\nSUMMARY", JSON.stringify(summary, null, 2));
  process.exitCode = failed.length ? 1 : 0;
}
