"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

/**
 * The case-study gallery: a sticky thumbnail rail on desktop and a snapping
 * filmstrip on mobile, both tracking whichever frame is in view.
 */
export default function ProjectGallery({ gallery }: { gallery: GalleryItem[] }) {
  const [active, setActive] = useState(0);
  const frames = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(Number((visible.target as HTMLElement).dataset.imageIndex));
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-20% 0px -20% 0px" },
    );
    frames.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jump = (i: number) =>
    frames.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="flex gap-8 lg:gap-24 mt-10 lg:mt-20">
      <div className="hidden lg:block">
        <aside className="hidden lg:block sticky h-fit" style={{ top: "60px" }}>
          <div className="flex flex-col gap-4 w-31.25 relative z-10">
            {gallery.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => jump(i)}
                className={`aspect-100/80 w-full rounded overflow-hidden transition-all relative ${
                  i === active ? "opacity-100" : "opacity-70 hover:opacity-90"
                }`}
                style={
                  i === active
                    ? { outline: "1.5px solid var(--color-primary)", outlineOffset: "2px" }
                    : { outline: "none", outlineOffset: 0 }
                }
                aria-label={`Go to ${item.caption || `image ${i + 1}`}`}
              >
                <Image
                  src={item.poster ?? item.src}
                  alt={`Thumbnail ${i + 1}`}
                  width={125}
                  height={100}
                  className="object-cover w-full h-full"
                />
              </button>
            ))}
          </div>
        </aside>
      </div>

      <div className="flex-1 max-w-281">
        <div className="lg:hidden w-[90vw] mx-auto overflow-hidden">
          <div className="flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory scrollbar-hide">
            {gallery.map((item, i) => (
              <a key={item.src} href={`#image-${i}`} className="flex-none w-[100px] h-20 rounded snap-start">
                <div className="relative w-full h-full rounded overflow-hidden bg-[#252831]">
                  <Thumb item={item} index={i} />
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:gap-10">
          {gallery.map((item, i) => (
            <div
              key={item.src}
              id={`image-${i}`}
              ref={(el) => {
                frames.current[i] = el;
              }}
              data-image-index={i}
              className="flex flex-col gap-3 lg:gap-4"
            >
              <div className="w-[90vw] max-w-full lg:w-full aspect-[1157/772] lg:aspect-1124/750 bg-[#252831] rounded-lg overflow-hidden relative">
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(min-width: 1024px) 1124px, 90vw"
                    className="object-cover"
                  />
                )}
              </div>
              {item.caption && (
                <p className={`${font} text-sm font-light leading-5 text-[#969ea5] text-center leading-5`}>
                  {item.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Thumb({ item, index }: { item: GalleryItem; index: number }) {
  if (item.type === "video") {
    return <video src={item.src} playsInline className="w-full h-full object-cover" />;
  }
  return (
    <Image
      src={item.src}
      alt={item.caption || `Thumbnail ${index + 1}`}
      fill
      sizes="100px"
      className="object-cover"
    />
  );
}
