import { notFound } from "next/navigation";
import type { TemplateContext, TemplatePageModule } from "@/extension";
import { BookingActions, Steps } from "./parts";
import styles from "./atelier.module.css";
import { atelierOf } from "./atelier";

export function describe(context: TemplateContext) {
  const atelier = atelierOf(context);
  const services = atelier.store.services;
  return {
    title: `${services?.title ?? atelier.copy.pricesEyebrow} · ${atelier.name}`,
    description: services?.intro,
  };
}

/** The whole price list, group by group, with how an appointment goes.
 * Published only with a services block. */
const PricesPage: TemplatePageModule["default"] = ({ context }) => {
  const atelier = atelierOf(context);
  const services = atelier.store.services;
  if (!services) notFound();
  const { copy } = atelier;
  return (
    <main id="content" className={styles.pricesPage}>
      <header className={`${styles.container} ${styles.pageHead}`}>
        <p className={styles.eyebrow}>{copy.pricesEyebrow}</p>
        <h1 className={styles.pageTitle}>{services.title}</h1>
        {services.intro && <p className={styles.lead}>{services.intro}</p>}
        <BookingActions atelier={atelier} />
      </header>

      {services.groups.length > 1 && (
        <nav aria-label={copy.pricesEyebrow} className={styles.groupNav}>
          <ul className={styles.container}>
            {services.groups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`}>{group.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className={`${styles.container} ${styles.priceGroups}`}>
        {services.groups.map((group, index) => (
          <section
            key={group.id}
            id={group.id}
            className={styles.priceGroup}
            aria-labelledby={`title-${group.id}`}
          >
            <span className={styles.groupNumber} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 id={`title-${group.id}`} className={styles.groupTitle}>
              {group.name}
            </h2>
            <dl className={styles.priceList}>
              {group.items.map((item, itemIndex) => (
                <div
                  key={`${itemIndex}-${item.name}`}
                  className={styles.priceRow}
                >
                  <dt>
                    {item.name}
                    {item.note && (
                      <span className={styles.itemNote}>{item.note}</span>
                    )}
                  </dt>
                  <dd>{item.price}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        {services.note && <p className={styles.priceNote}>{services.note}</p>}
      </div>

      <Steps atelier={atelier} />
    </main>
  );
};
export default PricesPage;
