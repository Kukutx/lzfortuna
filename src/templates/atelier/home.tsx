import Image from "next/image";
import Link from "next/link";
import type { TemplateModule } from "@/extension";
import { serializeJsonLd } from "@/lib/json-ld";
import { OpenNow } from "./open-now";
import { Address, BookingActions, HoursTable, Steps } from "./parts";
import styles from "./atelier.module.css";
import {
  atelierOf,
  external,
  initials,
  plainText,
  type Atelier,
  type Location,
} from "./atelier";

function Status({
  location,
  atelier,
}: {
  location: Location;
  atelier: Atelier;
}) {
  if (!location.openingHours?.length) return null;
  return (
    <OpenNow
      entries={location.openingHours}
      timeZone={atelier.timeZone}
      locale={atelier.locale}
      country={location.country}
      labels={atelier.copy}
    />
  );
}

/** Without a picture, the opening's second column is the studio's card:
 * where it is, whether it is open and the week's hours. */
function HeroCard({
  location,
  atelier,
}: {
  location: Location;
  atelier: Atelier;
}) {
  return (
    <aside className={styles.heroCard} aria-label={atelier.copy.visitTitle}>
      <p className={styles.eyebrow}>{location.city}</p>
      <p className={styles.heroCardName}>{location.name}</p>
      <Status location={location} atelier={atelier} />
      <Address location={location} atelier={atelier} />
      <HoursTable location={location} atelier={atelier} />
    </aside>
  );
}

function Hero({ atelier, summary }: { atelier: Atelier; summary: string }) {
  const image = atelier.options.heroImage;
  return (
    <section
      id="home"
      className={styles.hero}
      data-aside={image || atelier.primary ? "" : undefined}
    >
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          {atelier.primary && (
            <p className={styles.eyebrow}>{atelier.primary.city}</p>
          )}
          <h1 className={styles.heroTitle}>{atelier.name}</h1>
          {atelier.store.tagline && (
            <p className={styles.heroTagline}>{atelier.store.tagline}</p>
          )}
          {summary && <p className={styles.lead}>{summary}</p>}
          {image && atelier.primary && (
            <Status location={atelier.primary} atelier={atelier} />
          )}
          <div className={styles.actions}>
            {atelier.reserveHref && (
              <a
                href={atelier.reserveHref}
                {...external(atelier.reserveHref)}
                className={`${styles.button} ${styles.buttonLarge}`}
              >
                {atelier.copy.book}
              </a>
            )}
            {atelier.pricesHref && (
              <Link
                href={atelier.pricesHref}
                className={`${styles.buttonOutline} ${styles.buttonLarge}`}
              >
                {atelier.copy.allPrices}
              </Link>
            )}
          </div>
        </div>
        {image ? (
          <figure className={styles.heroFigure}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              unoptimized
              preload
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </figure>
        ) : (
          atelier.primary && (
            <HeroCard location={atelier.primary} atelier={atelier} />
          )
        )}
      </div>
    </section>
  );
}

