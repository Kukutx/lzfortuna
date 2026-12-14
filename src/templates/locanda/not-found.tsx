import Link from "next/link";
import type { TemplateModule } from "@/extension";
import { contactLinks } from "./parts";
import styles from "./locanda.module.css";
import { external, locandaOf } from "./locanda";

const NotFound: NonNullable<TemplateModule["NotFound"]> = ({ context }) => {
  const locanda = locandaOf(context);
  const { copy } = locanda;
  const contact = contactLinks(locanda).find(
    (link) => !link.href.startsWith("mailto:"),
  );
  return (
    <main id="content" className={`${styles.container} ${styles.notFound}`}>
      <p className={styles.eyebrow}>{copy.notFoundEyebrow}</p>
      <h1 className={styles.pageTitle}>{copy.notFoundTitle}</h1>
      <p className={styles.lead}>{copy.notFoundText}</p>
      <div className={styles.actions}>
        <Link
          href={locanda.home}
          className={`${styles.button} ${styles.buttonLarge}`}
        >
          {copy.notFoundHome}
        </Link>
        {locanda.roomsHref && (
          <Link
            href={locanda.roomsHref}
            className={`${styles.buttonOutline} ${styles.buttonLarge}`}
          >
            {copy.allRooms}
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
