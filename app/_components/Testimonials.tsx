"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string; // e.g. "/testimonials/jane.jpg" in /public
};

const themes = {
  light: {
    dotActive: "border border-muted bg-transparent",
    dot: "bg-black/10 hover:bg-black/20",
    quote: "text-foreground/90",
    avatarBg: "bg-black/10",
    subtle: "text-muted",
    role: "text-foreground/80",
  },
  dark: {
    dotActive: "border border-white/60 bg-transparent",
    dot: "bg-white/15 hover:bg-white/30",
    quote: "text-white/90",
    avatarBg: "bg-white/10",
    subtle: "text-white/60",
    role: "text-white/60",
  },
};

export default function Testimonials({
  items,
  variant = "light",
}: {
  items: Testimonial[];
  variant?: "light" | "dark";
}) {
  const c = themes[variant];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance; each quote stays up long enough to read (~4 words/sec, min 7s)
  useEffect(() => {
    if (paused || items.length < 2) return;
    const words = items[index]?.quote.split(/\s+/).length ?? 0;
    const ms = Math.max(7000, words * 250);
    const id = setTimeout(() => setIndex((i) => (i + 1) % items.length), ms);
    return () => clearTimeout(id);
  }, [paused, index, items]);

  const t = items[index];
  if (!t) return null;

  return (
    <div
      className="flex flex-col items-center text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {items.length > 1 && (
        <div className="flex gap-2" role="tablist" aria-label="Testimonials">
          {items.map((item, i) => (
            <button
              key={item.name + i}
              role="tab"
              aria-selected={i === index}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-4 w-4 rounded-full transition ${
                i === index
                  ? c.dotActive
                  : c.dot
              }`}
            />
          ))}
        </div>
      )}

      <blockquote
        key={index}
        className={`mt-8 max-w-[900px] animate-[fade_0.5s_ease] italic ${
          t.quote.length > 220
            ? "text-lg leading-[1.6] md:text-[22px]"
            : "text-2xl leading-[1.45] md:text-[30px]"
        } ${c.quote}`}
      >
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <div className="mt-8 flex items-center gap-4 text-left">
        <div className={`relative h-15 w-15 overflow-hidden rounded-full ${c.avatarBg}`}>
          {t.avatar ? (
            <Image src={t.avatar} alt={t.name} fill sizes="60px" className="object-cover" />
          ) : (
            <span className={`flex h-full w-full items-center justify-center text-lg ${c.subtle}`}>
              {t.name.charAt(0)}
            </span>
          )}
        </div>
        <div>
          <p className="text-xl">{t.name}</p>
          <p className={`mt-1 text-lg ${c.role}`}>{t.role}</p>
        </div>
      </div>
    </div>
  );
}
