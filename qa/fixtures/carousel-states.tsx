"use client";

import { useState } from "react";
import { MediaCarousel } from "@/components/media/media-carousel";
import type { MediaMessages } from "@/components/media/messages";
import type { SiteMediaAsset } from "@/site/schema";

export function CarouselStates({
  images,
  messages,
}: {
  images: readonly SiteMediaAsset[];
  messages: MediaMessages;
}) {
  const [populated, setPopulated] = useState(true);
  return (
    <>
      <button onClick={() => setPopulated((value) => !value)}>
        {populated ? "Clear carousel" : "Load carousel"}
      </button>
      <MediaCarousel images={populated ? images : []} messages={messages} />
    </>
  );
}