/** The first services of each price-list group, with the way to the rest. */
function Services({ atelier }: { atelier: Atelier }) {
  const services = atelier.store.services;
  const limit = atelier.servicesPreview;
  if (!services || limit === 0) return null;
  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="services-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{atelier.copy.servicesEyebrow}</p>
          <h2 id="services-title" className={styles.sectionTitle}>
            {services.cardTitle ?? services.title}
          </h2>
          {(services.cardText ?? services.intro) && (
            <p className={styles.lead}>{services.cardText ?? services.intro}</p>
          )}
        </div>
        <div className={styles.serviceGroups}>
          {services.groups.map((group) => (
            <section
              key={group.id}
              className={styles.serviceGroup}
              aria-labelledby={`services-${group.id}`}
            >
              <h3 id={`services-${group.id}`} className={styles.groupName}>
                {group.name}
              </h3>
              <dl className={styles.priceList}>
                {group.items.slice(0, limit).map((item, index) => (
                  <div
                    key={`${index}-${item.name}`}
                    className={styles.priceRow}
                  >
                    <dt>{item.name}</dt>
                    <dd>{item.price}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        {atelier.pricesHref && (
          <Link
            href={atelier.pricesHref}
            className={`${styles.textLink} ${styles.more}`}
          >
            {atelier.copy.allPrices} →
          </Link>
        )}
        {services.note && <p className={styles.priceNote}>{services.note}</p>}
      </div>
    </section>
  );
}

function Team({ atelier }: { atelier: Atelier }) {
  if (!atelier.team.length) return null;
  // Once anyone has a photo, initials take a photo's place and size.
  const photos = atelier.team.some((person) => person.image);
  return (
    <section id="team" className={styles.section} aria-labelledby="team-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{atelier.copy.teamEyebrow}</p>
          <h2 id="team-title" className={styles.sectionTitle}>
            {atelier.copy.teamTitle}
          </h2>
        </div>
        <ul className={styles.team}>
          {atelier.team.map((person) => (
            <li key={person.name} className={styles.person}>
              {person.image ? (
                <figure className={styles.portrait}>
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </figure>
              ) : (
                <span
                  className={styles.initials}
                  data-portrait={photos ? "" : undefined}
                  aria-hidden="true"
                >
                  {initials(person.name)}
                </span>
              )}
              <h3 className={styles.personName}>{person.name}</h3>
              {person.role && (
                <p className={styles.personRole}>{person.role}</p>
              )}
              {person.bio && <p className={styles.personBio}>{person.bio}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Work({ atelier }: { atelier: Atelier }) {
  if (!atelier.gallery.length) return null;
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 id="work-title" className={styles.sectionTitle}>
            {atelier.copy.workEyebrow}
          </h2>
        </div>
        <ul className={styles.gallery}>
          {atelier.gallery.map((picture) => (
            <li key={picture.src}>
              <figure className={styles.galleryItem}>
                <div className={styles.galleryImage}>
                  <Image
                    src={picture.src}
                    alt={picture.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

function Quotes({ atelier }: { atelier: Atelier }) {
  if (!atelier.quotes.length) return null;
  return (
    <section
      id="quotes"
      className={`${styles.section} ${styles.quotesSection}`}
      aria-labelledby="quotes-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 id="quotes-title" className={styles.eyebrow}>
            {atelier.copy.quotesEyebrow}
          </h2>
        </div>
        <ul className={styles.quotes}>
          {atelier.quotes.map((quote) => (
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
function Faq({ atelier }: { atelier: Atelier }) {
  if (!atelier.faqs.length) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: atelier.faqs.map((item) => ({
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
            {atelier.copy.faqEyebrow}
          </h2>
        </div>
        <div className={styles.faqs}>
          {atelier.faqs.map((item) => (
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

function Visit({ atelier }: { atelier: Atelier }) {
  if (!atelier.locations.length) return null;
  const { copy } = atelier;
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
        <div className={styles.places} data-count={atelier.locations.length}>
          {atelier.locations.map((location) => {
            const phone = location.phone ?? atelier.phone;
            return (
              <article key={location.id} className={styles.place}>
                {location.image && (
                  <figure className={styles.placeFigure}>
                    <Image
                      src={location.image}
                      alt={location.imageAlt ?? ""}
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 50vw"
                    />
                  </figure>
                )}
                <div className={styles.placeBody}>
                  <p className={styles.eyebrow}>{location.city}</p>
                  <h3 className={styles.placeName}>{location.name}</h3>
                  {location.tagline && (
                    <p className={styles.placeTagline}>{location.tagline}</p>
                  )}
                  <Status location={location} atelier={atelier} />
                  <div className={styles.placeColumns}>
                    <div>
                      <p className={styles.label}>{copy.address}</p>
                      <Address location={location} atelier={atelier} />
                      {phone && (
                        <>
                          <p className={styles.label}>{copy.phone}</p>
                          <a href={`tel:${phone}`} className={styles.textLink}>
                            {location.phone ?? atelier.displayPhone}
                          </a>
                        </>
                      )}
                    </div>
                    <div>
                      <p className={styles.label}>{copy.hours}</p>
                      <HoursTable location={location} atelier={atelier} />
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

function Contact({ atelier }: { atelier: Atelier }) {
  const { copy } = atelier;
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
        <BookingActions atelier={atelier} inverse />
        {atelier.links.length > 0 && (
          <div className={styles.follow}>
            <span>{copy.follow}</span>
            <ul className={styles.inlineLinks}>
              {atelier.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...external(link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

const Home: TemplateModule["Home"] = ({ context }) => {
  const atelier = atelierOf(context);
  const summary = plainText(context.introduction.summary ?? []);
  return (
    <main id="content">
      <Hero atelier={atelier} summary={summary} />
      <Services atelier={atelier} />
      <Steps atelier={atelier} />
      <Team atelier={atelier} />
      <Work atelier={atelier} />
      <Quotes atelier={atelier} />
      <Faq atelier={atelier} />
      <Visit atelier={atelier} />
      <Contact atelier={atelier} />
    </main>
  );
};
export default Home;
