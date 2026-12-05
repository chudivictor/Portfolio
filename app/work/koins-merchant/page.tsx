import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CaseStudyGallery, {
  type GalleryItem,
} from "../../_components/CaseStudyGallery";
import Reveal from "../../_components/Reveal";
import { SiteFooter, SiteHeader, container } from "../../_components/site";

/* ──────────────────────────────────────────────────────────────────────
   CONTENT — edit everything for this case study here.
   Media files go in:  public/work/koins-merchant/
   Anything marked TODO is placeholder text.
   ────────────────────────────────────────────────────────────────────── */
const DIR = "/work/koins-merchant";

const data = {
  breadcrumb: "Koins Merchant Platform",
  title: "Monitoring merchant health, growth and performance across the POS network",

  client: { name: "Koins", logo: `${DIR}/logo.png` },
  industry: ["Fintech", "Payments"], // TODO: confirm
  whatIDid: ["Dashboard Design", "Data Visualization", "B2B"], // TODO: confirm
  website: "#", // TODO: live product / company URL

  problem:
    "Koins needed to expand its merchant platform into transaction-backed lending without turning merchant operations, credit analysis, risk assessment, repayments and portfolio monitoring into disconnected workflows.",
  solution:
    "I designed a unified, role-based platform that connects the full lending journey—from merchant onboarding and transaction analysis to credit risk, loan portfolio and repayments—while keeping each team focused on the information and actions relevant to their role.",

  // Gallery: first item is the fast compilation video. Add/remove items freely.
  gallery: [
    {
      type: "video",
      src: `${DIR}/overview.mp4`,
      poster: `${DIR}/overview-poster.jpg`,
      alt: "Quick walkthrough of the merchant platform",
      caption: "Overview",
    },
    {
      type: "image",
      src: `${DIR}/01.webp`,
      alt: "Koins merchant overview dashboard: merchant totals, growth trend, status distribution, merchants by state and industry, and top performing merchants",
      caption: "Merchant Overview",
    },
    {
      type: "image",
      src: `${DIR}/02.webp`,
      alt: "Merchant profile showing business details, owner information, bank, POS and KYC sections, and transactions",
      caption: "Merchant Profile",
    },
    {
      type: "image",
      src: `${DIR}/03.webp`,
      alt: "Approval request review with change details, rejection details and a maker-checker approval timeline",
      caption: "Approval Review",
    },
    {
      type: "image",
      src: `${DIR}/04.webp`,
      alt: "Transaction overview with value trend, successful vs failed transactions, transaction types and recent transactions",
      caption: "Transaction Overview",
    },
    {
      type: "image",
      src: `${DIR}/05.webp`,
      alt: "Transaction details drawer with settlement details and processing lifecycle statuses",
      caption: "Transaction Details",
    },
    {
      type: "image",
      src: `${DIR}/06.webp`,
      alt: "Transaction history with monthly sales trend, volume by merchant category and transaction status",
      caption: "Transaction History",
    },
    {
      type: "image",
      src: `${DIR}/07.webp`,
      alt: "Merchant onboarding table listing merchants with source, date received and KYB status",
      caption: "Merchant Onboarding",
    },
    {
      type: "image",
      src: `${DIR}/08.webp`,
      alt: "Credit analysis dashboard with revenue trend, merchant eligibility and analysis queue",
      caption: "Credit Analysis",
    },
    {
      type: "image",
      src: `${DIR}/09.webp`,
      alt: "Merchant credit analysis with revenue trend, performance indicators and a risk score gauge",
      caption: "Merchant Credit Score",
    },
    {
      type: "image",
      src: `${DIR}/10.webp`,
      alt: "Loan portfolio with portfolio growth, repayments vs defaults and portfolio-at-risk trend",
      caption: "Loan Portfolio",
    },
    {
      type: "image",
      src: `${DIR}/11.webp`,
      alt: "Loan details with loan overview, merchant snapshot, repayment progress and risk indicators",
      caption: "Loan Details",
    },
    {
      type: "image",
      src: `${DIR}/12.webp`,
      alt: "Notification centre configuring events, channels, recipients and alert thresholds",
      caption: "Notification Centre",
    },
    {
      type: "image",
      src: `${DIR}/13.webp`,
      alt: "User management table with roles, departments, module access and status",
      caption: "User Management",
    },
  ] satisfies Omit<GalleryItem, "exists">[],

  // Outcome summary. Set to null to hide the Impact section.
  impact:
    "The design simplified a complex lending ecosystem into a clear, scalable workflow, reduced duplicated information across modules, improved visibility into lending decisions and portfolio health, and created a stronger foundation for Operations, Credit, Risk and Finance teams to work within one platform." as
      | string
      | null,

  // Press, videos or articles about the project. Empty array hides the section.
  media: [] as { title: string; description: string; href: string }[],

  prev: { href: "/work/ohere", label: "Ohere" } as { href: string; label: string } | null,
  next: null as { href: string; label: string } | null,
};
/* ────────────────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: `${data.breadcrumb} — Victor Chidiadi`,
  description: data.title,
};

// Check which media files have been added, so missing ones show a labelled placeholder
const publicFile = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));

export default function KoinsMerchantCaseStudy() {
  const gallery: GalleryItem[] = data.gallery
    .map((g) => ({ ...g, exists: publicFile(g.src) }))
    // Hide the video slot until overview.mp4 is added, so the dashboard leads
    .filter((g) => g.type !== "video" || g.exists);
  const hasLogo = publicFile(data.client.logo);

  const meta = [
    { label: "Industry", value: data.industry },
    { label: "What I did", value: data.whatIDid },
  ];

  return (
    <main className="flex-1">
      <div className="bg-ink text-white">
        <div className={container}>
          <SiteHeader variant="dark" />

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mt-28 text-lg">
            <ol className="flex flex-wrap items-center gap-3">
              <li>
                <Link href="/" className="text-white/55 transition hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/20">
                |
              </li>
              <li aria-current="page">{data.breadcrumb}</li>
            </ol>
          </nav>

          <h1 className="mt-10 text-4xl leading-[1.1] tracking-[-0.02em] md:text-6xl lg:text-[72px]">
            {data.title}
          </h1>

          {/* Project meta */}
          <dl className="mt-12 flex flex-wrap gap-x-20 gap-y-10 border-t border-white/10 pt-10 text-lg">
            <div>
              <dt className="text-white/55">Client</dt>
              <dd className="mt-3 flex items-center gap-3">
                {hasLogo && (
                  <Image
                    src={data.client.logo}
                    alt=""
                    width={100}
                    height={80}
                    className="h-6 w-auto"
                  />
                )}
                {data.client.name}
              </dd>
            </div>
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-white/55">{m.label}</dt>
                <dd className="mt-3">{m.value.join(", ")}</dd>
              </div>
            ))}
            <div className="md:ml-auto">
              <dt className="text-white/55">Elsewhere</dt>
              <dd className="mt-3">
                <a
                  href={data.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white/70"
                >
                  Visit website ↗
                </a>
              </dd>
            </div>
          </dl>

          {/* Problem / Solution */}
          <div className="mt-24 grid gap-12 md:grid-cols-2 md:gap-0">
            <Reveal className="md:border-r md:border-white/10 md:pr-14">
              <h2 className="text-lg text-white/55">Problem</h2>
              <p className="mt-6 text-lg leading-relaxed md:text-xl">{data.problem}</p>
            </Reveal>
            <Reveal className="md:pl-14">
              <h2 className="text-lg text-white/55">Solution</h2>
              <p className="mt-6 text-lg leading-relaxed md:text-xl">{data.solution}</p>
            </Reveal>
          </div>

          {/* Gallery */}
          <section aria-label="Project gallery" className="mt-24">
            <CaseStudyGallery items={gallery} />
          </section>

          {/* Impact */}
          {data.impact && (
            <section className="mt-32 grid gap-8 md:grid-cols-[1fr_2fr]">
              <h2 className="text-lg text-white/55">Impact</h2>
              <Reveal>
                <p className="text-2xl leading-snug md:text-[30px]">{data.impact}</p>
              </Reveal>
            </section>
          )}

          {/* Media */}
          {data.media.length > 0 && (
            <section className="mt-32 grid gap-8 md:grid-cols-[1fr_2fr]">
              <h2 className="text-lg text-white/55">Media</h2>
              <div className="grid gap-12 sm:grid-cols-2">
                {data.media.map((m) => (
                  <a
                    key={m.href}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <p className="text-lg group-hover:underline">{m.title}</p>
                    <p className="mt-4 leading-relaxed text-white/80">{m.description}</p>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Previous / Next */}
          <nav
            aria-label="More case studies"
            className="mt-32 flex items-center justify-between pb-16"
          >
            {data.prev ? (
              <Link
                href={data.prev.href}
                className="rounded-xl bg-white/5 px-7 py-4 text-lg transition hover:bg-white/10"
              >
                ← Previous
              </Link>
            ) : (
              <span className="rounded-xl bg-white/5 px-7 py-4 text-lg text-white/30">
                Previous
              </span>
            )}
            {data.next ? (
              <Link
                href={data.next.href}
                className="rounded-xl bg-white/10 px-7 py-4 text-lg transition hover:bg-white/15"
              >
                Next →
              </Link>
            ) : (
              <span className="rounded-xl bg-white/5 px-7 py-4 text-lg text-white/30">
                Next
              </span>
            )}
          </nav>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
