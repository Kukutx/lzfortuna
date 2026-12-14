"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  FormStatus,
  PrivacyNotice,
  SelectField,
  SubmitButton,
  TextArea,
  TextField,
  TrapField,
  formStyles,
} from "@/components/plugin-ui/form";
import { formCopy } from "@/components/plugin-ui/form-copy";
import { useFormDelivery } from "@/components/plugin-ui/use-form-delivery";
import type { PluginProps } from "@/extension";
import { fill } from "@/lib/opening-hours/days";
import {
  cleanLine,
  cleanText,
  validEmail,
  validPhone,
} from "@/lib/forms/validate";
import type { FormField } from "@/lib/forms/delivery";
import { contactCopy } from "./copy";
import { optionDefaults, type ContactFormOptions } from "./options.generated";

type Values = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  location: string;
  message: string;
};
type Errors = Partial<Record<keyof Values | "privacy", string>>;

export default function ContactForm({
  options,
  context,
  onDirty,
  onDone,
}: PluginProps<ContactFormOptions> & {
  onDirty?: (dirty: boolean) => void;
  onDone?: () => void;
}) {
  const settings = { ...optionDefaults, ...options };
  const text = contactCopy(context.locale, settings.copy);
  const shared = formCopy(context.locale);
  const site = context.site;
  const locations =
    settings.askLocation && (site?.locations.length ?? 0) > 1
      ? site!.locations
      : [];
  const empty: Values = {
    name: "",
    email: "",
    phone: "",
    topic: "",
    location: "",
    message: "",
  };
  const [values, setValues] = useState<Values>(empty);
  const [privacy, setPrivacy] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const { state, submit, reset, available } = useFormDelivery({
    send: settings.send,
    site,
    eventName: "Contact form",
  });

  const set = (key: keyof Values) => (value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    onDirty?.(Object.values(next).some((entry) => entry.trim()));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  function check(): Errors {
    const found: Errors = {};
    if (!values.name.trim()) found.name = shared.required;
    const email = values.email.trim();
    const phone = values.phone.trim();
    if (email && !validEmail(email)) found.email = shared.invalidEmail;
    if (phone && !validPhone(phone)) found.phone = shared.invalidPhone;
    if (settings.email === "required" && !email) found.email = shared.required;
    if (settings.phone === "required" && !phone) found.phone = shared.required;
    if (
      settings.email === "optional" &&
      settings.phone !== "hidden" &&
      !email &&
      !phone
    )
      found.email = text.contactNeeded;
    if (!values.message.trim()) found.message = shared.required;
    else if (values.message.length > settings.maxLength)
      found.message = fill(shared.tooLong, { max: String(settings.maxLength) });
    if (settings.privacyCheckbox && !privacy) found.privacy = shared.required;
    return found;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = check();
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      // Move to the first field that needs attention.
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      );
      return;
    }
    const location = locations.find((item) => item.id === values.location);
    const fields: FormField[] = [
      { name: "name", label: text.name, value: cleanLine(values.name) },
      { name: "email", label: text.email, value: cleanLine(values.email) },
      { name: "phone", label: text.phone, value: cleanLine(values.phone) },
      ...(values.topic
        ? [{ name: "topic", label: text.topic, value: values.topic }]
        : []),
      ...(location
        ? [{ name: "location", label: text.location, value: location.name }]
        : []),
      {
        name: "message",
        label: text.message,
        value: cleanText(values.message),
      },
    ].filter((field) => field.value);
    const subject = values.topic
      ? `${values.topic} · ${cleanLine(values.name)}`
      : `${text.subject} · ${cleanLine(values.name)}`;
    submit(
      {
        form: "contact",
        subject,
        fields,
        replyTo: validEmail(values.email) ? values.email.trim() : undefined,
        page: window.location.href,
        locale: context.locale,
      },
      trap,
    );
  }

  if (state.phase === "sent")
    return (
      <FormStatus tone="success">
        <p>{shared.sent}</p>
        <div className={formStyles.actions}>
          {onDone ? (
            <button type="button" className={formStyles.link} onClick={onDone}>
              {shared.close}
            </button>
          ) : (
            <button
              type="button"
              className={formStyles.link}
              onClick={() => {
                setValues(empty);
                onDirty?.(false);
                reset();
              }}
            >
              {shared.again}
            </button>
          )}
        </div>
      </FormStatus>
    );

  if (state.phase === "handoff")
    return (
      <FormStatus tone="info">
        <p>
          {state.via === "whatsapp"
            ? shared.handoffWhatsapp
            : shared.handoffEmail}
        </p>
        <div className={formStyles.actions}>
          <a
            className={formStyles.link}
            href={state.url}
            {...(state.via === "whatsapp"
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {state.via === "whatsapp" ? shared.openWhatsapp : shared.openEmail}
          </a>
          {onDone && (
            <button type="button" className={formStyles.link} onClick={onDone}>
              {shared.close}
            </button>
          )}
        </div>
      </FormStatus>
    );

  const failure =
    state.phase === "failed"
      ? state.reason === "unavailable"
        ? shared.unavailable
        : [shared[state.reason], state.message].filter(Boolean).join(" ")
      : null;
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form
      ref={formRef}
      className={formStyles.form}
      onSubmit={onSubmit}
      noValidate
      data-plugin="contact-form"
    >
      <TextField
        label={text.name}
        name="name"
        autoComplete="name"
        required
        value={values.name}
        onChange={(event) => set("name")(event.target.value)}
        error={errors.name}
        maxLength={120}
      />
      <div className={formStyles.row}>
        <TextField
          label={text.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required={settings.email === "required"}
          optionalLabel={shared.optional}
          value={values.email}
          onChange={(event) => set("email")(event.target.value)}
          error={errors.email}
          maxLength={200}
        />
        {settings.phone !== "hidden" && (
          <TextField
            label={text.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required={settings.phone === "required"}
            optionalLabel={shared.optional}
            value={values.phone}
            onChange={(event) => set("phone")(event.target.value)}
            error={errors.phone}
            maxLength={30}
          />
        )}
      </div>
      {(settings.topics?.length || locations.length > 0) && (
        <div className={formStyles.row}>
          {settings.topics?.length ? (
            <SelectField
              label={text.topic}
              name="topic"
              optionalLabel={shared.optional}
              placeholder="—"
              options={settings.topics.map((topic) => ({
                value: topic,
                label: topic,
              }))}
              value={values.topic}
              onChange={(event) => set("topic")(event.target.value)}
            />
          ) : null}
          {locations.length > 0 && (
            <SelectField
              label={text.location}
              name="location"
              optionalLabel={shared.optional}
              placeholder={text.anyLocation}
              options={locations.map((location) => ({
                value: location.id,
                label: location.name,
              }))}
              value={values.location}
              onChange={(event) => set("location")(event.target.value)}
            />
          )}
        </div>
      )}
      <TextArea
        label={text.message}
        name="message"
        required
        hint={text.messageHint || undefined}
        value={values.message}
        onChange={(event) => set("message")(event.target.value)}
        error={errors.message}
        maxLength={settings.maxLength}
      />
      <TrapField value={trap} onChange={setTrap} />
      <PrivacyNotice
        text={shared}
        url={settings.privacyUrl}
        checkbox={settings.privacyCheckbox}
        checked={privacy}
        onChange={(checked) => {
          setPrivacy(checked);
          if (errors.privacy)
            setErrors((current) => ({ ...current, privacy: undefined }));
        }}
        error={errors.privacy}
      />
      {hasErrors && <FormStatus tone="error">{shared.fixErrors}</FormStatus>}
      {failure && <FormStatus tone="error">{failure}</FormStatus>}
      {!available && !failure && (
        <FormStatus tone="error">{shared.unavailable}</FormStatus>
      )}
      <SubmitButton busy={state.phase === "sending"}>
        {state.phase === "sending" ? shared.sending : text.submit}
      </SubmitButton>
    </form>
  );
}
