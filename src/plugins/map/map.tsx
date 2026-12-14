"use client";

import { useId, useState } from "react";
import type { PluginProps } from "@/extension";
import { grantConsent, useConsent } from "@/extension/consent";
import { usePagePath } from "@/hooks/use-page-path";
import { fill } from "@/lib/opening-hours/days";
import { directionsUrls, fullAddress, hoursText } from "@/lib/places";
import { mapCopy } from "./copy";
import { embedUrl } from "./embed";
import { optionDefaults, type MapOptions } from "./options.generated";
import styles from "./map.module.css";

type Resolved = {
  key: string;
  name: string;
  address: string;
  note?: string;
  hours?: string;
  latitude: number;
  longitude: number;
  zoom: number;
};

/** Addresses, hours and directions for each place, readable without
 * JavaScript, with a map from OpenStreetMap that loads only on request or
 * once the visitor has allowed external content. */
function MapSection({ options, context }: PluginProps<MapOptions>) {
  const settings = { ...optionDefaults, ...options };
  const text = mapCopy(context.locale, settings.copy);
  const { pathname } = usePagePath();
  const heading = useId();
  const managed = context.capabilities?.consent ?? false;
  const answer = useConsent("media", managed);
  const [requested, setRequested] = useState(false);
  const [always, setAlways] = useState(false);
  const [selected, setSelected] = useState(0);

  const locations = context.site?.locations ?? [];
  const places: Resolved[] = settings.places.flatMap((place, index) => {
    const location = place.location
      ? locations.find((item) => item.id === place.location)
      : undefined;
    if (place.location && !location) return [];
    const name = place.name ?? location?.name ?? "";
    return [
      {
        key: place.location ?? `place-${index}`,
        name,
        address: place.address ?? (location ? fullAddress(location) : ""),
        note: place.note,
        hours: location ? hoursText(location, context.locale) : undefined,
        latitude: place.latitude,
        longitude: place.longitude,
        zoom: place.zoom ?? 16,
      },
    ];
  });

  if (settings.show === "home" && pathname !== "/") return null;
  if (!places.length) return null;
  const current = places[Math.min(selected, places.length - 1)];
  const loaded = requested || answer === "granted";
  const many = places.length > 1;

  return (
    <section
      className={styles.section}
      aria-labelledby={heading}
      data-plugin="map"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id={heading} className={styles.title}>
            {settings.title ?? text.title}
          </h2>
          {settings.intro && <p className={styles.intro}>{settings.intro}</p>}
        </header>
        <div className={styles.layout}>
          <ul className={styles.places} aria-label={text.places}>
            {places.map((place, index) => {
              const links = directionsUrls(
                place.latitude,
                place.longitude,
                place.name,
              );
              return (
                <li
                  key={place.key}
                  className={styles.place}
                  data-current={many && index === selected ? "" : undefined}
                >
                  {many ? (
                    <button
                      type="button"
                      className={styles.placeName}
                      aria-pressed={index === selected}
                      onClick={() => setSelected(index)}
                    >
                      {place.name}
                    </button>
                  ) : (
                    <p className={styles.placeName}>{place.name}</p>
                  )}
                  {place.address && (
                    <p className={styles.address}>{place.address}</p>
                  )}
                  {place.note && <p className={styles.note}>{place.note}</p>}
                  {place.hours && (
                    <p className={styles.hours}>
                      <span className={styles.label}>{text.hours}</span>
                      {place.hours}
                    </p>
                  )}
                  <p className={styles.directions}>
                    <span className={styles.label}>{text.directions}</span>
                    {settings.directions.map((app) => (
                      <a
                        key={app}
                        href={links[app]}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {text[app]}
                      </a>
                    ))}
                  </p>
                </li>
              );
            })}
          </ul>
          <div className={styles.frame}>
            {loaded ? (
              <iframe
                key={current.key}
                className={styles.map}
                title={fill(text.mapOf, { name: current.name })}
                src={embedUrl(
                  current.latitude,
                  current.longitude,
                  current.zoom,
                )}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-popups"
              />
            ) : (
              <div className={styles.placeholder}>
                <svg
                  className={styles.pin}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                  <circle cx="12" cy="10" r="2.4" />
                </svg>
                <p className={styles.placeholderName}>{current.name}</p>
                <button
                  type="button"
                  className={styles.load}
                  onClick={() => {
                    if (managed && always) grantConsent("media");
                    setRequested(true);
                  }}
                >
                  {text.load}
                </button>
                <p className={styles.loadNote}>{text.loadNote}</p>
                {managed && (
                  <label className={styles.always}>
                    <input
                      type="checkbox"
                      checked={always}
                      onChange={(event) => setAlways(event.target.checked)}
                    />
                    {text.always}
                  </label>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MapSection;
