import Image from "next/image";

import type { Photo } from "@/content/services";

export function PhotoStrip({ photos }: { photos: Photo[] }) {
  if (!photos.length) return null;
  return (
    <section className="bg-white">
      <ul className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4 px-6 pb-[72px] md:pb-[100px]">
        {photos.map((p, i) => (
          <li key={i} className="relative h-60 overflow-hidden rounded-[18px] md:h-[360px]">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1240px) 400px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
