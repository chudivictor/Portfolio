"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

export type GalleryItem = {
  type: "image" | "video";
  src: string; // path in /public, e.g. "/work/koins-merchant/02.jpg"
  thumb?: string; // thumbnail image; defaults to src (images) or poster (videos)
  poster?: string; // video only: still frame shown before playback
  alt: string;
  caption?: string;
  exists: boolean; // resolved on the server — missing files show a placeholder
};

/**
 * Sticky thumbnail rail on the left, full-size media stacked on the right.
 * Clicking a thumbnail scrolls to its media; the active thumbnail follows scroll.
 */
export default function CaseStudyGallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.index));
          }
        }
      },
      // "active" = the item crossing the middle band of the viewport
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [items.length]);

  const goTo = (i: number) => {
    setActive(i);
    refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="grid gap-10 md:grid-cols-[160px_1fr] md:gap-16 lg:gap-28">
      {/* Thumbnail rail */}
      <nav aria-label="Gallery" className="hidden md:block">
        <ul className="sticky top-8 flex max-h-[calc(100vh-4rem)] flex-col gap-5 overflow-y-auto p-1.5 [scrollbar-width:none]">
          {items.map((item, i) => {
            const thumb = item.thumb ?? (item.type === "video" ? item.poster : item.src);
            return (
              <li key={item.src}>
                <button
                  onClick={() => goTo(i)}
                  aria-label={`Show ${item.caption ?? item.alt}`}
                  aria-current={active === i}
                  className={`relative block aspect-[3/2] w-full overflow-hidden rounded-lg bg-white/5 transition duration-300 ${
                    active === i
                      ? "opacity-100 ring-2 ring-[#6d7cff] ring-offset-2 ring-offset-ink"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  {item.exists && thumb ? (
                    <Image src={thumb} alt="" fill sizes="320px" className="object-cover object-top" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-widest text-white/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                  {item.type === "video" && (
                    <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-white">
                      ▶ Video
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Media stack */}
      <div className="flex flex-col gap-10">
        {items.map((item, i) => (
          <figure
            key={item.src}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="scroll-mt-8"
          >
            <Reveal>
              <div className="overflow-hidden rounded-2xl bg-white/5">
                {!item.exists ? (
                  <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 text-center text-white/40">
                    <span className="text-sm uppercase tracking-[0.2em]">
                      {item.type === "video" ? "Video" : "Image"} {i + 1}
                    </span>
                    <span className="font-mono text-xs">public{item.src}</span>
                  </div>
                ) : item.type === "video" ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={item.alt}
                    className="block h-auto w-full"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={2400}
                    height={1500}
                    sizes="(min-width: 768px) 75vw, 100vw"
                    priority={i === 0}
                    className="block h-auto w-full"
                  />
                )}
              </div>
            </Reveal>
            {item.caption && (
              <figcaption className="mt-4 text-center text-white/60">{item.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
