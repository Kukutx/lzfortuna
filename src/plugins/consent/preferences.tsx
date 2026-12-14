"use client";

import { useId, useState } from "react";
import { PluginDialog } from "@/components/plugin-ui/dialog";
import type { ConsentCategory, ConsentChoices } from "@/extension/consent";
import { categoryText, categoryTitle, type ConsentCopy } from "./copy";
import styles from "./consent.module.css";

/** The second layer: every optional category with its own switch, off until
 * the visitor turns it on, plus the technical ones that are always on. */
export default function Preferences({
  categories,
  text,
  policyUrl,
  initial,
  onDecide,
  onClose,
}: {
  categories: readonly ConsentCategory[];
  text: ConsentCopy;
  policyUrl: string;
  initial?: ConsentChoices;
  onDecide: (choices: Partial<ConsentChoices>) => void;
  onClose: () => void;
}) {
  const id = useId();
  const [choices, setChoices] = useState<Partial<ConsentChoices>>(() =>
    Object.fromEntries(
      categories.map((name) => [name, initial?.[name] ?? false]),
    ),
  );
  const all = (granted: boolean) =>
    Object.fromEntries(categories.map((name) => [name, granted]));
  return (
    <PluginDialog
      plugin="consent"
      title={text.preferencesTitle}
      closeLabel={text.close}
      onClose={onClose}
      intro={
        <p>
          {text.preferencesIntro}{" "}
          <a
            href={policyUrl}
            {...(/^https:\/\//.test(policyUrl)
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {text.policy}
          </a>
        </p>
      }
      footer={
        <div className={styles.dialogActions}>
          <button
            type="button"
            className={styles.choice}
            onClick={() => onDecide({})}
          >
            {text.reject}
          </button>
          <button
            type="button"
            className={styles.choice}
            onClick={() => onDecide(all(true))}
          >
            {text.accept}
          </button>
          <button
            type="button"
            className={styles.save}
            onClick={() => onDecide(choices)}
          >
            {text.save}
          </button>
        </div>
      }
    >
      <ul className={styles.categories}>
        <li className={styles.category}>
          <div>
            <p className={styles.categoryTitle}>{text.necessaryTitle}</p>
            <p className={styles.categoryText}>{text.necessaryText}</p>
          </div>
          <span className={styles.always}>{text.alwaysOn}</span>
        </li>
        {categories.map((name) => (
          <li key={name} className={styles.category}>
            <div>
              <label htmlFor={`${id}-${name}`} className={styles.categoryTitle}>
                {categoryTitle(text, name)}
              </label>
              <p className={styles.categoryText} id={`${id}-${name}-text`}>
                {categoryText(text, name)}
              </p>
            </div>
            <input
              id={`${id}-${name}`}
              type="checkbox"
              role="switch"
              className={styles.switch}
              aria-describedby={`${id}-${name}-text`}
              checked={choices[name] ?? false}
              onChange={(event) =>
                setChoices((current) => ({
                  ...current,
                  [name]: event.target.checked,
                }))
              }
            />
          </li>
        ))}
      </ul>
    </PluginDialog>
  );
}
