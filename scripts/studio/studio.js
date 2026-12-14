const token = document.querySelector('meta[name="studio-token"]').content;
const zh = navigator.language.toLowerCase().startsWith("zh");
const text = zh
  ? {
      title: "FolioWeave 工作台",
      intro:
        "选一个你喜欢的样子。预览用的是你自己的内容，点“使用”之前什么都不会改。",
      personal: "个人网站",
      store: "商店",
      plugins: "插件",
      content: "内容",
      contentIntro:
        "一次改 site.json 的一部分。保存时会用和构建一样的规则检查并发布；检查不过就什么都不写。",
      discard: "放弃修改",
      save: "保存并发布",
      editing: (k) => `${blockName(k)}（${k}），JSON 格式`,
      invalidJson: (m) => `JSON 写法有误：${m}`,
      contentSaved: (k) =>
        `${blockName(k)} 已保存并发布。正在运行的 npm run dev 会自动更新。`,
      unsaved: "当前部分有没保存的修改，确定放弃吗？",
      current: "当前",
      preview: "用我的内容预览",
      use: "使用这个模板",
      useSample: "使用（先填入示例店铺资料）",
      needs: (blocks) =>
        `需要 ${blocks.map(name).join("、")}；你的资料里还没有。`,
      starting: (n) => `正在启动 ${n} 的预览…第一次打开大约要 15 秒。`,
      ready: (n) => `${n} 的预览好了：`,
      openPreview: "打开预览 ↗",
      stopPreview: "停止预览",
      dismiss: "关闭",
      saved: "已保存。重启 npm run dev 后，你的网站就会用上它。",
      failed: "没有成功：",
      confirmUse: (n) => `把网站换成 ${n}？内容和其他模板的设置都会保留。`,
      confirmSample: (n) =>
        `${n} 需要店铺资料。先把示例资料填进你的 site.json，之后再改成你自己的？`,
    }
  : {
      title: "FolioWeave Studio",
      intro:
        "Choose how your site looks. Previews use your own content and change nothing until you apply a template.",
      personal: "Personal sites",
      store: "Stores",
      plugins: "Plugins",
      content: "Content",
      contentIntro:
        "Edit one part of site.json at a time. Saving checks it with the same validation as a build and publishes it; nothing is written if it fails.",
      discard: "Discard changes",
      save: "Save and publish",
      editing: (k) => `${blockName(k)} (${k}), as JSON`,
      invalidJson: (m) => `This is not valid JSON: ${m}`,
      contentSaved: (k) =>
        `${blockName(k)} is saved and published. A running npm run dev picks it up on its own.`,
      unsaved: "This part has unsaved changes. Discard them?",
      current: "Current",
      preview: "Preview with my content",
      use: "Use this template",
      useSample: "Use, starting from sample shop details",
      needs: (blocks) =>
        `Needs ${blocks.map(name).join(", ")}, which your profile does not have yet.`,
      starting: (n) =>
        `Starting a preview of ${n}… the first load takes about 15 seconds.`,
      ready: (n) => `The preview of ${n} is ready: `,
      openPreview: "Open preview ↗",
      stopPreview: "Stop preview",
      dismiss: "Dismiss",
      saved: "Saved. Restart npm run dev to see it on your site.",
      failed: "That did not work: ",
      confirmUse: (n) =>
        `Switch the site to ${n}? Your content and other templates' settings are kept.`,
      confirmSample: (n) =>
        `${n} needs shop details. Add the sample details to your site.json now, to replace with your own later?`,
    };
function name(block) {
  const names = zh
    ? {
        store: "店铺资料",
        photography: "摄影",
        footerBook: "页脚书摘",
        interlude: "插曲",
      }
    : {
        store: "shop details",
        photography: "photography",
        footerBook: "a footer book",
        interlude: "an interlude",
      };
  return names[block] ?? block;
}

function blockName(key) {
  const names = zh
    ? {
        site: "网站与身份",
        features: "功能开关",
        hero: "首屏",
        about: "关于",
        projects: "项目",
        photography: "摄影",
        blog: "博客",
        footerBook: "页脚书摘",
        seo: "搜索与分享",
        interlude: "插曲",
        store: "店铺资料",
        deployment: "部署",
      }
    : {
        site: "Site and identity",
        features: "Features",
        hero: "Opening",
        about: "About",
        projects: "Projects",
        photography: "Photography",
        blog: "Blog",
        footerBook: "Footer book",
        seo: "Search and sharing",
        interlude: "Interlude",
        store: "Shop details",
        deployment: "Deployment",
      };
  return names[key] ?? key;
}

for (const element of document.querySelectorAll("[data-text]")) {
  const value = text[element.dataset.text];
  if (typeof value === "string") element.textContent = value;
}
document.documentElement.lang = zh ? "zh-CN" : "en";
document.title = text.title;

