import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import ImageCycle from "./_components/ImageCycle";
import Link from "next/link";
import {
  BookCallButton,
  credentials,
  EMAIL,
  buttonBase,
  SiteFooter,
  SiteHeader,
  container,
} from "./_components/site";

const partners = [
  { name: "Ohere Technologies", tag: "Fintech" },
  { name: "Zerone Space", tag: "SaaS" },
  { name: "Anamen Limted", tag: "" },
  { name: "Data Immersion Hub", tag: "Edutech" },
  { name: "Koins Microfinance Bank", tag: "Fintech" },
];

const projects: {
  status: "Live" | "Coming Soon";
  tags: string;
  title: string;
  image?: string;
  href?: string; // case study page; card becomes clickable when set
}[] = [
  {
    status: "Live",
    tags: "Fintech, Mobile App Design, Card Design",
    title: "Designing a modern credit card experience for everyday Africans",
    image: "/work/ohere.png",
    href: "/work/ohere",
  },
  {
    status: "Live",
    tags: "GovTech, Web Platform, Payments",
    title: "Digitizing access to government services for millions of citizens",
    image: "/work/riverstate.png",
  },
  {
    status: "Live",
    tags: "BNPL, Website Design, E-commerce",
    title: "Simplifying installment payments for everyday purchases",
    image: "/work/bnpl.png",
  },
  {
    status: "Live",
    tags: "Health & Wellness, Mobile App Design, Behaviour Change",
    title: "Find Lifelong Freedom From Addiction with IGNTD",
    image: "/work/igntd.png",
    href: "/work/igntd",
  },
  {
    status: "Live",
    tags: "Dashboard Design, Data Visualization, B2B",
    title: "Monitoring merchant health, growth and performance across the POS network.",
    image: "/work/koinmerchantplatform.png",
    href: "/work/koins-merchant",
  },
  {
    status: "Coming Soon",
    tags: "AI Product, Healthcare, Scheduling",
    title: "AI front office for physical therapists",
    image: "/work/bookings.png",
  },
];

export default function Home() {
  const workImages = projects
    .map((p) => p.image)
    .filter((src): src is string => !!src && fs.existsSync(path.join(process.cwd(), "public", src)));

  return (
    <main className="flex-1">
      {/* Light section */}
      <div className={container}>
        <SiteHeader />

        <section className="pb-10 pt-32 md:pt-52">
          <h1 className="max-w-[1220px] text-[40px] leading-[1.12] tracking-[-0.02em] sm:text-5xl lg:text-[64px]">
            Ideas are no one&apos;s monopoly. Design partner for fast-moving
            founders and entrepreneurs.
          </h1>
          <p className="mt-10 max-w-[1060px] text-lg leading-relaxed text-muted md:text-xl">
            I partner with founders and ambitious individuals to design and
            launch revenue-driven mobile apps, web applications, and modern
            websites that deliver measurable results.
          </p>
          <div className="mt-11 flex flex-wrap items-center gap-7">
            <BookCallButton className="border border-[#e2e5f2] bg-[#eceef6] text-[#11172b]" />
            <a
              href={`mailto:${EMAIL}`}
              className={`${buttonBase} border border-[#e2e5f2] text-[#11172b] shadow-[0_1px_2px_rgba(17,23,43,0.06)] hover:bg-white`}
            >
              Send an email
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2.5 text-[17px]">
            <span aria-hidden className="h-px w-6 bg-black/10" />
            30 mins coffee chat
          </p>
        </section>

      </div>

      {/* Credentials + partners, with a full-bleed image on the right edge */}
      <div className="relative">
        <div className={container}>
          <section className="grid gap-12 border-t border-[#edf0f6] py-10 text-lg leading-[35px] text-[#70778b] md:grid-cols-[576px_1fr] lg:pr-[24vw]">
            <div>
              <h2 className="font-semibold text-foreground">My credentials</h2>
              <ul className="mt-[2px] list-disc pl-6 marker:text-[#70778b]">
                {credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Selected partners</h2>
              <ul className="mt-[2px]">
                {partners.map((p) => (
                  <li key={p.name}>{p.name}</li>
                ))}
                <li>
                  <a href={`mailto:${EMAIL}`} className="transition hover:text-foreground">
                    You?
                  </a>
                </li>
              </ul>
            </div>
          </section>
        </div>
        <div className="absolute inset-y-0 right-0 hidden w-[22vw] lg:block">
          {/* Cycles through the work thumbnails that exist in /public */}
          <ImageCycle images={workImages} sizes="22vw" />
        </div>
      </div>

      {/* Dark section */}
      <div className="bg-ink text-white">
        <div className={container}>
          <section id="work" className="pb-56 pt-32">
            <h2 className="text-6xl tracking-[-0.03em] md:text-[96px]">
              Work{" "}
              <span className="text-lg tracking-normal text-white/60">
                ({projects.length})
              </span>
            </h2>
            <div className="mt-14 grid gap-7 md:grid-cols-2">
              {projects.map((p, i) => (
                <article
                  key={p.title}
                  className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-card transition ${
                    p.href ? "hover:border-white/25" : ""
                  }`}
                >
                  <div className="relative aspect-[8/5] overflow-hidden bg-gradient-to-br from-[#262a33] to-[#1b1e25]">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        priority={i < 2}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-sm uppercase tracking-[0.15em] text-white/40">
                        {p.status === "Coming Soon" ? "Coming soon" : "Cover"}
                      </span>
                    )}
                    <span className="absolute left-5 top-5 rounded-full bg-black/60 px-3.5 py-1.5 text-sm backdrop-blur">
                      {p.status}
                    </span>
                  </div>
                  <div className="px-8 pb-8 pt-9">
                    <p className="text-sm font-medium uppercase tracking-wide text-white/60">
                      {p.tags}
                    </p>
                    <h3 className="mt-3 text-[30px] leading-snug">
                      {p.href ? (
                        // Stretched link: the ::after overlay makes the whole card clickable
                        <Link
                          href={p.href}
                          className="after:absolute after:inset-0 after:content-['']"
                        >
                          {p.title}
                        </Link>
                      ) : (
                        p.title
                      )}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
