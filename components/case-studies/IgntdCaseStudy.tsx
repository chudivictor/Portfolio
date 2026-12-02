import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { CaseStudy } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

const asset = (name: string) => `/assets/new-work/work/sixth-project/${encodeURIComponent(name)}`;

const accent = "text-[#1b6493]";
const ink = "text-[#111215]";
const muted = "text-[#6e7076]";
const grey = "bg-[#f4f4f6]";

/**
 * Bespoke layout for the IGNTD redesign: centred hero, alternating white and
 * grey full-bleed bands, and screen sets that carry their own captions.
 */
export default function IgntdCaseStudy({
  previous,
  next,
}: {
  previous: CaseStudy | null;
  next: CaseStudy | null;
}) {
  return (
    <main className={font}>
      <Band className="pt-10 lg:pt-24 pb-16 lg:pb-24">
        <div className="flex items-center gap-3 mb-8 lg:mb-12 animate-[fadeInUp_0.6s_ease-out]">
          <Link href="/" className={`nav-link text-sm lg:text-base font-light leading-6 ${muted}`}>
            <span data-text="Home">Home</span>
          </Link>
          <div className="w-px h-3 bg-[#969ea5] opacity-40" />
          <p className={`text-sm lg:text-base leading-6 ${ink}`}>IGNTD</p>
        </div>

        <header className="text-center animate-[fadeInUp_0.6s_ease-out_0.1s_both]">
          <h1 className={`text-5xl lg:text-[88px] leading-tight tracking-tight ${ink}`}>IGNTD Redesign</h1>
          <p className={`mt-3 lg:mt-4 text-lg lg:text-[32px] ${muted}`}>
            Increasing user retention and engagement
          </p>
        </header>

        <Reveal variant="scale" delay={200}>
          <Image
            src={asset("ikikik 1.png")}
            alt="Redesigned IGNTD home screen"
            width={2204}
            height={2148}
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="block mx-auto w-full max-w-160 h-auto mt-4 lg:mt-6 mix-blend-multiply"
          />
        </Reveal>

        <Reveal>
          <dl className="mt-4 lg:mt-10 text-base lg:text-2xl">
            <Row label="Client">IGNTD</Row>
            <Row label="Team & Role">
              Okei Joseph: <span className="text-[#8d8f95]">UX Strategy &amp; Design, UI design, Interaction Design</span>
            </Row>
            <Row label="Timeline">5 months</Row>
            <Row label="Platform">
              <span className="inline-flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="text-[#8d8f95]">
                  <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M3 9h18" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                Progressive Web App (PWA)
              </span>
            </Row>
          </dl>
        </Reveal>
      </Band>

      <Band tone="grey" className="py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <Reveal variant="scale">
            <Image
              src={asset("image 494.png")}
              alt="IGNTD My Data screen with the Wheel of Life chart"
              width={1608}
              height={1959}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="block mx-auto w-full max-w-90 lg:max-w-110 h-auto"
            />
          </Reveal>
          <Reveal delay={120}>
            <Label>About IGNTD</Label>
            <h2 className={`mt-5 text-4xl lg:text-[64px] leading-[1.12] ${ink}`}>
              Find Lifelong Freedom From Addiction with IGNTD
            </h2>
            <p className={`mt-8 text-xl lg:text-[30px] leading-snug ${ink}`}>
              IGNTD offers a personalized and virtual recovery program that provides you with the
              exact steps to transform your life &amp; break free from Addition forever!
            </p>
            <p className={`mt-6 text-base lg:text-xl leading-snug ${muted}`}>
              The IGNTD’s SPARx platform is a progressive web application designed and developed with
              several features all tailored to access, track and learn how ro be free from all forms of
              struggles.
            </p>
          </Reveal>
        </div>
      </Band>

      <Band className="py-16 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto_1fr_1fr] lg:gap-14 items-start">
          <Reveal>
            <Label>The Problem</Label>
            <h2 className={`mt-4 text-2xl lg:text-[38px] leading-tight font-medium ${ink}`}>
              Users spend less time interacting with the PWA
            </h2>
          </Reveal>
          <div className="hidden lg:block w-px self-stretch bg-[#dcdde1]" />
          <Stat value="2mins" delay={100} />
          <Stat value="2x" delay={200} />
        </div>
        <Reveal>
          <p className={`mt-12 lg:mt-16 text-xl lg:text-[30px] leading-snug ${muted}`}>
            These problems transform into regressive engagement and retention
          </p>
        </Reveal>
      </Band>

      <Band tone="grey" className="py-16 lg:py-28">
        <Reveal>
          <Label>The Objective</Label>
          <h2 className={`mt-5 text-3xl lg:text-[64px] leading-[1.12] ${ink}`}>
            The aim of the redesign is to increase the time users spend of the IGNTD’s SPARx per login
            (engagement) and over-time (retention)
          </h2>
          <p className={`mt-6 lg:mt-8 text-lg lg:text-[30px] leading-snug ${muted}`}>
            We achieved this by <span className={ink}>handpicking every feature</span> on the PWA,{" "}
            <span className={ink}>restructuring the information architecture</span> and then{" "}
            <span className={ink}>redesigning</span>
          </p>
        </Reveal>
        <Reveal variant="scale" delay={100}>
          <Image
            src={asset("Frame 1618869491.png")}
            alt="IGNTD features sheet, contains 16 features"
            width={3600}
            height={3696}
            sizes="(min-width: 1200px) 1200px, 100vw"
            className="block w-full h-auto mt-10 lg:mt-16"
          />
        </Reveal>
      </Band>

      <Band className="py-16 lg:py-28">
        <Reveal className="text-center">
          <Label>Crafting a solution</Label>
          <h2 className={`mt-5 text-3xl lg:text-[48px] leading-tight max-w-200 mx-auto ${ink}`}>
            Identifying opportunities to meet our objective across IGNTD features
          </h2>
        </Reveal>
        <div className="mt-12 lg:mt-16 flex flex-col lg:flex-row gap-10 lg:gap-14 justify-center items-center lg:items-start">
          <Reveal delay={100} className="w-full max-w-100">
            <NavBar variant="old" />
            <Caption>Existing navigation bar</Caption>
          </Reveal>
          <Reveal delay={220} className="w-full max-w-115">
            <NavBar variant="new" />
            <Caption>New navigation bar</Caption>
          </Reveal>
        </div>
        <Reveal>
          <p className={`mt-14 lg:mt-20 text-center text-xl lg:text-[32px] leading-snug max-w-190 mx-auto ${ink}`}>
            Restructured the information architecture of the app recreating the 5 menu bottom
            navigation bar for simplicity of interaction.
          </p>
        </Reveal>
      </Band>

      <Band tone="grey" className="py-16 lg:py-24">
        <Screens
          src={asset("Frame 635600.png")}
          alt="IGNTD existing assessment screens above the redesigned daily assessment flow"
          width={4536}
          height={4068}
        />
      </Band>

      <Band className="py-16 lg:py-24">
        <h2 className="sr-only">
          Home page: reinventing the user journey to increase users engagement and retention from the
          Homepage
        </h2>
        <Screens
          src={asset("Frame 1000002713.png")}
          alt="Home page features: PWA installation, quotes, daily checklist, learning tab, group meeting, recommended videos and socials"
          width={4536}
          height={5652}
        />
      </Band>

      <Band tone="grey" className="py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <Reveal>
            <Label>My Data Page</Label>
            <h2 className={`mt-5 text-3xl lg:text-[44px] leading-[1.2] ${ink}`}>
              Centalization of data. Introducing streaks for daily assessments.
            </h2>
            <p className={`mt-6 text-lg lg:text-[30px] leading-snug ${muted}`}>
              Every data is positioned in the “My Data” page. We’ve also introduced the daily streak
              to promote engagement with the daily assessment. If you miss a day of your daily
              assessment, your streak will be stopped. However, users can restore their streak using
              in-app points.
            </p>
          </Reveal>
          <Reveal variant="scale" delay={120}>
            <Image
              src={asset("image 493.png")}
              alt="My Data activity scores and IGNTD life scores"
              width={1653}
              height={2100}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="block mx-auto w-full max-w-90 lg:max-w-110 h-auto"
            />
          </Reveal>
        </div>
      </Band>

      <Band className="py-16 lg:py-24">
        <Screens
          src={asset("Frame 1000002714.png")}
          alt="Programs: save your learning progress, continue from where you left, earn a badge"
          width={4536}
          height={2852}
        />
      </Band>

      <section className="bg-[#efeff1]">
        <Reveal variant="scale">
          <Image
            src={asset("Frame 1618869558.png")}
            alt="Leaderboard, profile and favourites screens"
            width={4536}
            height={3020}
            sizes="100vw"
            className="block w-full max-w-378 mx-auto h-auto"
          />
        </Reveal>
      </section>

      <Band tone="grey" className="py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <Reveal variant="scale">
            <Image
              src={asset("image 493 (1).png")}
              alt="Community and My Data scores screen"
              width={1653}
              height={2100}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="block mx-auto w-full max-w-90 lg:max-w-110 h-auto"
            />
          </Reveal>
          <Reveal delay={120}>
            <Label>Community</Label>
            <h2 className={`mt-5 text-3xl lg:text-[44px] leading-[1.2] ${ink}`}>
              Driving real-time engagement
            </h2>
            <p className={`mt-6 text-lg lg:text-[30px] leading-snug ${muted}`}>
              Join a community of interest, create and manage public posts, Chat with coaches 1-on-1
              and in real time.
            </p>
          </Reveal>
        </div>
      </Band>

      <Band className="py-16 lg:py-28">
        <Reveal>
          <Label>What’s next?</Label>
          <h2 className={`mt-5 text-3xl lg:text-[64px] leading-[1.12] ${ink}`}>
            Consolidating the objectives - Users’ engagement and Retention.
          </h2>
          <p className={`mt-6 text-lg lg:text-[30px] leading-snug ${muted}`}>
            We configured the system to track certain data which would help us measure the impact of
            this redesign.
          </p>
        </Reveal>
        <div className="mt-10 lg:mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {metrics.map((m, i) => (
            <Reveal key={m.title} delay={(i % 4) * 90}>
              <div className="h-full bg-[#f6f6f7] rounded-lg p-5 lg:p-4 lg:pt-7 lg:pb-8">
                <h3 className={`text-base lg:text-[17px] ${ink}`}>{m.title}</h3>
                <ul className={`mt-3 list-disc pl-6 text-sm lg:text-[16px] leading-snug ${ink}`}>
                  {m.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Band>

      <Band tone="grey" className="py-20 lg:py-36">
        <Reveal>
          <p className={`text-4xl lg:text-[64px] ${ink}`}>Thank you for watching</p>
        </Reveal>
        <nav className="flex justify-center gap-6 items-center mt-16 lg:mt-24 lg:justify-between">
          <Pager label="Previous" slug={previous?.slug} />
          <Pager label="Next" slug={next?.slug} />
        </nav>
      </Band>
    </main>
  );
}

const metrics = [
  {
    title: "Design Assessment",
    items: ["% of time spent on the daily assessment", "No. of new suggestion received"],
  },
  {
    title: "Points",
    items: [
      "% increase of points per person",
      "Route the points are gotten from (daily check-ins, dynamic assessment etc)",
    ],
  },
  {
    title: "Group Meetings",
    items: [
      "% Increase in Group Meetings",
      "Average % of booking time",
      "Reasons for meeting cancellation",
    ],
  },
  { title: "Community", items: ["Average time spent in the community"] },
  { title: "Workshop & Programs", items: ["Number of times people use the save progress button"] },
  { title: "Quotes", items: ["Average time spent on quotes (copying, reading, sharing)"] },
  { title: "Recommended Videos", items: ["Average time spent per session in a video"] },
  { title: "Profile", items: ["Most visited links (leaderboard, help & support etc)"] },
];

function Band({
  tone = "white",
  className = "",
  children,
}: {
  tone?: "white" | "grey";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`${tone === "grey" ? grey : "bg-[#ffffff]"} px-6 lg:px-20 ${className}`}>
      <div className="max-w-300 mx-auto">{children}</div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className={`text-sm lg:text-[22px] uppercase ${accent}`}>{children}</p>;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[110px_1fr] lg:grid-cols-2 gap-4 py-4 lg:py-5 border-b border-[#c9cacf]">
      <dt className={`uppercase ${accent}`}>{label}</dt>
      <dd className={ink}>{children}</dd>
    </div>
  );
}

function Stat({ value, delay }: { value: string; delay: number }) {
  return (
    <Reveal delay={delay}>
      <p className={`text-base lg:text-lg ${muted}`}>Average of</p>
      <p className={`mt-2 text-5xl lg:text-[60px] font-bold tracking-tight ${ink}`}>{value}</p>
      <p className={`mt-3 text-base lg:text-lg leading-snug max-w-60 ${muted}`}>
        Per login into the progressive web application
      </p>
    </Reveal>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return <p className={`mt-4 text-base lg:text-xl italic ${muted}`}>{children}</p>;
}

function Screens({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <Reveal variant="scale">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1200px) 1200px, 100vw"
        className="block w-full h-auto"
      />
    </Reveal>
  );
}

/* Before/after bottom navigation, drawn in code since the source has no export for them. */
const navIcons: Record<string, React.ReactNode> = {
  Home: <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor" />,
  "Wheel of life": (
    <g stroke="currentColor" strokeWidth="2" fill="none">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 18" />
    </g>
  ),
  "My Data": (
    <g stroke="currentColor" strokeWidth="2" fill="none">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.5" />
    </g>
  ),
  Favorites: (
    <path
      d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.5c0 5.7-8 10.6-8 10.6z"
      fill="currentColor"
    />
  ),
  "My Lessons": (
    <g fill="currentColor">
      <circle cx="12" cy="5" r="2.5" />
      <path d="M4 10h16v2h-5l1 9h-2l-2-6-2 6H8l1-9H4z" />
    </g>
  ),
  "My Lesson": <path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" fill="currentColor" />,
  Community: (
    <g fill="currentColor">
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="7" r="2.5" />
      <circle cx="12" cy="11" r="2.5" />
      <path d="M7 14c-3 0-4 2-4 4h4.5c0-1.6.6-3 1.8-3.9A5 5 0 0 0 7 14zM17 14c3 0 4 2 4 4h-4.5c0-1.6-.6-3-1.8-3.9.6-.1 1.4-.1 2.3-.1zM12 15c-3 0-4.5 2-4.5 5h9c0-3-1.5-5-4.5-5z" />
    </g>
  ),
  Profile: (
    <g fill="currentColor">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
    </g>
  ),
};

function NavBar({ variant }: { variant: "old" | "new" }) {
  const items =
    variant === "old"
      ? ["Home", "Wheel of life", "Favorites", "My Lessons", "Community"]
      : ["Home", "My Data", "My Lesson", "Community", "Profile"];

  return (
    <div
      className={`flex justify-between ${
        variant === "old" ? "bg-[#0d2542] px-2 py-3 font-semibold" : "bg-[#1b6493] px-3 py-5"
      }`}
    >
      {items.map((label, i) => {
        const dim = variant === "new" && i > 0;
        return (
          <div
            key={label}
            className={`flex flex-col items-center gap-1.5 flex-1 ${dim ? "text-white/45" : "text-white"}`}
          >
            <svg viewBox="0 0 24 24" className="size-5 lg:size-6" aria-hidden>
              {navIcons[label]}
            </svg>
            <span className="text-[10px] lg:text-xs whitespace-nowrap">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function Pager({ label, slug }: { label: string; slug?: string }) {
  if (!slug) {
    return (
      <span className="bg-black/5 px-6 py-3 rounded-xl text-[#111215]/40 text-sm lg:text-base cursor-not-allowed">
        {label}
      </span>
    );
  }
  return (
    <Link
      href={`/project/${slug}/`}
      className="bg-[#1b6493] px-6 py-3 rounded-xl text-white text-sm lg:text-base hover:bg-[#1b6493]/85 transition-colors"
    >
      {label}
    </Link>
  );
}
