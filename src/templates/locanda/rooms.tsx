import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import type { TemplateContext, TemplatePageModule } from "@/extension";
import { BookingActions, RoomFacts, Stay } from "./parts";
import styles from "./locanda.module.css";
import { external, locandaOf, type Locanda, type Room } from "./locanda";

export function describe(context: TemplateContext) {
  const locanda = locandaOf(context);
  return {
    title: `${locanda.copy.roomsTitle} · ${locanda.name}`,
    description: locanda.rooms.map((room) => room.name).join(" · "),
  };
}

/** One room: its pictures, what it has, its price and a way to ask for it. */
function RoomDetail({ room, locanda }: { room: Room; locanda: Locanda }) {
  const { copy } = locanda;
  const images = room.images ?? [];
  const [main, ...more] = images;
  const reserve = locanda.reserveRoom(room);
  return (
    <article
      id={room.id}
      className={styles.room}
      aria-labelledby={`${room.id}-title`}
      data-images={images.length ? "" : undefined}
    >
      {main && (
        <div
          role="group"
          className={styles.roomPictures}
          aria-label={copy.roomPhotos}
        >
          <figure className={styles.roomPicture}>
            <Image
              src={main.src}
              alt={main.alt}
              fill
              unoptimized
              sizes="(max-width: 56rem) 100vw, 55vw"
            />
          </figure>
          {more.length > 0 && (
            <ul className={styles.roomThumbs}>
              {more.map((picture) => (
                <li key={picture.src}>
                  <figure className={styles.roomThumb}>
                    <Image
                      src={picture.src}
                      alt={picture.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 56rem) 33vw, 18vw"
                    />
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className={styles.roomBody}>
        <h2 id={`${room.id}-title`} className={styles.roomTitle}>
          {room.name}
        </h2>
        <RoomFacts room={room} locanda={locanda} />
        {room.summary && <p className={styles.lead}>{room.summary}</p>}
        {room.features?.length ? (
          <ul className={styles.features}>
            {room.features.map((feature) => (
              <li key={feature}>
                <Check size={16} strokeWidth={2} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        ) : null}
        {(room.price || reserve) && (
          <div className={styles.roomOffer}>
            {room.price && (
              <p className={styles.roomPrice}>
                {room.price}
                {room.priceNote && <span>{room.priceNote}</span>}
              </p>
            )}
            {reserve && (
              <a
                href={reserve}
                {...external(reserve)}
                className={styles.button}
              >
                {copy.bookRoom}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

/** Every room in full, with the arrival times and the ways to ask for dates.
 * Published only when the house lists at least one room. */
const RoomsPage: TemplatePageModule["default"] = ({ context }) => {
  const locanda = locandaOf(context);
  if (!locanda.rooms.length) notFound();
  const { copy } = locanda;
  return (
    <main id="content" className={styles.roomsPage}>
      <header className={`${styles.container} ${styles.pageHead}`}>
        <p className={styles.eyebrow}>{copy.roomsEyebrow}</p>
        <h1 className={styles.pageTitle}>{copy.roomsTitle}</h1>
        {locanda.store.tagline && (
          <p className={styles.lead}>{locanda.store.tagline}</p>
        )}
      </header>

      {locanda.rooms.length > 1 && (
        <nav aria-label={copy.roomsTitle} className={styles.roomNav}>
          <ul className={styles.container}>
            {locanda.rooms.map((room) => (
              <li key={room.id}>
                <a href={`#${room.id}`}>{room.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className={`${styles.container} ${styles.roomList}`}>
        {locanda.rooms.map((room) => (
          <RoomDetail key={room.id} room={room} locanda={locanda} />
        ))}
      </div>

      <Stay locanda={locanda} />

      <div className={`${styles.container} ${styles.pageEnd}`}>
        <BookingActions locanda={locanda} />
      </div>
    </main>
  );
};
export default RoomsPage;
