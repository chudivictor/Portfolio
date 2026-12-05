import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../_components/Reveal";
import { SiteBrand, SiteFooter, SiteNav, credentials } from "../_components/site";

export const metadata: Metadata = {
  title: "About — Victor Chidiadi",
  description:
    "Product designer partnering with founders to design and launch revenue-driven products.",
};

/* ──────────────────────────────────────────────────────────────────────
   CONTENT: edit the About page here.
   Portrait goes in public/about/ as portrait.jpg, portrait.png or portrait.webp
   ────────────────────────────────────────────────────────────────────── */
const PORTRAIT_CANDIDATES = ["/about/portrait.jpg", "/about/portrait.png", "/about/portrait.webp"];

const MENTORSHIP_URL = "#"; // TODO
const COMMUNITY_URL = "#"; // TODO

const mustHaves = [
  "Purpose: Every design decision starts with why",
  "Precision: Clarity over clutter",
  "Performance: Design is only valuable when it ships",
];

// Your talks / workshops. Leave empty to hide the section.
const talks: { title: string; href?: string }[] = [];
/* ────────────────────────────────────────────────────────────────────── */

const sectionLabel = "text-lg font-semibold text-foreground";
const list = "mt-[2px] text-lg leading-[35px] text-[#70778b]";

export default function About() {
  const portrait = PORTRAIT_CANDIDATES.find((p) =>
    fs.existsSync(path.join(process.cwd(), "public", p))
  );

  return (
    <main className="flex-1">
      <div className="lg:grid lg:grid-cols-2">
        {/* Portrait: stays pinned while the text column scrolls */}
        <div className="relative h-[70vh] overflow-hidden bg-[#2b2e35] lg:sticky lg:top-0 lg:h-screen">
          {portrait ? (
            <Image
              src={portrait}
              alt="Victor Chidiadi"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-b from-[#3a3d44] to-[#1d1f24] pb-16 font-mono text-xs text-white/40">
              Add your photo: public/about/portrait.jpg
            </div>
          )}
          {/* Darken the top a touch so the name stays legible over the photo */}
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/40 to-transparent" />
          <div className="absolute left-6 top-12 md:left-12 lg:left-16 xl:left-[100px]">
            <SiteBrand dark />
          </div>
        </div>

        {/* Text column */}
        <div className="px-6 pb-32 md:px-12 lg:px-16 xl:px-[100px]">
          <header className="flex pt-12 lg:justify-end">
            {/* One row on desktop: don't let the flex header squeeze the nav into columns */}
            <SiteNav className="shrink-0 lg:flex-nowrap lg:gap-x-[clamp(32px,4vw,80px)]" />
          </header>

          {/* Two lines: each line is kept whole, and the size scales with the column */}
          <h1 className="mt-20 text-[40px] leading-[1.12] tracking-[-0.02em] sm:text-5xl lg:mt-28 lg:text-[clamp(40px,3.4vw,64px)]">
            <span className="sm:whitespace-nowrap">Speed isn&apos;t optional.</span>
            <br />
            <span className="sm:whitespace-nowrap">Execution is survival.</span>
          </h1>

          <Reveal className="mt-10 max-w-[800px] space-y-7 text-lg leading-relaxed text-muted md:text-xl">
            <p>
              For more than four years, I&apos;ve designed products and systems
              that drive measurable growth, supporting founders and startups
              through 0→1 launches, redesigns, and growth phases.
            </p>
            <p>
              Having worked with fast-moving teams across fintech, payments,
              govtech, and healthcare, I understand how expensive delays can be.
            </p>
            <p>
              Alongside design, I unblock designers through{" "}
              <a href={MENTORSHIP_URL} className="text-foreground underline underline-offset-2">
                mentorship
              </a>
              , and{" "}
              <a href={COMMUNITY_URL} className="text-foreground underline underline-offset-2">
                community
              </a>{" "}
              resources.
            </p>
          </Reveal>

          <Reveal className="mt-16">
            <h2 className={sectionLabel}>
              Must haves <em className="font-normal">(design edition)</em>
            </h2>
            <ul className={`${list} list-disc pl-6`}>
              {mustHaves.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-16">
            <h2 className={sectionLabel}>My credentials</h2>
            <ul className={`${list} list-disc pl-6`}>
              {credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>

          {talks.length > 0 && (
            <Reveal className="mt-16">
              <h2 className={sectionLabel}>Talks</h2>
              <ul className={`${list} space-y-2.5`}>
                {talks.map((t) => (
                  <li key={t.title}>
                    {t.href ? (
                      <a href={t.href} className="transition hover:text-foreground">
                        {t.title}
                      </a>
                    ) : (
                      t.title
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>

      {/* Testimonials + footer appear once the text column ends */}
      <SiteFooter />
    </main>
  );
}
