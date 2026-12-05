import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../../_components/Reveal";
import { SiteFooter, SiteHeader, container } from "../../_components/site";

export const metadata: Metadata = {
  title: "Ohere case study — Victor Chidiadi",
  description:
    "Designing a modern credit card experience for everyday Africans.",
};

// Heights (px) of public/work/ohere/section-01..16.webp, each 2420px wide (2x export).
// Cut at the whitespace between content blocks so each block animates in on its own.
const slices = [
  2038, 1508, 1902, 2052, 2862, 1789, 2455, 2473, 712, 2392, 1516, 3775, 3760,
  1898, 1073, 563,
];

// Background colour baked into the case study images — page matches it so they blend
const PAGE_BG = "#fefdf5";

export default function OhereCaseStudy() {
  return (
    <main className="flex-1" style={{ backgroundColor: PAGE_BG }}>
      {/* Reading progress bar */}
      <div
        aria-hidden
        className="scroll-progress fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-ink"
      />

      <div className={container}>
        <SiteHeader />

        <nav aria-label="Breadcrumb" className="mt-16 text-lg">
          <ol className="flex items-center gap-3">
            <li>
              <Link href="/" className="text-muted transition hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden className="text-black/20">
              |
            </li>
            <li aria-current="page">Ohere</li>
          </ol>
        </nav>
      </div>

      {/* Case study sections: sized to the design's 1x width; each one
          fades, lifts and sharpens into place as it scrolls into view */}
      <div className="mx-auto mt-6 w-full max-w-[1040px] pb-24">
        {slices.map((h, i) => {
          const img = (
            <Image
              src={`/work/ohere/section-${String(i + 1).padStart(2, "0")}.webp`}
              alt={
                i === 0
                  ? "Ohere case study: making credit easier to understand, use and build"
                  : `Ohere case study, section ${i + 1}`
              }
              width={2420}
              height={h}
              sizes="(min-width: 1040px) 1040px, 100vw"
              priority={i === 0}
              className="block h-auto w-full"
            />
          );
          // First section is above the fold — show it immediately
          return i === 0 ? (
            <div key={i}>{img}</div>
          ) : (
            <Reveal key={i}>{img}</Reveal>
          );
        })}
      </div>

      <SiteFooter variant="dark" />
    </main>
  );
}
