"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { testimonials } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";
const ROTATE_MS = 7000;

export function useTestimonialRotation() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [index]);

  const go = useCallback((i: number) => setIndex(i), []);
  return { index, go, active: testimonials[index] };
}

export function TestimonialDots({ index, go }: { index: number; go: (i: number) => void }) {
  return (
    <div className="flex gap-1.5 mb-6">
      {testimonials.map((t, i) => (
        <button
          key={t.authorName}
          type="button"
          onClick={() => go(i)}
          className={`rounded-full bg-bg-card h-3 w-3 ${i === index ? "border border-primary" : ""}`}
          aria-label={`Go to testimonial ${i + 1}`}
        />
      ))}
    </div>
  );
}

/** Centred variant used in the site footer. */
export default function FooterTestimonials() {
  const { index, go, active } = useTestimonialRotation();

  return (
    <div className="relative w-full flex flex-col items-center">
      <TestimonialDots index={index} go={go} />
      <div className="flex flex-col gap-6 items-center max-w-95.5 lg:max-w-223.5 min-h-50 lg:min-h-55 overflow-hidden">
        <div
          key={index}
          className="flex flex-col gap-6 items-center transition-all duration-500 opacity-100 translate-x-0 animate-[fadeInUp_0.5s_ease-out]"
        >
          <blockquote
            className={`${font} text-lg lg:text-[32px] leading-6 lg:leading-10 font-light italic text-[#292d3a] text-center`}
          >
            &quot;{active.quote}&quot;
          </blockquote>
          <div className="flex items-center gap-3">
            <Image
              src={active.avatar}
              alt={active.authorName}
              width={48}
              height={48}
              className="rounded-full size-12 object-cover"
            />
            <div className="flex flex-col gap-1">
              <p className={`${font} text-base font-normal leading-6 text-[#292d3a]`}>
                {active.authorName}
              </p>
              <p className={`${font} text-sm font-light leading-5 text-[#5264ac]`}>
                {active.authorTitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Left-aligned variant that sits under the Services page banner. */
export function ServicesTestimonials() {
  const { index, go, active } = useTestimonialRotation();

  return (
    <div className="flex flex-col w-full">
      <TestimonialDots index={index} go={go} />
      <div className="overflow-hidden">
        <div
          key={index}
          className="flex flex-col gap-6 transition-all duration-500 opacity-100 translate-x-0 animate-[fadeInUp_0.5s_ease-out]"
        >
          <blockquote
            className={`${font} text-lg lg:text-2xl leading-6 lg:leading-8 font-light italic text-[#292d3a]`}
          >
            &quot;{active.quote}
          </blockquote>
          <div className="flex items-center gap-3">
            <Image
              src={active.avatar}
              alt={active.authorName}
              width={48}
              height={48}
              className="rounded-sm overflow-hidden size-12 object-cover"
            />
            <div className="flex flex-col gap-1">
              <p className="text-base font-normal leading-6 text-[#292d3a]">{active.authorName}</p>
              <p className="text-sm font-light leading-5 text-[#5264ac]">{active.authorTitle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
