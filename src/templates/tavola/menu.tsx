import Link from "next/link";
import type { TemplateContext, TemplatePageModule } from "@/extension";
import { serializeJsonLd } from "@/lib/json-ld";
import { allergenName, ALLERGENS } from "./copy";
import { Allergens, DishTags, Price } from "./parts";
import styles from "./tavola.module.css";
import { external, priceFormat, tavolaOf, type Tavola } from "./tavola";

const DIETS = {
  vegetarian: "https://schema.org/VegetarianDiet",
  vegan: "https://schema.org/VeganDiet",
  "gluten-free": "https://schema.org/GlutenFreeDiet",
} as const;

/** The menu as a schema.org Menu, with each dish's price and diet. */
function menuData(tavola: Tavola, title: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: title,
    inLanguage: tavola.locale,
    hasMenuSection: tavola.sections.map((section) => ({
      "@type": "MenuSection",
      name: section.title,
      ...(section.note ? { description: section.note } : {}),
      hasMenuItem: section.items.map((dish) => {
        const prices = dish.prices?.length
          ? dish.prices.map((size) => ({ name: size.label, price: size.price }))
          : dish.price !== undefined
            ? [{ price: dish.price }]
            : [];
        const diets = (dish.tags ?? []).flatMap((tag) =>
          tag in DIETS ? [DIETS[tag as keyof typeof DIETS]] : [],
        );
        return {
          "@type": "MenuItem",
          name: dish.name,
          ...(dish.description ? { description: dish.description } : {}),
          ...(prices.length
            ? {
                offers: prices.map((offer) => ({
                  "@type": "Offer",
                  ...offer,
                  priceCurrency: tavola.currency,
                })),
              }
            : {}),
          ...(diets.length ? { suitableForDiet: diets } : {}),
        };
      }),
    })),
  };
}

const titleOf = (tavola: Tavola) =>
  tavola.options.menu?.title || tavola.copy.menuEyebrow;

export function describe(context: TemplateContext) {
  const tavola = tavolaOf(context);
  return {
    title: `${titleOf(tavola)} · ${tavola.name}`,
    description: tavola.options.menu?.intro,
  };
}

const MenuPage: TemplatePageModule["default"] = ({ context }) => {
  const tavola = tavolaOf(context);
  const { copy, options } = tavola;
  const menu = options.menu;
  const title = titleOf(tavola);
  const format = priceFormat(tavola);
  const dishes = tavola.sections.flatMap((section) => section.items);
  const used = ALLERGENS.filter((id) =>
    dishes.some((dish) => dish.allergens?.includes(id)),
  );
  const frozen = dishes.some((dish) => dish.tags?.includes("frozen"));
  return (
    <main id="content" className={styles.menuPage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(menuData(tavola, title)),
        }}
      />
      <header className={`${styles.container} ${styles.menuHead}`}>
        <p className={styles.eyebrow}>{tavola.name}</p>
        <h1 className={styles.menuTitle}>{title}</h1>
        {menu?.intro && <p className={styles.lead}>{menu.intro}</p>}
        <div className={styles.menuTools}>
          {tavola.reserveHref && (
            <a
              href={tavola.reserveHref}
              {...external(tavola.reserveHref)}
              className={styles.button}
            >
              {copy.reserve}
            </a>
          )}
          {menu?.download && (
            <a href={menu.download} className={styles.buttonOutline} download>
              {copy.downloadMenu}
            </a>
          )}
        </div>
      </header>
      {tavola.sections.length > 1 && (
        <nav aria-label={copy.menuSections} className={styles.menuNav}>
          <ul className={styles.container}>
            {tavola.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className={`${styles.container} ${styles.menuBody}`}>
        {tavola.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={styles.menuSection}
            aria-labelledby={`${section.id}-title`}
          >
            <h2 id={`${section.id}-title`} className={styles.menuSectionTitle}>
              {section.title}
            </h2>
            {section.note && (
              <p className={styles.menuSectionNote}>{section.note}</p>
            )}
            <ul className={styles.menuItems}>
              {section.items.map((dish) => (
                <li key={dish.name} className={styles.menuItem}>
                  <div className={styles.menuLine}>
                    <h3 className={styles.menuDish}>
                      {dish.name}
                      {dish.tags?.includes("frozen") && (
                        <span aria-hidden="true">*</span>
                      )}
                    </h3>
                    <span aria-hidden="true" className={styles.leader} />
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
          </section>
        ))}
        {(menu?.note || frozen) && (
          <div className={styles.menuNotes}>
            {menu?.note && <p>{menu.note}</p>}
            {frozen && <p>{copy.frozenNote}</p>}
          </div>
        )}
        {used.length > 0 && (
          <section className={styles.legend} aria-labelledby="allergens-title">
            <h2 id="allergens-title" className={styles.legendTitle}>
              {copy.allergensTitle}
            </h2>
            <p className={styles.legendIntro}>{copy.allergensIntro}</p>
            <ol className={styles.legendList}>
              {ALLERGENS.map((id, index) => (
                <li key={id} data-used={used.includes(id) ? "" : undefined}>
                  <span className={styles.legendNumber}>{index + 1}</span>
                  {allergenName(copy, id)}
                </li>
              ))}
            </ol>
          </section>
        )}
        <p className={styles.menuBack}>
          <Link href={tavola.home} className={styles.textLink}>
            ← {copy.notFoundHome}
          </Link>
        </p>
      </div>
    </main>
  );
};
export default MenuPage;
