import Image from "next/image";
import Link from "next/link";
import type { TemplateModule } from "@/extension";
import { serializeJsonLd } from "@/lib/json-ld";
import {
  Address,
  Amenities,
  BookingActions,
  HoursTable,
  RoomFacts,
  Stay,
} from "./parts";
import styles from "./locanda.module.css";
import {
  external,
  locandaOf,
  plainText,
  registrationCodes,
  type Locanda,
} from "./locanda";

/** Paragraphs separated by a blank line. */
const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);

/** Arrival, departure and the number of rooms: what a guest checks first. */
function Facts({ locanda }: { locanda: Locanda }) {
  const { copy, stay } = locanda;
  const facts = [
    stay.checkIn && { label: copy.checkIn, value: stay.checkIn },
    stay.checkOut && { label: copy.checkOut, value: stay.checkOut },
    locanda.rooms.length > 0 && {
      label: copy.navRooms,
      value: String(locanda.rooms.length),
    },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));
  if (!facts.length) return null;
  return (
    <dl className={styles.facts}>
      {facts.map((fact) => (
        <div key={fact.label} className={styles.fact}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Hero({ locanda, summary }: { locanda: Locanda; summary: string }) {
  const image = locanda.options.heroImage;
  const place = locanda.primary
    ? [locanda.primary.city, locanda.primary.region].filter(Boolean).join(" · ")
    : undefined;
  return (
    <section
      id="home"
      className={styles.hero}
      data-image={image ? "" : undefined}
    >
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          {place && <p className={styles.eyebrow}>{place}</p>}
          <h1 className={styles.heroTitle}>{locanda.name}</h1>
          {locanda.store.tagline && (
            <p className={styles.heroTagline}>{locanda.store.tagline}</p>
          )}
        </div>
        <div className={styles.heroAside}>
          {summary && <p className={styles.lead}>{summary}</p>}
          <div className={styles.actions}>
            {locanda.reserveHref && (
              <a
                href={locanda.reserveHref}
                {...external(locanda.reserveHref)}
                className={`${styles.button} ${styles.buttonLarge}`}
              >
                {locanda.copy.book}
              </a>
            )}
            {locanda.roomsHref && (
              <Link
                href={locanda.roomsHref}
                className={`${styles.buttonOutline} ${styles.buttonLarge}`}
              >
                {locanda.copy.allRooms}
              </Link>
            )}
          </div>
        </div>
      </div>
      {image && (
        <div className={styles.container}>
          <figure className={styles.heroFigure}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              unoptimized
              preload
              sizes="(max-width: 72rem) 100vw, 72rem"
            />
          </figure>
        </div>
      )}
      <div className={styles.container}>
        <Facts locanda={locanda} />
      </div>
    </section>
  );
}

/** A few lines about the house beside what it offers. */
function House({ locanda }: { locanda: Locanda }) {
  const intro = locanda.options.intro;
  if (!intro && !locanda.amenities.length) return null;
  const { copy } = locanda;
  return (
    <section
      id="house"
      className={styles.section}
      aria-labelledby="house-title"
    >
      <div
        className={`${styles.container} ${styles.houseGrid}`}
        data-split={intro && locanda.amenities.length ? "" : undefined}
      >
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{copy.houseEyebrow}</p>
          <h2 id="house-title" className={styles.sectionTitle}>
            {intro?.title ?? copy.amenitiesTitle}
          </h2>
          {intro &&
            paragraphs(intro.text).map((text) => (
              <p key={text} className={styles.lead}>
                {text}
              </p>
            ))}
        </div>
        {locanda.amenities.length > 0 && (
          <div>
            {intro && (
              <h3 className={styles.subTitle}>{copy.amenitiesTitle}</h3>
            )}
            <Amenities locanda={locanda} />
          </div>
        )}
      </div>
    </section>
  );
}

/** Every room as a card that leads to its place on the rooms page. */
function Rooms({ locanda }: { locanda: Locanda }) {
  if (!locanda.rooms.length) return null;
  const { copy } = locanda;
  return (
    <section
      id="rooms"
      className={styles.section}
      aria-labelledby="rooms-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeadRow}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>{copy.roomsEyebrow}</p>
            <h2 id="rooms-title" className={styles.sectionTitle}>
              {copy.roomsTitle}
            </h2>
          </div>
          {locanda.roomsHref && (
            <Link href={locanda.roomsHref} className={styles.textLink}>
              {copy.allRooms} →
            </Link>
          )}
        </div>
        <ul className={styles.roomCards} data-count={locanda.rooms.length}>
          {locanda.rooms.map((room) => {
            const image = room.images?.[0];
            const href = locanda.roomHref(room.id);
            return (
              <li
                key={room.id}
                className={styles.roomCard}
                data-image={image ? "" : undefined}
              >
                {image && (
                  <figure className={styles.roomCardImage}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 33vw"
                    />
                  </figure>
                )}
                <div className={styles.roomCardBody}>
                  <h3 className={styles.roomName}>
                    {href ? (
                      <Link href={href} className={styles.cardLink}>
                        {room.name}
                      </Link>
                    ) : (
                      room.name
                    )}
                  </h3>
                  <RoomFacts room={room} locanda={locanda} />
                  {room.summary && (
                    <p className={styles.roomSummary}>{room.summary}</p>
                  )}
                  {room.price && (
                    <p className={styles.roomPrice}>
                      {room.price}
                      {room.priceNote && <span>{room.priceNote}</span>}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Around({ locanda }: { locanda: Locanda }) {
  if (!locanda.around.length) return null;
  const { copy } = locanda;
  return (
    <section
      id="around"
      className={styles.section}
      aria-labelledby="around-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{copy.aroundEyebrow}</p>
          <h2 id="around-title" className={styles.sectionTitle}>
            {copy.aroundTitle}
          </h2>
        </div>
        <ol className={styles.around}>
          {locanda.around.map((place, index) => (
            <li key={place.name} className={styles.aroundItem}>
              <span className={styles.aroundNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className={styles.aroundName}>{place.name}</h3>
                {place.text && (
                  <p className={styles.aroundText}>{place.text}</p>
                )}
              </div>
              {place.distance && (
                <p className={styles.aroundDistance}>{place.distance}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Gallery({ locanda }: { locanda: Locanda }) {
  if (!locanda.gallery.length) return null;
  const { copy } = locanda;
  return (
    <section
      id="gallery"
      className={styles.section}
      aria-labelledby="gallery-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{copy.galleryEyebrow}</p>
          <h2 id="gallery-title" className={styles.sectionTitle}>
            {copy.galleryTitle}
          </h2>
        </div>
        <ul className={styles.gallery}>
          {locanda.gallery.map((picture) => (
            <li key={picture.src}>
              <figure className={styles.galleryItem}>
                <div className={styles.galleryImage}>
                  <Image
                    src={picture.src}
                    alt={picture.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 33vw"
                  />
                </div>
                {picture.caption && <figcaption>{picture.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Quotes({ locanda }: { locanda: Locanda }) {
  if (!locanda.quotes.length) return null;
  return (
    <section
      id="quotes"
      className={`${styles.section} ${styles.quotesSection}`}
      aria-labelledby="quotes-title"
    >
      <div className={styles.container}>
        <h2 id="quotes-title" className={styles.eyebrow}>
          {locanda.copy.quotesEyebrow}
        </h2>
        <ul className={styles.quotes}>
          {locanda.quotes.map((quote) => (
            <li key={quote.text}>
              <figure className={styles.quote}>
                <blockquote>
                  <p>{quote.text}</p>
                </blockquote>
                <figcaption>
                  {quote.author}
                  {quote.source && <span> · {quote.source}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Questions that open to their answers, given to search engines as well. */
function Faq({ locanda }: { locanda: Locanda }) {
  if (!locanda.faqs.length) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: locanda.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
      />
      <div className={`${styles.container} ${styles.faqGrid}`}>
        <div className={styles.sectionHead}>
          <h2 id="faq-title" className={styles.sectionTitle}>
            {locanda.copy.faqEyebrow}
          </h2>
        </div>
        <div className={styles.faqs}>
          {locanda.faqs.map((item) => (
            <details key={item.question} className={styles.faq}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit({ locanda }: { locanda: Locanda }) {
  if (!locanda.locations.length) return null;
  const { copy } = locanda;
  return (
    <section
      id="stores"
      className={`${styles.section} ${styles.visit}`}
      aria-labelledby="stores-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{copy.visitEyebrow}</p>
          <h2 id="stores-title" className={styles.sectionTitle}>
            {copy.visitTitle}
          </h2>
        </div>
        <div className={styles.places} data-count={locanda.locations.length}>
          {locanda.locations.map((location) => {
            const phone = location.phone ?? locanda.phone;
            return (
              <article key={location.id} className={styles.place}>
                {location.image && (
                  <figure className={styles.placeFigure}>
                    <Image
                      src={location.image}
                      alt={location.imageAlt ?? ""}
                      fill
                      unoptimized
                      sizes="(max-width: 56rem) 100vw, 50vw"
                    />
                  </figure>
                )}
                <div className={styles.placeBody}>
                  <p className={styles.eyebrow}>{location.city}</p>
                  <h3 className={styles.placeName}>{location.name}</h3>
                  {location.tagline && (
                    <p className={styles.placeTagline}>{location.tagline}</p>
                  )}
                  <div className={styles.placeColumns}>
                    <div>
                      <p className={styles.label}>{copy.address}</p>
                      <Address location={location} locanda={locanda} />
                      {phone && (
                        <>
                          <p className={styles.label}>{copy.phone}</p>
                          <a href={`tel:${phone}`} className={styles.textLink}>
                            {location.phone ?? locanda.displayPhone}
                          </a>
                        </>
                      )}
                    </div>
                    <div>
                      <p className={styles.label}>{copy.reception}</p>
                      <HoursTable location={location} locanda={locanda} />
                    </div>
                  </div>
                  {location.note && (
                    <p className={styles.placeNote}>{location.note}</p>
                  )}
                  {location.links?.length ? (
                    <ul className={styles.inlineLinks}>
                      {location.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            {...external(link.href)}
                            className={styles.textLink}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ locanda }: { locanda: Locanda }) {
  const { copy } = locanda;
  const codes = registrationCodes(locanda);
  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-title"
    >
      <div className={`${styles.container} ${styles.contactInner}`}>
        <p className={styles.eyebrow}>{copy.contactEyebrow}</p>
        <h2 id="contact-title" className={styles.contactTitle}>
          {copy.contactTitle}
        </h2>
        <p className={styles.contactText}>{copy.contactText}</p>
        <BookingActions locanda={locanda} inverse />
        {locanda.links.length > 0 && (
          <div className={styles.follow}>
            <span>{copy.follow}</span>
            <ul className={styles.inlineLinks}>
              {locanda.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...external(link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {codes.length > 0 && (
          <p className={styles.codes}>
            {codes.map(({ label, code }) => (
              <span key={label}>
                {label} {code}
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}

const Home: TemplateModule["Home"] = ({ context }) => {
  const locanda = locandaOf(context);
  const summary = plainText(context.introduction.summary ?? []);
  return (
    <main id="content">
      <Hero locanda={locanda} summary={summary} />
      <House locanda={locanda} />
      <Rooms locanda={locanda} />
      <Stay locanda={locanda} />
      <Around locanda={locanda} />
      <Gallery locanda={locanda} />
      <Quotes locanda={locanda} />
      <Faq locanda={locanda} />
      <Visit locanda={locanda} />
      <Contact locanda={locanda} />
    </main>
  );
};
export default Home;
