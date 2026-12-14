"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Moon, RefreshCw, Sun, Sunset, Wifi, WifiOff } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { mailto } from "@/lib/mailto";
import { format } from "@/i18n/format";
import { useMotionActivity } from "@/hooks/use-motion-activity";
import { prefersReducedMotion } from "@/lib/motion";
import { fetchWeather } from "@/lib/weather-client";
import { useClassicContent } from "../content-provider";
import type { ClassicMessages } from "../messages";

type Weather = { icon: string; temperature: number | null };

const weatherIcons = {
  day: {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌦️",
    55: "🌧️",
    56: "🌨️",
    57: "🌨️",
    61: "🌧️",
    63: "🌧️",
    65: "⛈️",
    66: "🌨️",
    67: "🌨️",
    71: "🌨️",
    73: "❄️",
    75: "❄️",
    77: "🌨️",
    80: "🌦️",
    81: "🌧️",
    82: "⛈️",
    85: "🌨️",
    86: "❄️",
    95: "⛈️",
    96: "⛈️",
    99: "⛈️",
  },
  night: {
    0: "🌙",
    1: "🌙",
    2: "☁️",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌧️",
    53: "🌧️",
    55: "🌧️",
    56: "🌨️",
    57: "🌨️",
    61: "🌧️",
    63: "🌧️",
    65: "⛈️",
    66: "🌨️",
    67: "🌨️",
    71: "🌨️",
    73: "❄️",
    75: "❄️",
    77: "🌨️",
    80: "🌧️",
    81: "🌧️",
    82: "⛈️",
    85: "🌨️",
    86: "❄️",
    95: "⛈️",
    96: "⛈️",
    99: "⛈️",
  },
} as const;

