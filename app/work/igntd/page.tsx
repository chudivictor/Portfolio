import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../../_components/Reveal";
import { SiteFooter, SiteHeader, container } from "../../_components/site";

export const metadata: Metadata = {
  title: "IGNTD case study — Victor Chidiadi",
  description:
    "IGNTD Redesign: increasing user retention and engagement on a recovery PWA.",
};

// Exported from Figma (Portfolio assets › IGNTD) at 2x and cut at each section frame.
// Files: public/work/igntd/section-01..13.webp, each 3024px wide.
// `bg` is the section's band colour, extended full-width so bands meet the screen edges.
const WHITE = "#ffffff";
const GREY = "#f5f5f7";
const sections = [
  { h: 2974, bg: WHITE }, // Title, cover, client/team/timeline/platform
  { h: 1818, bg: GREY }, //  About IGNTD
  { h: 1062, bg: WHITE }, // The problem
  { h: 4014, bg: GREY }, //  The objective + features sheet
  { h: 1604, bg: WHITE }, // Crafting a solution: navigation
  { h: 2712, bg: GREY }, //  Existing assessment
  { h: 3768, bg: WHITE }, // Home page features
  { h: 1912, bg: GREY }, //  My Data page
  { h: 1901, bg: WHITE }, // Programs
  { h: 2013, bg: "#f7f7f7" }, // Full-bleed showcase
  { h: 1912, bg: GREY }, //  Community
  { h: 1970, bg: WHITE }, // What's next
  { h: 664, bg: GREY }, //   Thank you
];

export default function IgntdCaseStudy() {
  return (
    <main className="flex-1 bg-white">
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
            <li aria-current="page">IGNTD</li>
          </ol>
        </nav>
      </div>

      {/* Case study sections, each fading up into view on scroll */}
      <div className="mt-6">
        {sections.map((s, i) => {
          const img = (
            <Image
              src={`/work/igntd/section-${String(i + 1).padStart(2, "0")}.webp`}
              alt={
                i === 0
                  ? "IGNTD Redesign: increasing user retention and engagement"
                  : `IGNTD case study, section ${i + 1}`
              }
              width={3024}
              height={s.h}
              sizes="(min-width: 1512px) 1512px, 100vw"
              priority={i === 0}
              className="mx-auto block h-auto w-full max-w-[1512px]"
            />
          );
          return (
            <div key={i} style={{ backgroundColor: s.bg }}>
              {i === 0 ? img : <Reveal>{img}</Reveal>}
            </div>
          );
        })}
      </div>

      <SiteFooter variant="dark" />
    </main>
  );
}
