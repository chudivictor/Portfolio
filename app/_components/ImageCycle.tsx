"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Stacks images and crossfades between them on a timer,
 * with a slow zoom on the visible one. Pauses for reduced-motion users.
 */
export default function ImageCycle({
  images,
  interval = 3500,
  sizes,
}: {
  images: string[];
  interval?: number;
  sizes: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes={sizes}
          priority={i === 0}
          // Active: fade in + slow zoom. Outgoing: fade out, then reset zoom once hidden.
          className={`object-cover transition-[opacity,scale] ease-out ${
            i === index
              ? "scale-105 opacity-100 duration-[1000ms,4500ms]"
              : "scale-100 opacity-0 duration-[1000ms,0ms] delay-[0ms,1000ms]"
          }`}
        />
      ))}
    </div>
  );
}