export function TimeWeatherWidget() {
  const { locale, location, features, messages } = useClassicContent();
  const { city, timeZone, timeZoneLabel } = location;
  const [clock, setClock] = useState({ time: "", timeZoneLabel });
  const [weather, setWeather] = useState<Weather>({
    icon: "—",
    temperature: null,
  });
  useEffect(() => {
    let interval = 0;
    const frame = window.requestAnimationFrame(() => {
      const timeFormatter = new Intl.DateTimeFormat(locale, {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const zoneFormatter = new Intl.DateTimeFormat(locale, {
        timeZone,
        timeZoneName: "short",
      });
      const tick = () => {
        const now = new Date();
        const dynamicLabel = zoneFormatter
          .formatToParts(now)
          .find((part) => part.type === "timeZoneName")?.value;
        setClock({
          time: timeFormatter.format(now),
          timeZoneLabel: dynamicLabel || timeZoneLabel,
        });
      };
      tick();
      interval = window.setInterval(tick, 10_000);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (interval) window.clearInterval(interval);
    };
  }, [locale, timeZone, timeZoneLabel]);
  useEffect(() => {
    if (!features.weather) return;
    const controller = new AbortController();
    let timer = 0;
    const refresh = () => {
      if (document.hidden) return;
      // AbortSignal.any is missing before Safari 17.4. Calling it there would
      // throw before the refresh interval below is ever registered.
      const signal =
        typeof AbortSignal.any === "function"
          ? AbortSignal.any([controller.signal, AbortSignal.timeout(6000)])
          : controller.signal;
      fetchWeather(signal, location)
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((data) => {
          if (data.status !== "fresh" || !Number.isFinite(data.temperature))
            throw new Error("Weather unavailable");
          const mode = data.isDay ? "day" : "night";
          const code = Number(
            data.weatherCode,
          ) as keyof typeof weatherIcons.day;
          setWeather({
            icon: weatherIcons[mode][code] || (data.isDay ? "⛅" : "🌙"),
            temperature: Math.round(data.temperature),
          });
        })
        .catch(() => {
          if (!controller.signal.aborted)
            setWeather({ icon: "—", temperature: null });
        });
    };
    const startup = window.setTimeout(() => {
      refresh();
      timer = window.setInterval(refresh, 300_000);
      document.addEventListener("visibilitychange", refresh);
    }, 0);
    return () => {
      controller.abort();
      window.clearTimeout(startup);
      if (timer) window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [features.weather, location]);
  return (
    <div className="time-widget" style={{ fontSize: "0.75rem", opacity: 0.8 }}>
      <div
        className="time-pill"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "rgba(0,0,0,.05)",
          padding: "4px 10px",
          borderRadius: 20,
          border: "1px solid rgba(0,0,0,.05)",
          whiteSpace: "nowrap",
        }}
      >
        <span className="time-label">{clock.time}</span>
        <span className="timezone-label">{clock.timeZoneLabel}</span>
        {features.weather && (
          <span
            className="weather-label"
            // An image role lets the name be read: a plain span's is ignored.
            role="img"
            aria-label={
              weather.temperature == null
                ? format(messages.weather, { city })
                : format(messages.weatherTemperature, {
                    city,
                    temperature: weather.temperature,
                  })
            }
          >
            <span aria-hidden>{weather.icon}</span>
            {weather.temperature !== null && (
              <span>{weather.temperature}°</span>
            )}
          </span>
        )}
      </div>
    </div>
  );
}

/** The button's looks, in the order of `messages.contact`. */
const buttonStyles = [
  "cycle-btn-default",
  "cycle-btn-retro",
  "cycle-btn-neo",
  "cycle-btn-old",
  "cycle-btn-glitch",
  "cycle-btn-glass",
  "cycle-btn-clay",
] as const;

export function ContactCycleButton({ compact = false }: { compact?: boolean }) {
  const { contact, messages } = useClassicContent();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 28 }),
    sy = useSpring(y, { stiffness: 320, damping: 28 });
  const ref = useRef<HTMLDivElement>(null);
  const { active: motionActive } = useMotionActivity(ref, {
    finePointer: true,
  });
  useEffect(() => {
    if (!hovered || !motionActive) return;
    const id = window.setInterval(
      () => setIndex((v) => (v + 1) % buttonStyles.length),
      250,
    );
    return () => clearInterval(id);
  }, [hovered, motionActive]);
  const onMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.4);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  return (
    <motion.div
      ref={ref}
      className="cycle-btn-mobile-hide"
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        x: sx,
        y: sy,
        display: "inline-block",
        minWidth: compact ? 105 : 130,
        height: compact ? 32 : 42,
        position: "relative",
      }}
    >
      <a
        href={mailto(contact.email, contact.helloSubject)}
        className={`cycle-btn ${compact ? "cycle-btn-compact" : ""} ${buttonStyles[index]}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setIndex(0);
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {messages.contact[index] ?? messages.contact[0]}
      </a>
    </motion.div>
  );
}

function greetingForHour(
  hour: number,
  messages: ClassicMessages,
): {
  message: string;
  icon: "sun" | "sunset" | "moon";
} {
  if (hour >= 5 && hour < 12) {
    return { message: messages.greetingMorning, icon: "sun" };
  }
  if (hour >= 12 && hour < 17) {
    return { message: messages.greetingAfternoon, icon: "sun" };
  }
  if (hour >= 17 && hour < 22) {
    return { message: messages.greetingEvening, icon: "sunset" };
  }
  return { message: messages.greetingNight, icon: "moon" };
}

export function GreetingToast() {
  const { messages } = useClassicContent();
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    icon: "sun" | "sunset" | "moon";
  }>({
    visible: false,
    message: "",
    icon: "sun",
  });
  useEffect(() => {
    const a = window.setTimeout(() => {
      const greeting = greetingForHour(new Date().getHours(), messages);
      setToast({ visible: true, ...greeting });
    }, 1500);
    const b = window.setTimeout(
      () => setToast((current) => ({ ...current, visible: false })),
      6500,
    );
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [messages]);
  const { visible, message, icon } = toast;
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -100, opacity: 0, x: "-50%" }}
          animate={{ y: 20, opacity: 1, x: "-50%" }}
          exit={{ y: -100, opacity: 0, x: "-50%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{
            position: "fixed",
            top: 80,
            left: "50%",
            zIndex: "var(--layer-notice)",
            background: "rgba(255,255,255,.7)",
            backdropFilter: "blur(12px)",
            padding: "10px 20px",
            borderRadius: 30,
            boxShadow: "0 8px 32px rgba(0,0,0,.1)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            border: "1px solid rgba(255,255,255,.4)",
            width: "max-content",
            maxWidth: "90vw",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(0,0,0,.05)",
              borderRadius: "50%",
              padding: 6,
            }}
          >
            {icon === "sun" ? (
              <Sun size={18} color="#666" />
            ) : icon === "sunset" ? (
              <Sunset size={18} color="#666" />
            ) : (
              <Moon size={18} color="#666" />
            )}
          </div>
          <span
            style={{
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "#000",
              fontFamily: "Google Sans, sans-serif",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Fetches a small file of the site past every cache. */
async function connectivityPing(file: string) {
  try {
    const response = await fetch(
      `${file}?ping=${Date.now()}`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(3000),
      },
    );
    return response.ok;
  } catch {
    return false;
  }
}
export function OfflineScreen() {
  const { assets, messages } = useClassicContent();
  const [state, setState] = useState<"hidden" | "visible" | "leaving">(
    "hidden",
  );
  const [checking, setChecking] = useState(false);
  const restore = useCallback(() => {
    setState((current) => (current === "visible" ? "leaving" : current));
  }, []);

  useEffect(() => {
    if (state !== "leaving") return;
    const hideTimer = window.setTimeout(() => setState("hidden"), 1400);
    return () => clearTimeout(hideTimer);
  }, [state]);
  useEffect(() => {
    const off = () => setState("visible");
    if (!navigator.onLine) off();
    const on = async () => {
      if (await connectivityPing(assets.icon)) restore();
    };
    window.addEventListener("offline", off);
    window.addEventListener("online", on);
    return () => {
      window.removeEventListener("offline", off);
      window.removeEventListener("online", on);
    };
  }, [restore, assets.icon]);
  useEffect(() => {
    if (state !== "visible") return;
    const id = window.setInterval(async () => {
      if (await connectivityPing(assets.icon)) restore();
    }, 4000);
    return () => clearInterval(id);
  }, [state, restore, assets.icon]);
  if (state === "hidden") return null;
  const leaving = state === "leaving";
  const retry = async () => {
    setChecking(true);
    if (await connectivityPing(assets.icon)) {
      location.reload();
      return;
    }
    setTimeout(() => setChecking(false), 600);
  };
  return (
    <div
      className={`offline-screen ${leaving ? "offline-leaving" : ""}`}
      role="alert"
    >
      <div className="offline-backdrop" aria-hidden />
      <div className="offline-content">
        <div className="offline-badge" aria-hidden>
          {leaving ? <Wifi size={26} /> : <WifiOff size={26} />}
        </div>
        <h1 className="offline-code" aria-hidden>
          OFF<span className="offline-zero">LINE</span>
        </h1>
        <p className="offline-note" aria-hidden>
          {leaving ? messages.onlineNote : messages.offlineNote}
        </p>
        <h2 className="offline-title">
          {leaving ? messages.onlineTitle : messages.offlineTitle}
        </h2>
        <p className="offline-message">
          {leaving ? messages.onlineMessage : messages.offlineMessage}
        </p>
        {!leaving && (
          <button className="offline-retry" onClick={retry} disabled={checking}>
            <RefreshCw size={15} className={checking ? "offline-spin" : ""} />
            {checking ? messages.checking : messages.retry}
          </button>
        )}
      </div>
    </div>
  );
}
