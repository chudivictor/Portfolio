import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import SiteShell from "@/components/SiteShell";
import ProjectGallery from "@/components/ProjectGallery";
import OhereCaseStudy from "@/components/case-studies/OhereCaseStudy";
import IgntdCaseStudy from "@/components/case-studies/IgntdCaseStudy";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

/** Case studies with their own long-form layout instead of the gallery template. */
const bespokeLayouts: Record<
  string,
  {
    Layout: (props: { previous: CaseStudy | null; next: CaseStudy | null }) => React.ReactNode;
    theme: "warm" | "white";
  }
> = {
  ohere: { Layout: OhereCaseStudy, theme: "warm" },
  igntd: { Layout: IgntdCaseStudy, theme: "white" },
};

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getCaseStudy(params.slug);
  if (!entry) return {};
  return { title: entry.project.title, description: entry.project.problem };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const entry = getCaseStudy(params.slug);
  if (!entry) notFound();
  const { project, previous, next } = entry;

  const bespoke = bespokeLayouts[project.slug];
  if (bespoke) {
    const { Layout, theme } = bespoke;
    return (
      <SiteShell theme={theme}>
        <div className="mx-auto max-w-full lg:max-w-378">
          <Header variant="light" />
        </div>
        <Layout previous={previous} next={next} />
      </SiteShell>
    );
  }

  return (
    <SiteShell theme="dark">
      <div className="mx-auto max-w-full lg:max-w-378">
        <Header variant="dark" />
      </div>

      <main className="px-6 lg:px-20 pt-7.5 lg:pt-40">
        <div className="max-w-336 mx-auto">
          <div className="w-full">
          <div className="w-full flex flex-col gap-10 lg:gap-7.5">
            <div className="flex flex-col gap-6 lg:gap-5">
              <div className="flex flex-col gap-4 lg:gap-8">
                <div className="flex items-center gap-3 animate-[fadeInUp_0.6s_ease-out]">
                  <Link
                    href="/"
                    className={`nav-link ${font} text-sm lg:text-base text-base font-light leading-6 text-[#969ea5]`}
                  >
                    <span data-text="Home">Home</span>
                  </Link>
                  <div className="w-px h-3 bg-[#969ea5] opacity-40" />
                  <p
                    className={`${font} text-sm lg:text-base text-base font-light leading-6 text-[#f8f9fa] leading-5 lg:leading-normal`}
                  >
                    {project.subtitle}
                  </p>
                </div>
                <h1
                  className={`${font} text-[32px] lg:text-[64px] leading-10 lg:leading-18 text-[#f8f9fa] animate-[fadeInUp_0.6s_ease-out_0.1s_both]`}
                >
                  {project.title}
                </h1>
              </div>
              <div className="w-full h-px bg-[#1a1f2e] animate-[fadeInUp_0.6s_ease-out_0.2s_both]" />
            </div>

            <Meta project={project} />
          </div>
          </div>

          <div className="w-full h-px bg-border-dark mt-10 lg:hidden" />

          <div className="mt-10 lg:mt-24">
            <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-12">
              <Prose
                title="Problem"
                body={project.problem}
                className="animate-[fadeInUp_0.6s_ease-out_0.4s_both]"
              />
              <Prose
                title="Solution"
                body={project.solution}
                className="lg:pl-12 lg:border-l lg:border-[#1a1f2e] animate-[fadeInUp_0.6s_ease-out_0.5s_both]"
              />
            </div>
          </div>

          <ProjectGallery gallery={project.gallery} />

          <div className="w-full mt-10 lg:mt-30">
            <div className="flex flex-col gap-10 lg:gap-30">
              {project.impact?.quote && <Impact project={project} />}
              {project.media.length > 0 && <Media project={project} />}
            </div>
          </div>

          <div className="flex justify-center gap-6 items-center py-7.5 lg:justify-between lg:py-20">
            {previous ? (
              <Link
                href={`/project/${previous.slug}/`}
                className="bg-white/10 px-6 py-3 rounded-xl text-white text-sm lg:text-base hover:bg-white/20 transition-colors"
              >
                Previous
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="bg-white/5 px-6 py-3 rounded-xl text-white/40 text-sm lg:text-base cursor-not-allowed"
              >
                Previous
              </button>
            )}
            {next ? (
              <Link
                href={`/project/${next.slug}/`}
                className="bg-white/10 px-6 py-3 rounded-xl text-white text-sm lg:text-base hover:bg-white/20 transition-colors"
              >
                Next
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="bg-white/5 px-6 py-3 rounded-xl text-white/40 text-sm lg:text-base cursor-not-allowed"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

function Meta({ project }: { project: CaseStudy }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-16 animate-[fadeInUp_0.6s_ease-out_0.3s_both]">
      <div className="flex flex-col gap-6 lg:flex-row lg:flex-wrap lg:gap-16">
        <MetaColumn label="Client">
          <div className="flex items-center gap-2">
            {project.clientLogo && (
              <div className="size-8 rounded-sm overflow-hidden bg-[#252831] flex items-center justify-center">
                <Image
                  src={project.clientLogo}
                  alt={`${project.client} logo`}
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
            )}
            <p className={`${font} text-base font-normal leading-6 text-[#f8f9fa] leading-6`}>
              {project.client}
            </p>
          </div>
        </MetaColumn>

        <MetaColumn label="Funding">
          <p className={`${font} text-base font-normal leading-6 text-[#f8f9fa] leading-6`}>
            {project.funding}
          </p>
        </MetaColumn>

        <MetaColumn label="Industry">
          <CommaList items={project.industry} />
        </MetaColumn>

        <MetaColumn label="What I did" className="lg:w-auto w-full">
          <CommaList items={project.whatIDid} />
        </MetaColumn>
      </div>

      {project.elsewhere.length > 0 && (
        <MetaColumn label="Elsewhere">
          <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 items-center">
            {project.elsewhere.map((link) => (
              <div key={link.link} className="flex items-center gap-2">
                <p className={`${font} text-base font-normal leading-6 text-[#f8f9fa] leading-6`}>
                  <a href={link.link} target="_blank" rel="noopener noreferrer" className="nav-link">
                    <span data-text={link.title}>{link.title}</span>
                  </a>
                </p>
              </div>
            ))}
          </div>
        </MetaColumn>
      )}
    </div>
  );
}

function MetaColumn({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex gap-3 items-center lg:flex-col lg:items-start lg:gap-2 ${className}`}>
      <p className={`${font} text-sm font-light leading-5 text-[#969ea5] leading-5 ${label === "What I did" ? "shrink-0" : ""}`}>{label}</p>
      {children}
    </div>
  );
}

/** Stacks on desktop, wraps inline with commas on mobile. */
function CommaList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1 lg:flex-col lg:gap-0">
      {items.map((item, i) => (
        <p key={item} className={`${font} text-base font-normal leading-6 text-[#f8f9fa] leading-6`}>
          {item}
          {i < items.length - 1 ? "," : ""}
        </p>
      ))}
    </div>
  );
}

function Prose({ title, body, className }: { title: string; body: string; className: string }) {
  return (
    <div className={`flex flex-col gap-2 lg:gap-4 ${className}`}>
      <h2
        className={`${font} text-sm lg:text-base text-[18px] font-light leading-5 text-[#969ea5] leading-5 lg:leading-6`}
      >
        {title}
      </h2>
      <p className={`${font} text-base font-normal leading-6 text-[#f8f9fa] leading-6`}>{body}</p>
    </div>
  );
}

function Impact({ project }: { project: CaseStudy }) {
  const { quote, author, role, avatar } = project.impact;
  return (
    <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-30">
      <h2 className={`${font} text-base lg:text-base text-[18px] font-light leading-5 text-text-pale leading-6`}>Impact</h2>
      <div className="flex flex-col gap-4 lg:gap-6">
        <blockquote
          className={`${font} text-xl lg:text-[32px] leading-6 lg:leading-[40px] text-[#f8f9fa]`}
        >
          &quot;{quote}&quot;
        </blockquote>
        <div className="flex items-center gap-3">
          {avatar && (
            <div className="size-10 lg:size-12 rounded overflow-hidden bg-[#252831] relative">
              <Image src={avatar} alt={author} fill className="object-cover" />
            </div>
          )}
          <div className="flex flex-col gap-1">
            <p className={`${font} text-sm lg:text-base text-white leading-5 lg:leading-6`}>
              {author}
            </p>
            <p className={`${font} text-xs lg:text-sm text-text-pale leading-4 lg:leading-5`}>
              {role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Media({ project }: { project: CaseStudy }) {
  return (
    <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-30">
      <h2 className={`${font} text-base lg:text-base text-[18px] font-light leading-5 text-[#969ea5] leading-6`}>Media</h2>
      <div className="flex flex-col gap-3 lg:gap-6">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-15">
          {project.media.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`nav-link ${font} text-base font-normal leading-6 text-[#f8f9fa]`}
            >
              <span data-text={item.title}>{item.title}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
