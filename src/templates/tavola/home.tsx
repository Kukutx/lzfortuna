import Image from "next/image";
import Link from "next/link";
import type { TemplateModule } from "@/extension";
import { OpenNow } from "./open-now";
import {
  Address,
  Allergens,
  contactLinks,
  DishTags,
  HoursTable,
  Price,
} from "./parts";
import styles from "./tavola.module.css";
import {
  external,
  paragraphs,
  plainText,
  priceFormat,
  tavolaOf,
  type Location,
  type Tavola,
} from "./tavola";

function Status({ location, tavola }: { location: Location; tavola: Tavola }) {
  if (!location.openingHours?.length) return null;
  return (
    <OpenNow
      entries={location.openingHours}
      timeZone={tavola.timeZone}
      locale={tavola.locale}
      country={location.country}
      labels={tavola.copy}
    />
  );
}

/** Without a picture, the opening's second column is the visit card: where,
 * when and how to reach the restaurant, framed like a doorway. */
function HeroCard({
  location,
  tavola,
}: {
  location: Location;
  tavola: Tavola;
}) {
  const { copy } = tavola;
  const phone = location.phone ?? tavola.phone;
  return (
    <aside className={styles.heroCard} aria-label={copy.visitTitle}>
      <p className={styles.eyebrow}>{location.city}</p>
      <p className={styles.heroCardName}>{location.name}</p>
      <Address location={location} tavola={tavola} />
      <HoursTable location={location} tavola={tavola} />
      {phone && (
        <a href={`tel:${phone}`} className={styles.textLink}>
          {copy.call} {location.phone ?? tavola.displayPhone}
        </a>
      )}
    </aside>
  );
}

function Hero({ tavola, summary }: { tavola: Tavola; summary: string }) {
  const { copy, options } = tavola;
  const image = options.heroImage;
  return (
    <section
      id="home"
      className={styles.hero}
      data-aside={image || tavola.primary ? "" : undefined}
    >
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          {options.cuisine?.length ? (
            <p className={styles.eyebrow}>{options.cuisine.join(" · ")}</p>
          ) : null}
          <h1 className={styles.heroTitle}>{tavola.name}</h1>
          {tavola.store.tagline && (
            <p className={styles.heroTagline}>{tavola.store.tagline}</p>
          )}
          {summary && <p className={styles.lead}>{summary}</p>}
          {tavola.primary && (
            <Status location={tavola.primary} tavola={tavola} />
          )}
          <div className={styles.actions}>
            {tavola.reserveHref && (
              <a
                href={tavola.reserveHref}
                {...external(tavola.reserveHref)}
                className={`${styles.button} ${styles.buttonLarge}`}
              >
                {copy.reserve}
              </a>
            )}
            {tavola.menuHref && (
              <Link
                href={tavola.menuHref}
                className={`${styles.buttonOutline} ${styles.buttonLarge}`}
              >
                {copy.viewMenu}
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
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </figure>
        ) : (
          tavola.primary && (
            <HeroCard location={tavola.primary} tavola={tavola} />
          )
        )}
      </div>
    </section>
  );
}

function Featured({ tavola }: { tavola: Tavola }) {
  if (!tavola.featured.length) return null;
  const { copy } = tavola;
  const format = priceFormat(tavola);
  return (
    <section
      id="featured"
      className={styles.section}
      aria-labelledby="featured-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{copy.featuredEyebrow}</p>
          <h2 id="featured-title" className={styles.sectionTitle}>
            {copy.featuredTitle}
          </h2>
        </div>
        <ul className={styles.dishGrid}>
          {tavola.featured.map((dish) => (
            <li key={dish.name} className={styles.dishCard}>
              <div className={styles.dishHead}>
                <h3 className={styles.dishName}>
                  {dish.name}
                  {dish.tags?.includes("frozen") && (
                    <span aria-hidden="true">*</span>
                  )}
                </h3>
                <Price dish={dish} format={format} />
              </div>
              {dish.description && (
                <p className={styles.dishText}>{dish.description}</p>
              )}
              <DishTags dish={dish} copy={copy} />
              <Allergens dish={dish} copy={copy} />
            </li>
          ))}
        </ul>
        {tavola.menuHref && (
          <Link
            href={tavola.menuHref}
            className={`${styles.textLink} ${styles.more}`}
          >
            {copy.fullMenu} →
          </Link>
        )}
      </div>
    </section>
  );
}

