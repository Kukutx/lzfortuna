"use client";

import { useRef, useState, type FormEvent } from "react";
import { PluginDialog } from "@/components/plugin-ui/dialog";
import {
  ChoiceGroup,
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
import { useMinute } from "@/hooks/use-minute";
import type { PluginLocation, PluginProps } from "@/extension";
import { fill } from "@/lib/opening-hours/days";
import { bookableDays } from "@/lib/opening-hours/schedule";
import type { FormField } from "@/lib/forms/delivery";
import {
  cleanLine,
  cleanText,
  validEmail,
  validPhone,
} from "@/lib/forms/validate";
import { bookingCopy } from "./copy";
import { optionDefaults, type BookingOptions } from "./options.generated";
import { arrivalRange, checkStay, departureRange, nightsBetween } from "./stay";
import styles from "./booking.module.css";

/** Days shown before "More days". */
const FIRST_DAYS = 8;

type Values = {
  location: string;
  party: string;
  service: string;
  room: string;
  date: string;
  time: string;
  arrival: string;
  departure: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};
type Errors = Partial<Record<keyof Values | "privacy", string>>;

/** Locations that can be booked: the configured one, or every location with
 * opening hours (or every location when the plugin sets its own hours). */
export function bookableLocations(
  locations: readonly PluginLocation[],
  chosen: string | undefined,
  ownHours: boolean,
) {
  if (chosen) return locations.filter((location) => location.id === chosen);
  return locations.filter(
    (location) => ownHours || location.openingHours?.length,
  );
}

export default function BookingDialog({
  options,
  context,
  onClose,
}: PluginProps<BookingOptions> & { onClose: () => void }) {
  const settings = { ...optionDefaults, ...options };
  const stay = settings.kind === "stay";
  const nights = { min: 1, max: 14, ...settings.nights };
  const locale = context.locale;
  const text = bookingCopy(locale, settings.kind, settings.copy);
  const title = settings.title ?? text.title;
  const shared = formCopy(locale);
  const site = context.site;
  // A stay needs no opening hours: every location takes guests.
  const locations = bookableLocations(
    site?.locations ?? [],
    settings.location,
    stay || Boolean(settings.hours?.length),
  );
  const rooms = stay ? (settings.rooms ?? []) : [];
  const [values, setValues] = useState<Values>({
    location: locations.length === 1 ? locations[0].id : "",
    party:
      settings.kind === "appointment"
        ? ""
        : String(Math.min(2, settings.party?.max ?? 8)),
    service: "",
    room: "",
    date: "",
    time: "",
    arrival: "",
    departure: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [privacy, setPrivacy] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [allDays, setAllDays] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  // Times that have passed drop out while the form is open.
  const minute = useMinute() ?? 0;
  const { state, submit, available } = useFormDelivery({
    send: settings.send,
    site,
    eventName: "Booking request",
  });

  const location = locations.find((item) => item.id === values.location);
  const service = settings.services?.find((item) => item.id === values.service);
  const room = rooms.find((item) => item.id === values.room);
  // A room that sleeps fewer people offers fewer guests.
  const partyMax = settings.party?.max ?? 8;
  const party = {
    min: Math.min(settings.party?.min ?? 1, room?.guests ?? partyMax),
    max: Math.min(partyMax, room?.guests ?? partyMax),
  };
  const stayRules = {
    notice: settings.notice,
    horizon: settings.horizon,
    nights,
    closedDates: settings.closedDates,
  };
  const arrivals =
    stay && minute
      ? arrivalRange(
          stayRules,
          site?.timeZone ?? "UTC",
          new Date(minute * 60000),
        )
      : null;
  const departures = values.arrival
    ? departureRange(values.arrival, nights)
    : null;
  const stayNights = nightsBetween(values.arrival, values.departure);
  const entries = settings.hours?.length
    ? settings.hours
    : (location?.openingHours ?? []);
  const duration =
    settings.kind === "appointment"
      ? (service?.duration ?? settings.duration)
      : settings.duration;
  // The React Compiler memoizes this on its inputs.
  const days =
    !stay && minute && (location || settings.hours?.length)
      ? bookableDays(
          entries,
          {
            interval: settings.interval,
            duration,
            notice: settings.notice,
            horizon: settings.horizon,
            closedDates: settings.closedDates,
            closedOnHolidays: settings.closedOnHolidays,
          },
          site?.timeZone ?? "UTC",
          location?.country,
          new Date(minute * 60000),
        )
      : [];
  const day = days.find((item) => item.iso === values.date);
  const dirty = Boolean(values.name || values.phone || values.notes);

  const set = <Key extends keyof Values>(key: Key, value: Values[Key]) => {
    setValues((current) => {
      const next = { ...current, [key]: value };
      // A new place, service or day can lose the chosen time.
      if (key === "location" || key === "service") {
        next.date = "";
        next.time = "";
      }
      if (key === "date") next.time = "";
      // A room for fewer guests lowers the party size to fit.
      if (key === "room") {
        const most = rooms.find((item) => item.id === value)?.guests;
        if (most && Number(next.party) > most) next.party = String(most);
      }
      // A new arrival keeps the departure only if it still fits.
      if (key === "arrival" && next.departure) {
        const fits = departureRange(String(value), nights);
        if (!fits || next.departure < fits.first || next.departure > fits.last)
          next.departure = "";
      }
      return next;
    });
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const dayLabel = (iso: string) => {
    const [year, month, date] = iso.split("-").map(Number);
    const instant = new Date(Date.UTC(year, month - 1, date, 12));
    return {
      weekday: new Intl.DateTimeFormat(locale, {
        weekday: "short",
        timeZone: "UTC",
      }).format(instant),
      date: new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      }).format(instant),
      long: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(instant),
    };
  };

  const stayMessage = (problem: NonNullable<ReturnType<typeof checkStay>>) => {
    if ("date" in problem)
      return fill(text.closedOn, { date: dayLabel(problem.date).long });
    if (problem.reason === "missing") return shared.required;
    if (problem.reason === "before") return text.departureBefore;
    if (problem.reason === "length")
      return fill(text.stayLength, {
        min: String(nights.min),
        max: String(nights.max),
      });
    return arrivals
      ? fill(text.arrivalOutside, {
          first: dayLabel(arrivals.first).long,
          last: dayLabel(arrivals.last).long,
        })
      : text.noDays;
  };

  function check(): Errors {
    const found: Errors = {};
    if (locations.length > 1 && !values.location)
      found.location = shared.required;
    if (
      settings.kind === "appointment" &&
      settings.services?.length &&
      !service
    )
      found.service = shared.required;
    if (stay) {
      const problem = checkStay(
        values.arrival,
        values.departure,
        stayRules,
        arrivals,
      );
      if (problem) found[problem.field] = stayMessage(problem);
      if (!values.departure && !found.departure)
        found.departure = shared.required;
    } else {
      if (!values.date) found.date = shared.required;
      if (!values.time) found.time = shared.required;
    }
    if (!values.name.trim()) found.name = shared.required;
    if (!values.phone.trim()) found.phone = shared.required;
    else if (!validPhone(values.phone)) found.phone = shared.invalidPhone;
    const email = values.email.trim();
    if (settings.email === "required" && !email) found.email = shared.required;
    else if (email && !validEmail(email)) found.email = shared.invalidEmail;
    if (settings.privacyCheckbox && !privacy) found.privacy = shared.required;
    return found;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = check();
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>(
            '[aria-invalid="true"], fieldset[data-invalid] input',
          )
          ?.focus(),
      );
      return;
    }
    const nightCount =
      stayNights === 1
        ? text.oneNight
        : fill(text.nights, { count: String(stayNights) });
    const when = stay
      ? `${dayLabel(values.arrival).date} – ${dayLabel(values.departure).date} (${nightCount})`
      : `${dayLabel(values.date).long}, ${values.time}`;
    const people =
      settings.kind === "appointment"
        ? undefined
        : fill(text.people, { count: values.party });
    const fields: FormField[] = [
      ...(location && locations.length > 1
        ? [{ name: "location", label: text.location, value: location.name }]
        : []),
      ...(service
        ? [{ name: "service", label: text.service, value: service.name }]
        : []),
      ...(room ? [{ name: "room", label: text.room, value: room.name }] : []),
      ...(people
        ? [
            {
              name: "party",
              label: stay ? text.guests : text.party,
              value: people,
            },
          ]
        : []),
      ...(stay
        ? [
            {
              name: "arrival",
              label: text.arrival,
              value: dayLabel(values.arrival).long,
            },
            {
              name: "departure",
              label: text.departure,
              value: `${dayLabel(values.departure).long} (${nightCount})`,
            },
          ]
        : [{ name: "date", label: text.date, value: when }]),
      { name: "name", label: text.name, value: cleanLine(values.name) },
      { name: "phone", label: text.phone, value: cleanLine(values.phone) },
      { name: "email", label: text.email, value: cleanLine(values.email) },
      { name: "notes", label: text.notes, value: cleanText(values.notes) },
    ].filter((field) => field.value);
    submit(
      {
        form: "booking",
        subject: [text.subject, room?.name, people ?? service?.name, when]
          .filter(Boolean)
          .join(" · "),
        fields,
        replyTo: validEmail(values.email) ? values.email.trim() : undefined,
        page: window.location.href,
        locale,
      },
      trap,
    );
  }

  const failure =
    state.phase === "failed"
      ? state.reason === "unavailable"
        ? shared.unavailable
        : [shared[state.reason], state.message].filter(Boolean).join(" ")
      : null;
  const shownDays = allDays ? days : days.slice(0, FIRST_DAYS);

  let body;
  if (state.phase === "sent")
    body = (
      <FormStatus tone="success">
        <p>{text.sent}</p>
        <div className={formStyles.actions}>
          <button type="button" className={formStyles.link} onClick={onClose}>
            {shared.close}
          </button>
        </div>
      </FormStatus>
    );
  else if (state.phase === "handoff")
    body = (
      <FormStatus tone="info">
        <p>
          {state.via === "whatsapp"
            ? shared.handoffWhatsapp
            : shared.handoffEmail}
        </p>
        <p>{text.confirmNote}</p>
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
          <button type="button" className={formStyles.link} onClick={onClose}>
            {shared.close}
          </button>
        </div>
      </FormStatus>
    );
  else
    body = (
      <form
        ref={formRef}
        className={formStyles.form}
        onSubmit={onSubmit}
        noValidate
        data-plugin="booking"
      >
        {locations.length > 1 && (
          <SelectField
            label={text.location}
            name="location"
            required
            placeholder="—"
            options={locations.map((item) => ({
              value: item.id,
              label: item.name,
            }))}
            value={values.location}
            onChange={(event) => set("location", event.target.value)}
            error={errors.location}
          />
        )}
        {stay && (
          <>
            {rooms.length > 0 && (
              <SelectField
                label={text.room}
                name="room"
                placeholder={text.anyRoom}
                options={rooms.map((item) => ({
                  value: item.id,
                  label: item.detail
                    ? `${item.name} · ${item.detail}`
                    : item.name,
                }))}
                value={values.room}
                onChange={(event) => set("room", event.target.value)}
              />
            )}
            {arrivals || !minute ? (
              <div className={formStyles.row}>
                <TextField
                  label={text.arrival}
                  name="arrival"
                  type="date"
                  required
                  min={arrivals?.first}
                  max={arrivals?.last}
                  value={values.arrival}
                  onChange={(event) => set("arrival", event.target.value)}
                  error={errors.arrival}
                />
                <TextField
                  label={text.departure}
                  name="departure"
                  type="date"
                  required
                  min={departures?.first ?? arrivals?.first}
                  max={departures?.last}
                  value={values.departure}
                  onChange={(event) => set("departure", event.target.value)}
                  error={errors.departure}
                  hint={
                    stayNights > 0
                      ? stayNights === 1
                        ? text.oneNight
                        : fill(text.nights, { count: String(stayNights) })
                      : undefined
                  }
                />
              </div>
            ) : (
              <FormStatus tone="info">{text.noDays}</FormStatus>
            )}
          </>
        )}
        {settings.kind !== "appointment" ? (
          <div>
            <ChoiceGroup
              legend={stay ? text.guests : text.party}
              name="party"
              value={values.party}
              columns={48}
              options={Array.from(
                { length: party.max - party.min + 1 },
                (_, index) => {
                  const count = String(party.min + index);
                  return { value: count, label: count };
                },
              )}
              onChange={(value) => set("party", value)}
            />
            <p className={styles.more}>
              {fill(stay ? text.guestsMore : text.partyMore, {
                max: String(party.max),
              })}
              {site?.contact.phone && (
                <>
                  {" "}
                  <a href={`tel:${site.contact.phone}`}>
                    {site.contact.displayPhone ?? site.contact.phone}
                  </a>
                </>
              )}
            </p>
          </div>
        ) : settings.services?.length ? (
          <SelectField
            label={text.service}
            name="service"
            required
            placeholder="—"
            options={settings.services.map((item) => ({
              value: item.id,
              label: item.detail ? `${item.name} · ${item.detail}` : item.name,
            }))}
            value={values.service}
            onChange={(event) => set("service", event.target.value)}
            error={errors.service}
          />
        ) : null}
        {!stay &&
          (location || settings.hours?.length) &&
          (days.length ? (
            <div>
              <ChoiceGroup
                legend={text.date}
                name="date"
                value={values.date}
                columns={84}
                options={shownDays.map((item) => {
                  const label = dayLabel(item.iso);
                  return {
                    value: item.iso,
                    label: label.weekday,
                    detail: label.date,
                  };
                })}
                onChange={(value) => set("date", value)}
                error={errors.date}
              />
              {!allDays && days.length > FIRST_DAYS && (
                <button
                  type="button"
                  className={styles.moreDays}
                  onClick={() => setAllDays(true)}
                >
                  {text.moreDays}
                </button>
              )}
            </div>
          ) : (
            minute > 0 && <FormStatus tone="info">{text.noDays}</FormStatus>
          ))}
        {day && (
          <ChoiceGroup
            legend={text.time}
            name="time"
            value={values.time}
            columns={72}
            options={day.times.map((time) => ({ value: time, label: time }))}
            onChange={(value) => set("time", value)}
            error={errors.time}
          />
        )}
        {values.date && !day && (
          <FormStatus tone="info">{text.noTimes}</FormStatus>
        )}
        <TextField
          label={text.name}
          name="name"
          autoComplete="name"
          required
          value={values.name}
          onChange={(event) => set("name", event.target.value)}
          error={errors.name}
          maxLength={120}
        />
        <div className={formStyles.row}>
          <TextField
            label={text.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(event) => set("phone", event.target.value)}
            error={errors.phone}
            maxLength={30}
          />
          {settings.email !== "hidden" && (
            <TextField
              label={text.email}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required={settings.email === "required"}
              optionalLabel={shared.optional}
              value={values.email}
              onChange={(event) => set("email", event.target.value)}
              error={errors.email}
              maxLength={200}
            />
          )}
        </div>
        {settings.notes && (
          <TextArea
            label={text.notes}
            name="notes"
            optionalLabel={shared.optional}
            hint={text.notesHint}
            rows={3}
            value={values.notes}
            onChange={(event) => set("notes", event.target.value)}
            maxLength={1000}
          />
        )}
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
        {Object.values(errors).some(Boolean) && (
          <FormStatus tone="error">{shared.fixErrors}</FormStatus>
        )}
        {failure && <FormStatus tone="error">{failure}</FormStatus>}
        {!available && !failure && (
          <FormStatus tone="error">{shared.unavailable}</FormStatus>
        )}
        <p className={styles.note}>{text.confirmNote}</p>
        <SubmitButton busy={state.phase === "sending"}>
          {state.phase === "sending" ? shared.sending : text.submit}
        </SubmitButton>
      </form>
    );

  return (
    <PluginDialog
      plugin="booking"
      title={title}
      intro={settings.intro && <p>{settings.intro}</p>}
      closeLabel={shared.close}
      onClose={onClose}
      guard={dirty && state.phase !== "sent"}
    >
      {body}
    </PluginDialog>
  );
}
