import type { PluginProps } from "@/extension";
import { noticeCopy } from "./copy";
import { NoticeBar } from "./notice-bar";
import { optionDefaults, type NoticeOptions } from "./options.generated";
import { dayIn, noticeKey, upcoming } from "./schedule";

/** The day the page is rendered on, which for a prerendered page is the day
 * of the build. */
function renderDay(timeZone: string) {
  return dayIn(new Date(), timeZone);
}

/**
 * Rendered on the server: the HTML shows the notices of the day the page was
 * built, so they are there without JavaScript and take their place before
 * the page paints. The bar checks the date again in the browser, so a notice
 * appears and ends on its own days without a rebuild.
 */
export default function Notice({
  options,
  context,
}: PluginProps<NoticeOptions>) {
  const settings = { ...optionDefaults, ...options };
  const timeZone = context.site?.timeZone ?? "UTC";
  const renderedOn = renderDay(timeZone);
  const notices = upcoming(settings.notices, renderedOn).map((notice) => ({
    ...notice,
    key: noticeKey(notice),
  }));
  if (!notices.length) return null;
  return (
    <NoticeBar
      notices={notices}
      renderedOn={renderedOn}
      timeZone={timeZone}
      homeOnly={settings.pages === "home"}
      dismissible={settings.dismissible}
      text={noticeCopy(context.locale, settings.copy)}
    />
  );
}
