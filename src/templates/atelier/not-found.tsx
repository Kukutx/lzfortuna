import Link from "next/link";
import type { TemplateModule } from "@/extension";
import { contactLinks } from "./parts";
import styles from "./atelier.module.css";
import { atelierOf, external } from "./atelier";

const NotFound: NonNullable<TemplateModule["NotFound"]> = ({ context }) => {
  const atelier = atelierOf(context);
  const { copy } = atelier;
  const contact = contactLinks(atelier).find(
    (link) => !link.href.startsWith("mailto:"),
  );
  return (
    <main id="content" className={`${styles.container} ${styles.notFound}`}>
      <p className={styles.eyebrow}>{copy.notFoundEyebrow}</p>
      <h1 className={styles.pageTitle}>{copy.notFoundTitle}</h1>
      <p className={styles.lead}>{copy.notFoundText}</p>
      <div className={styles.actions}>
        <Link href="/" className={`${styles.button} ${styles.buttonLarge}`}>
          {copy.notFoundHome}
        </Link>
        {atelier.pricesHref && (
          <Link
            href={atelier.pricesHref}
            className={`${styles.buttonOutline} ${styles.buttonLarge}`}
          >
            {copy.allPrices}
          </Link>
        )}
        {contact && (
          <a
            href={contact.href}
            {...external(contact.href)}
            className={`${styles.buttonOutline} ${styles.buttonLarge}`}
          >
            {contact.label}
          </a>
        )}
      </div>
    </main>
  );
};
export default NotFound;
