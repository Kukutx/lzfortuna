"use client";

import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import type { PluginProps } from "@/extension";
import { clearActionHash, useActionHash } from "@/hooks/use-action-hash";
import { contactCopy } from "./copy";
import type { ContactFormOptions } from "./options.generated";
import styles from "./contact.module.css";

// The form and its dialog load when first needed: on every other page view
// this plugin costs only the listener for #contact-form.
const ContactForm = lazy(() => import("./form"));
const ContactDialog = lazy(() => import("./dialog"));

const HASH = "contact-form";

/** In site.footer: a section above the footer holding the form. Anywhere
 * else: nothing until a #contact-form link opens the form in a dialog. */
function Contact({ options, context }: PluginProps<ContactFormOptions>) {
  const [open, setOpen] = useState(false);
  useActionHash(HASH, () => {
    if (context.slot === "site.footer")
      document
        .getElementById(HASH)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    else setOpen(true);
  });
  const text = contactCopy(context.locale, options.copy);
  const title = options.title ?? text.title;

  if (context.slot === "site.footer")
    return (
      <section
        id={HASH}
        className={styles.section}
        aria-labelledby={`${HASH}-title`}
        data-plugin="contact-form"
      >
        <div className={styles.inner}>
          <div className={styles.lead}>
            <h2 id={`${HASH}-title`} className={styles.title}>
              {title}
            </h2>
            {options.intro && <p className={styles.intro}>{options.intro}</p>}
          </div>
          <Suspense fallback={<div className={styles.placeholder} />}>
            <ContactForm options={options} context={context} />
          </Suspense>
        </div>
      </section>
    );

  if (!open) return null;
  return createPortal(
    <Suspense fallback={null}>
      <ContactDialog
        options={options}
        context={context}
        title={title}
        onClose={() => {
          setOpen(false);
          clearActionHash(HASH);
        }}
      />
    </Suspense>,
    document.body,
  );
}

export default Contact;
