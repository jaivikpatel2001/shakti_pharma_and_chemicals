import Image from "next/image";
import { site } from "@/config/site";
import type { Photo as PhotoData } from "@/content/home";

type Props = { photo: PhotoData; sizes: string; className?: string; preload?: boolean };

/** Fills its box, so the caller sets the size or aspect ratio. In a draft, Unsplash photos are tagged as stand-ins. */
export function Photo({ photo, sizes, className = "", preload = false }: Props) {
  return (
    <figure className={`relative overflow-hidden bg-land ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={`object-cover ${preload ? "" : "settle"}`}
      />
      {site.draft && photo.src.startsWith("https://images.unsplash.com") && (
        <figcaption className="absolute bottom-0 left-0 bg-paper px-2.5 py-1 text-xs text-muted">Stand-in photo</figcaption>
      )}
    </figure>
  );
}