function Story({ tavola }: { tavola: Tavola }) {
  const story = tavola.options.story;
  if (!story) return null;
  return (
    <section
      id="story"
      className={`${styles.section} ${styles.story}`}
      aria-labelledby="story-title"
    >
      <div
        className={`${styles.container} ${styles.storyGrid}`}
        data-image={story.image ? "" : undefined}
      >
        {story.image && (
          <figure className={styles.storyFigure}>
            <Image
              src={story.image.src}
              alt={story.image.alt}
              fill
              unoptimized
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </figure>
        )}
        <div>
          <p className={styles.eyebrow}>{tavola.copy.storyEyebrow}</p>
          <h2 id="story-title" className={styles.sectionTitle}>
            {story.title}
          </h2>
          <div className={styles.storyText}>
            {paragraphs(story.text).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {story.signature && (
            <p className={styles.signature}>{story.signature}</p>
          )}
        </div>
      </div>
    </section>
  );
}

function Quotes({ tavola }: { tavola: Tavola }) {
  const quotes = tavola.options.quotes ?? [];
  if (!quotes.length) return null;
  return (
    <section
      id="quotes"
      className={styles.section}
      aria-labelledby="quotes-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 id="quotes-title" className={styles.eyebrow}>
            {tavola.copy.quotesEyebrow}
          </h2>
        </div>
        <ul className={styles.quotes}>
          {quotes.map((quote) => (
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

function Visit({ tavola }: { tavola: Tavola }) {
  if (!tavola.locations.length) return null;
  const { copy } = tavola;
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
        <div className={styles.places} data-count={tavola.locations.length}>
          {tavola.locations.map((location) => {
            const phone = location.phone ?? tavola.phone;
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
                  <p className={styles.placeCity}>{location.city}</p>
                  <h3 className={styles.placeName}>{location.name}</h3>
                  {location.tagline && (
                    <p className={styles.placeTagline}>{location.tagline}</p>
                  )}
                  <Status location={location} tavola={tavola} />
                  <div className={styles.placeColumns}>
                    <div>
                      <p className={styles.label}>{copy.address}</p>
                      <Address location={location} tavola={tavola} />
                      {phone && (
                        <>
                          <p className={styles.label}>{copy.phone}</p>
                          <a href={`tel:${phone}`} className={styles.textLink}>
                            {location.phone ?? tavola.displayPhone}
                          </a>
                        </>
                      )}
                    </div>
                    <div>
                      <p className={styles.label}>{copy.hours}</p>
                      <HoursTable location={location} tavola={tavola} />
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

function Contact({ tavola }: { tavola: Tavola }) {
  const { copy } = tavola;
  const links = contactLinks(tavola);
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
        <div className={styles.actions}>
          {tavola.reserveHref && (
            <a
              href={tavola.reserveHref}
              {...external(tavola.reserveHref)}
              className={`${styles.buttonInverse} ${styles.buttonLarge}`}
            >
              {copy.reserve}
            </a>
          )}
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...external(link.href)}
              className={`${styles.buttonInverseOutline} ${styles.buttonLarge}`}
            >
              {link.label}
            </a>
          ))}
        </div>
        {tavola.links.length > 0 && (
          <div className={styles.follow}>
            <span>{copy.follow}</span>
            <ul className={styles.inlineLinks}>
              {tavola.links.map((link) => (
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
  const tavola = tavolaOf(context);
  const summary = plainText(context.introduction.summary ?? []);
  return (
    <main id="content">
      <Hero tavola={tavola} summary={summary} />
      <Featured tavola={tavola} />
      <Story tavola={tavola} />
      <Quotes tavola={tavola} />
      <Visit tavola={tavola} />
      <Contact tavola={tavola} />
    </main>
  );
};
export default Home;
