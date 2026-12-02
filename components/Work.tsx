import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

export default function Work() {
  // Cards run two-up; a trailing odd card keeps the left column's width.
  const rows: Project[][] = [];
  for (let i = 0; i < projects.length; i += 2) rows.push(projects.slice(i, i + 2));

  return (
    <section id="work" className="bg-[#0c101a] px-6 py-10 lg:p-20 w-full">
      <div className="max-w-[1512px] mx-auto">
        <div className="flex items-baseline gap-0.5 justify-start mb-8 lg:mb-12 animate-[fadeInUp_0.6s_ease-out_0.6s_both]">
          <h2 className={`${font} text-[28px] lg:text-5xl leading-normal lg:leading-14 text-[#f8f9fa]`}>
            Work
          </h2>
          <span className={`${font} text-sm font-light leading-5 text-[#bfc2cd]`}>
            ({projects.length})
          </span>
        </div>

        <div className="flex flex-col gap-8 lg:gap-12 animate-[fadeInUp_0.6s_ease-out_0.7s_both]">
          {rows.map((row, i) =>
            row.length === 2 ? (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {row.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
              </div>
            ) : (
              <div key={i} className="w-full lg:max-w-[660px]">
                <ProjectCard project={row[0]} />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const comingSoon = project.status === "coming-soon";
  const body = (
    <>
      <div className="relative aspect-382/323 lg:aspect-660/559 bg-[#252831] rounded-lg overflow-hidden">
        <Image
          src={project.image}
          alt={comingSoon ? "Coming soon" : project.title}
          fill
          sizes="(min-width: 1024px) 660px, 100vw"
          className={`object-cover ${comingSoon ? "lg:grayscale lg:group-hover:grayscale-0" : ""}`}
        />
        {comingSoon && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
            <div
              style={{
                backgroundColor: "#000000",
                color: "#ffffff",
                padding: "12px 20px",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Coming Soon
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-start gap-4">
          <p className={`${font} text-sm font-light leading-5 text-text-pale`}>{project.tags}</p>
          {comingSoon && project.elsewhere.length > 0 && (
            <div className="flex gap-3">
              {project.elsewhere.map((link) => (
                <a
                  key={link.link}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`elsewhere-link ${font} text-sm font-light leading-5 text-text-pale`}
                >
                  <span data-text={link.title}>{link.title}</span>
                </a>
              ))}
            </div>
          )}
        </div>
        <h3
          className={`project-title-hover ${font} text-xl lg:text-[32px] leading-6.5 lg:leading-10 text-white`}
        >
          {project.title}
        </h3>
      </div>
    </>
  );

  if (comingSoon || !project.href) {
    return <article className="flex flex-col gap-6 group">{body}</article>;
  }

  return (
    <Link href={project.href} className="flex flex-col gap-6 group">
      {body}
    </Link>
  );
}
