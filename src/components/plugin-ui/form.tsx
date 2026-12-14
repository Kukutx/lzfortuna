"use client";

import {
  useId,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import type { FormCopy } from "./form-copy";
import styles from "./form.module.css";

type Common = {
  label: string;
  hint?: string;
  error?: string;
  optionalLabel?: string;
};

/** A label, the control, a hint and an error, wired for assistive tech:
 * the error is announced with the field and the field reports invalid. */
function Frame({
  label,
  hint,
  error,
  optionalLabel,
  required,
  children,
}: Common & {
  required?: boolean;
  children: (props: {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: true;
  }) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={styles.field} data-invalid={error ? "" : undefined}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {!required && optionalLabel && (
          <span className={styles.optional}> ({optionalLabel})</span>
        )}
      </label>
      {children({
        id,
        "aria-describedby": describedBy,
        ...(error ? { "aria-invalid": true as const } : {}),
      })}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  optionalLabel,
  ...input
}: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Frame {...{ label, hint, error, optionalLabel }} required={input.required}>
      {(wiring) => <input className={styles.control} {...input} {...wiring} />}
    </Frame>
  );
}

export function TextArea({
  label,
  hint,
  error,
  optionalLabel,
  ...input
}: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Frame {...{ label, hint, error, optionalLabel }} required={input.required}>
      {(wiring) => (
        <textarea className={styles.control} rows={5} {...input} {...wiring} />
      )}
    </Frame>
  );
}

export function SelectField({
  label,
  hint,
  error,
  optionalLabel,
  options,
  placeholder,
  ...input
}: Common &
  SelectHTMLAttributes<HTMLSelectElement> & {
    options: { value: string; label: string }[];
    placeholder?: string;
  }) {
  return (
    <Frame {...{ label, hint, error, optionalLabel }} required={input.required}>
      {(wiring) => (
        <select className={styles.control} {...input} {...wiring}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </Frame>
  );
}

/** A row of choices as one radio group, for a few short options such as
 * times or party sizes. */
export function ChoiceGroup({
  legend,
  name,
  value,
  options,
  onChange,
  error,
  columns,
}: {
  legend: string;
  name: string;
  value: string;
  options: { value: string; label: string; detail?: string }[];
  onChange: (value: string) => void;
  error?: string;
  /** Minimum width of a choice, in CSS pixels. */
  columns?: number;
}) {
  const id = useId();
  return (
    <fieldset
      className={styles.group}
      aria-describedby={error ? `${id}-error` : undefined}
      data-invalid={error ? "" : undefined}
    >
      <legend className={styles.label}>{legend}</legend>
      <div
        className={styles.choices}
        style={
          columns
            ? ({ "--choice-min": `${columns}px` } as CSSProperties)
            : undefined
        }
      >
        {options.map((option) => (
          <label key={option.value} className={styles.choice}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span className={styles.choiceText}>
              {option.label}
              {option.detail && (
                <span className={styles.choiceDetail}>{option.detail}</span>
              )}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** A field bots fill and people never see: a submission that fills it is
 * treated as sent and dropped. */
export function TrapField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className={styles.trap} aria-hidden="true">
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}

/** The privacy notice, optionally with a box to tick. */
export function PrivacyNotice({
  text,
  url,
  checkbox,
  checked,
  onChange,
  error,
}: {
  text: FormCopy;
  url?: string;
  checkbox: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}) {
  const id = useId();
  const link = url && (
    <a
      href={url}
      {...(/^https:\/\//.test(url)
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {text.privacyLink}
    </a>
  );
  if (!checkbox)
    return (
      <p className={styles.privacy}>
        {text.privacy} {link}
      </p>
    );
  return (
    <div className={styles.consent} data-invalid={error ? "" : undefined}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        required
        onChange={(event) => onChange(event.target.checked)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? true : undefined}
      />
      <label htmlFor={id}>
        {text.privacyConsent} {link}
      </label>
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export function SubmitButton({
  children,
  busy,
}: {
  children: ReactNode;
  busy: boolean;
}) {
  return (
    <button
      type="submit"
      className={styles.submit}
      aria-disabled={busy || undefined}
      data-busy={busy ? "" : undefined}
    >
      {children}
    </button>
  );
}

/** A status line for the whole form: announced politely, or assertively for
 * an error. */
export function FormStatus({
  tone,
  children,
}: {
  tone: "info" | "error" | "success";
  children: ReactNode;
}) {
  return (
    <div
      className={styles.status}
      data-tone={tone}
      role={tone === "error" ? "alert" : "status"}
    >
      {children}
    </div>
  );
}

export const formStyles = styles;
