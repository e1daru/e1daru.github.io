import type { Photo } from "@/data/hackathons";

// Fixed 3:2 frames with width and height set, so nothing shifts as photos load.
// Lazy-loaded: the gallery always sits below the event text.
export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  if (!photos.length) return null;
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {photos.map((p) => (
        <figure key={p.src} className="m-0">
          <a href={p.src} target="_blank" rel="noreferrer" aria-label={`Open full-size photo: ${p.alt}`}>
            <img
              src={p.src}
              width={p.w}
              height={p.h}
              alt={p.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[3/2] object-cover rounded-lg border border-zinc-800"
            />
          </a>
          <figcaption className="mt-2 text-sm text-zinc-400 leading-snug">
            {p.caption}
            {p.credit && <span className="text-zinc-400"> · Photo: {p.credit}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
