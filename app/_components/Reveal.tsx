"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades, lifts and un-blurs its children the first time they scroll into view.
 * Respects prefers-reduced-motion (handled in CSS via motion-safe).
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`motion-safe:transition-[opacity,transform,filter] motion-safe:duration-[900ms] motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible
          ? "opacity-100 translate-y-0 scale-100 blur-0"
          : "motion-safe:opacity-0 motion-safe:translate-y-16 motion-safe:scale-[0.97] motion-safe:blur-sm"
      } ${className}`}
    >
      {children}
    </div>
  );
}