let state;
/** Gallery text in the browser's language when a manifest offers it. */
const language = navigator.language;
function localize(next) {
  const pick = (item) => {
    const t =
      item.translations?.[language] ??
      item.translations?.[language.split("-")[0]];
    return {
      ...item,
      name: t?.name ?? item.name,
      description: t?.description ?? item.description,
    };
  };
  return {
    ...next,
    templates: next.templates.map(pick),
    plugins: next.plugins.map(pick),
  };
}
let category = "personal";
let busy = false;
let watching = null;
const status = document.getElementById("status");

/** One message at a time in the status bar; the reader can always close it. */
function say(message, { kind = "info", link } = {}) {
  status.hidden = false;
  status.dataset.kind = kind;
  const words = document.createElement("span");
  words.className = "status-text";
  words.textContent = message;
  const parts = [words];
  if (link) {
    const anchor = document.createElement("a");
    anchor.href = link;
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
    anchor.textContent = text.openPreview;
    const stop = document.createElement("button");
    stop.type = "button";
    stop.className = "stop";
    stop.textContent = text.stopPreview;
    stop.addEventListener("click", async () => {
      state = localize(await post("/api/preview/stop"));
      status.hidden = true;
      render();
    });
    parts.push(anchor, stop);
  } else {
    const close = document.createElement("button");
    close.type = "button";
    close.className = "stop";
    close.textContent = text.dismiss;
    close.addEventListener("click", () => {
      status.hidden = true;
    });
    parts.push(close);
  }
  status.replaceChildren(...parts);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !status.hidden && !state?.preview)
    status.hidden = true;
});

async function post(path, body = {}) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "X-Studio-Token": token, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

async function load() {
  const response = await fetch("/api/state");
  state = localize(await response.json());
  render();
  followPreview();
}

function render() {
  for (const tab of document.querySelectorAll(".tabs [role=tab]")) {
    const count = state.templates.filter(
      (template) => template.category === tab.dataset.category,
    ).length;
    tab.querySelector(".count").textContent = String(count);
    tab.hidden = count === 0;
    const selected = tab.dataset.category === category;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  document
    .getElementById("gallery")
    .setAttribute("aria-labelledby", `tab-${category}`);
  document.querySelector(".main").setAttribute("aria-busy", String(busy));
  const grid = document.getElementById("grid");
  const card = document.getElementById("card");
  grid.replaceChildren(
    ...state.templates
      .filter((template) => template.category === category)
      .map((template, index) => {
        const item = card.content.firstElementChild.cloneNode(true);
        item.dataset.current = String(template.current);
        const thumb = item.querySelector(".thumb");
        if (template.preview) {
          thumb.dataset.image = "";
          thumb.style.backgroundImage = `url("${template.preview}")`;
          thumb.setAttribute("role", "img");
          thumb.setAttribute("aria-label", template.name);
        } else item.querySelector(".placeholder").textContent = template.name;
        item.querySelector(".idx").textContent = String(index + 1).padStart(
          2,
          "0",
        );
        const title = item.querySelector(".name");
        title.textContent = template.name;
        // Every card has the same two buttons: their descriptions say whose.
        title.id = `name-${template.id}`;
        item.querySelector(".current").textContent = text.current;
        item.querySelector(".tag").textContent = template.description;
        item.querySelector(".needs").textContent = template.missing.length
          ? text.needs(template.missing)
          : "";
        const preview = item.querySelector(".preview");
        preview.textContent = text.preview;
        preview.disabled = busy;
        preview.setAttribute("aria-describedby", title.id);
        preview.addEventListener("click", () => openPreview(template));
        const use = item.querySelector(".use");
        const needsSample = template.missing.length > 0;
        use.textContent =
          needsSample && template.sample ? text.useSample : text.use;
        use.disabled =
          busy || template.current || (needsSample && !template.sample);
        use.setAttribute("aria-describedby", title.id);
        use.addEventListener("click", () => useTemplate(template));
        return item;
      }),
  );
  const list = document.getElementById("plugins");
  const row = document.getElementById("plugin");
  list.replaceChildren(
    ...state.plugins.map((plugin) => {
      const item = row.content.firstElementChild.cloneNode(true);
      item.querySelector(".plugin-name").textContent = plugin.name;
      item.querySelector(".plugin-description").textContent =
        plugin.description;
      const toggle = item.querySelector(".switch");
      toggle.setAttribute("aria-checked", String(plugin.enabled));
      toggle.setAttribute("aria-label", plugin.name);
      toggle.disabled = busy;
      toggle.addEventListener("click", () => setPlugin(plugin));
      return item;
    }),
  );
}

async function run(action) {
  busy = true;
  render();
  try {
    state = localize(await action());
    return true;
  } catch (error) {
    say(text.failed + error.message, { kind: "error" });
    return false;
  } finally {
    busy = false;
    render();
  }
}

async function useTemplate(template) {
  const withSample = template.missing.length > 0;
  if (
    !confirm(
      withSample
        ? text.confirmSample(template.name)
        : text.confirmUse(template.name),
    )
  )
    return;
  if (await run(() => post(`/api/template/${template.id}/use`, { withSample })))
    say(text.saved);
}

async function setPlugin(plugin) {
  const verb = plugin.enabled ? "disable" : "enable";
  if (await run(() => post(`/api/plugin/${plugin.id}/${verb}`)))
    say(text.saved);
}

async function openPreview(template) {
  say(text.starting(template.name));
  if (await run(() => post(`/api/template/${template.id}/preview`)))
    followPreview();
}

/** Poll the one running preview until it answers, then offer its link. */
function followPreview() {
  clearTimeout(watching);
  const current = state.preview;
  const label = (id) =>
    state.templates.find((item) => item.id === id)?.name ?? id;
  if (state.previewError) {
    say(text.failed + state.previewError, { kind: "error" });
    return;
  }
  if (!current) return;
  if (current.ready) {
    say(text.ready(label(current.template)), { link: current.url });
    return;
  }
  say(text.starting(label(current.template)));
  watching = setTimeout(async () => {
    state = localize(await (await fetch("/api/state")).json());
    followPreview();
  }, 1500);
}

/* Content: one block of the profile at a time, as JSON. */
let content = null;
let selected = null;
const editor = document.getElementById("editor");
const editorError = document.getElementById("editor-error");
const pretty = (value) => JSON.stringify(value, null, 2);
const original = () =>
  pretty(content.blocks.find((block) => block.key === selected)?.value);
const dirty = () => content && selected && editor.value !== original();

function showError(message) {
  editorError.hidden = !message;
  editorError.textContent = message ?? "";
}

function renderContent() {
  const list = document.getElementById("blocks");
  list.replaceChildren(
    ...content.blocks.map((block) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "block";
      tab.setAttribute("role", "tab");
      tab.id = `block-${block.key}`;
      tab.setAttribute("aria-controls", "editor-panel");
      tab.setAttribute("aria-selected", String(block.key === selected));
      tab.tabIndex = block.key === selected ? 0 : -1;
      tab.textContent = blockName(block.key);
      tab.addEventListener("click", () => select(block.key));
      return tab;
    }),
  );
  document
    .getElementById("editor-panel")
    .setAttribute("aria-labelledby", `block-${selected}`);
  document.getElementById("editor-label").textContent = text.editing(selected);
}

