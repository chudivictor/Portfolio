import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import SiteShell from "@/components/SiteShell";
import { about, credentials, site } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

export const metadata: Metadata = {
  title: `About - ${site.name}`,
  description: site.description,
};

export default function AboutPage() {
  return (
    <SiteShell>
      {/* Desktop: the header floats over the full-bleed portrait, so it runs light. */}
      <div className="hidden lg:block relative">
        <div className="absolute top-0 left-0 right-0 z-20">
          <div className="mx-auto max-w-full lg:max-w-378">
            <Header variant="dark" />
          </div>
        </div>
      </div>

      <div className="flex">
        <div className="hidden lg:block w-1/2 h-screen sticky top-0 shrink-0 animate-[fadeInUp_0.6s_ease-out]">
          <div className="relative w-full h-full">
            <Image
              src={about.portrait}
              alt={site.name}
              fill
              priority
              className="object-cover object-top-left"
            />
          </div>
        </div>

        <div className="lg:hidden relative w-full h-[70vh] overflow-hidden opacity-100 animate-[fadeInUp_0.6s_ease-out]">
          <Image src={about.portrait} alt={site.name} fill priority className="object-cover" />
        </div>

        <div className="hidden lg:block w-1/2 bg-[#f7f8fb] min-h-screen">
          <div className="max-w-162 ml-20 pt-50 pb-20">
            <Intro />
            <Blocks />
            <LensGrid />
          </div>
        </div>
      </div>

      {/* Mobile: compact header tucked over the top of the copy. */}
      <div className="lg:hidden relative">
        <div className="mx-auto max-w-full">
          <Header logoOnly className="relative -mb-26 z-10" />
        </div>
      </div>

      <div className="lg:hidden px-6 pt-12.5 pb-10">
        <Intro />
        <Blocks />
        <LensGridMobile />
      </div>
    </SiteShell>
  );
}

function Intro() {
  return (
    <div className="flex flex-col gap-4 lg:gap-5 animate-[fadeInUp_0.6s_ease-out_0.1s_both]">
      <h1
        className={`${font} text-[32px] lg:text-[48px] leading-10 lg:leading-14 font-normal text-[#292d3a]`}
      >
        {about.heading}
      </h1>
      <p className={`${font} text-sm leading-5 font-light text-[#535a6f]`}>
        For more than five years, I&apos;ve designed products, brands, and systems that drive
        measurable growth, supporting individuals and startups through 0→1 launches, redesigns, and
        growth phases.
      </p>
      <p className={`${font} text-sm leading-5 font-light text-[#535a6f]`}>
        Having worked with high-octane AA founders backed by Y Combinator, Hashed Emergent, and
        General Catalyst, I understand how expensive delays can be.
      </p>
      <p className={`${font} text-sm leading-5 font-light text-[#535a6f]`}>
        Alongside design, I unblock designers through{" "}
        <a
          href={about.mentorship}
          target="_blank"
          className="underline hover:opacity-70 transition-opacity"
        >
          mentorship
        </a>
        , and{" "}
        <a
          href={about.community}
          target="_blank"
          className="underline hover:opacity-70 transition-opacity"
        >
          community
        </a>{" "}
        resources.
      </p>
    </div>
  );
}

function Blocks() {
  return (
    <>
      <div className="mt-10 flex flex-col gap-2" style={{ animation: "fadeInUp 0.6s ease-out 0.2s both" }}>
        <p className={`${font} text-sm leading-5 text-[#535a6f] font-normal`}>
          Must haves<span className="italic font-thin"> (design edition)</span>
        </p>
        <BulletList items={about.mustHaves} />
      </div>

      <div className="mt-10 flex flex-col gap-2" style={{ animation: "fadeInUp 0.6s ease-out 0.3s both" }}>
        <p className={`${font} text-sm leading-5 text-[#535a6f] font-normal`}>My credentials</p>
        <BulletList items={credentials} />
      </div>

      <div className="mt-10 flex flex-col gap-2" style={{ animation: "fadeInUp 0.6s ease-out 0.5s both" }}>
        <p className={`${font} text-sm leading-5 text-[#535a6f] font-normal`}>Talks</p>
        <ul className={`${font} text-sm font-light leading-5 text-[#70778b] space-y-2`}>
          {about.talks.map((talk) => (
            <li key={talk.href}>
              <a href={talk.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                <span data-text={talk.title}>{talk.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={`${font} text-sm font-light leading-5 text-[#70778b] list-disc pl-5 space-y-2`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Two rows of four on desktop; captions are carried by the alt text only. */
function LensGrid() {
  const rows = [about.lens.slice(0, 4), about.lens.slice(4, 8)];
  return (
    <div className="mt-10 flex flex-col gap-2">
      <p className={`${font} text-sm leading-5 text-[#535a6f] font-normal`}>Life&apos;s lens</p>
      <div className="flex flex-col gap-0.5 w-full">
        {rows.map((row, i) => (
          <div key={i} className="flex gap-0.5 w-full">
            {row.map((shot, j) => (
              <Image
                key={`${shot.src}-${j}`}
                src={shot.src}
                alt={shot.caption}
                width={160}
                height={192}
                className="rounded-sm object-cover w-[23%] h-48"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two-up on mobile, each shot captioned beneath. */
function LensGridMobile() {
  const rows = [];
  for (let i = 0; i < about.lens.length; i += 2) rows.push(about.lens.slice(i, i + 2));

  return (
    <div className="mt-10 flex flex-col gap-2">
      <p className={`${font} text-sm leading-5 text-[#535a6f] font-normal`}>Life&apos;s lens</p>
      <div className="flex flex-col gap-2">
        {rows.map((row, i) => (
          <div key={i} className="flex gap-1">
            {row.map((shot, j) => (
              <div key={`${shot.src}-${j}`} className="flex-1 flex flex-col gap-2">
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  width={189}
                  height={216}
                  className="rounded-sm object-cover w-full h-52"
                />
                <p
                  className={`${font} text-[10px] leading-3 font-light text-[#70778b] text-center`}
                >
                  {shot.caption}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