function select(key) {
  if (key !== selected && dirty() && !confirm(text.unsaved)) return;
  selected = key;
  editor.value = original();
  showError(null);
  renderContent();
}

async function loadContent(keep = selected) {
  content = await (await fetch("/api/content")).json();
  selected = content.blocks.some((block) => block.key === keep)
    ? keep
    : content.blocks[0]?.key;
  editor.value = original();
  renderContent();
}

document.getElementById("blocks").addEventListener("keydown", (event) => {
  const keys = content.blocks.map((block) => block.key);
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
    event.key
  ];
  if (!step) return;
  event.preventDefault();
  const next =
    keys[(keys.indexOf(selected) + step + keys.length) % keys.length];
  select(next);
  document.getElementById(`block-${next}`)?.focus();
});

document.getElementById("discard").addEventListener("click", () => {
  editor.value = original();
  showError(null);
});

document.getElementById("save").addEventListener("click", async (event) => {
  let value;
  try {
    value = JSON.parse(editor.value);
  } catch (error) {
    showError(text.invalidJson(error.message));
    return;
  }
  const button = event.currentTarget;
  button.disabled = true;
  try {
    content = await post(`/api/content/${selected}`, {
      value,
      version: content.version,
    });
    editor.value = original();
    showError(null);
    say(text.contentSaved(selected));
  } catch (error) {
    showError(text.failed + error.message);
  } finally {
    button.disabled = false;
  }
});

editor.addEventListener("keydown", (event) => {
  // Tab indents inside the editor; Escape then Tab leaves it, as usual.
  if (event.key !== "Tab" || event.shiftKey || event.altKey) return;
  if (editor.dataset.escaped === "true") return;
  event.preventDefault();
  editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end");
});
editor.addEventListener("keyup", (event) => {
  if (event.key === "Escape") editor.dataset.escaped = "true";
});
editor.addEventListener("blur", () => delete editor.dataset.escaped);

addEventListener("beforeunload", (event) => {
  if (dirty()) event.preventDefault();
});

function selectTab(tab) {
  category = tab.dataset.category;
  render();
  tab.focus();
}
for (const tab of document.querySelectorAll(".tabs [role=tab]")) {
  tab.addEventListener("click", () => selectTab(tab));
  // The tab pattern: arrows, Home and End move between the visible tabs.
  tab.addEventListener("keydown", (event) => {
    const tabs = [...document.querySelectorAll(".tabs [role=tab]")].filter(
      (item) => !item.hidden,
    );
    const at = tabs.indexOf(tab);
    const next = {
      ArrowRight: tabs[(at + 1) % tabs.length],
      ArrowLeft: tabs[(at - 1 + tabs.length) % tabs.length],
      Home: tabs[0],
      End: tabs[tabs.length - 1],
    }[event.key];
    if (!next) return;
    event.preventDefault();
    selectTab(next);
  });
}

await Promise.all([load(), loadContent()]);
