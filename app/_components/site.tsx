// Shared site config, header and footer — used by the landing page and case studies.
import Link from "next/link";
import LiveClock from "./LiveClock";
import ScrollToTop from "./ScrollToTop";
import Testimonials, { type Testimonial } from "./Testimonials";

export const EMAIL = "chudivictor9@gmail.com";
export const CALL_URL = "#"; // TODO: your booking link (Google Meet / Cal.com)

export const container = "mx-auto w-full max-w-[1920px] px-6 md:px-12 lg:px-20";

// Shown on the landing page and the About page
export const credentials = [
  "End-to-end designer: 0-1 MVP growth phases",
  "4+ years in product, startup design",
  "Shipped multiple successful products",
  "Proven frameworks that drive measurable results",
  "Trusted by founders across UK, US & Europe",
  "AI tinkerer",
];

// Add more testimonials here — rotation and dots appear automatically with 2+
const testimonials: Testimonial[] = [
  {
    quote:
      "It’s one thing to hire a random freelancer to work on your project it’s another thing to find someone to buy into the vision of what you’re building and own it as theirs. That’s how Chudi approached this work. Beyond the fact that Chudi delivered a masterpiece design, I’m more fascinated by the approach he used to achieve it. We did a few calls where he essentially got into my mind and captured the essence of my thought process. That to me is the best part of working with him. Highly Recommend",
    name: "Ugo Chukwu",
    role: "Co-Founder, Ohere",
    avatar: "/testimonials/ugo-chukwu.png",
  },
  {
    quote:
      "I’ve worked with Chudi across multiple companies and complex products, and he’s an outstanding product designer. At Primera Africa Group, he designed experiences for Koins Website Revamp, Koins Digital Mobile, and an internal operations dashboard. We also collaborated at Zerone Space on FacilityPro, SeamlessPOS, and a ride-hailing app. More recently at Consode Digital, he helped deliver a BNPL healthcare platform covering dashboards and customer credit flows. He is reliable and product-focused.",
    name: "Ahmed Olanrewaju",
    role: "Fullstack Developer / CTO, Zerone Space",
    avatar: "/testimonials/ahmed-olanrewaju.png",
  },
  {
    quote:
      "CHUDI is a brilliant and very efficient designer. We’ve collaborated across several projects and I must confess that I like his ability to understand fast, his design system usage and more. I recommend CHUDI for any design role that requires fast pace and self management. Solid designer",
    name: "Okei Joseph",
    role: "Snr Product Designer, FCMB",
    avatar: "/testimonials/okei-joseph.png",
  },
];

// TODO: add your X profile URL
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chidiadi/" },
  { label: "Dribbble", href: "https://dribbble.com/chudi_victor" },
  { label: "X", href: "#" },
  { label: "GitHub", href: "https://github.com/chudivictor" },
];

export function MeetIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <rect x="2" y="6" width="13" height="12" rx="2" fill="#1a73e8" />
      <rect x="2" y="6" width="5" height="6" fill="#ea4335" />
      <rect x="2" y="12" width="5" height="6" fill="#34a853" />
      <path d="M15 10l5-3v10l-5-3z" fill="#fbbc04" />
    </svg>
  );
}

// One size for every button on the site (205×55 reference)
export const buttonBase =
  "inline-flex h-[55px] items-center justify-center gap-3 rounded-[14px] px-5 text-lg whitespace-nowrap transition-all duration-300 ease-out";

// Book intro call: fills with indigo + white text on hover
export function BookCallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={CALL_URL}
      className={`${buttonBase} hover:-translate-y-0.5 hover:border-transparent hover:bg-[#5264ac] hover:text-white hover:shadow-lg hover:shadow-[#5264ac]/30 ${className}`}
    >
      <MeetIcon size={22} /> Book intro call
    </a>
  );
}

// Header text sizes/colours follow the reference nav: 16px values, 14px light labels.
const navTone = {
  light: { name: "text-[#292d3a]", title: "text-[#5264ac]", label: "text-[#969bac]", value: "text-[#535a6f]" },
  dark: { name: "text-white", title: "text-[#9aa6e0]", label: "text-white/45", value: "text-white/75" },
};

// Rolling nav link: text slides up to a copy of itself and an underline grows on hover
function NavLink({ href, children, external }: { href: string; children: string; external?: boolean }) {
  const inner = <span data-text={children}>{children}</span>;
  return external || href.startsWith("http") || href === "#" ? (
    <a href={href} className="nav-link" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link href={href} className="nav-link">
      {inner}
    </Link>
  );
}

// Avatar + name. `dark` = light text (dark backgrounds or over a photo).
export function SiteBrand({ dark = false }: { dark?: boolean }) {
  const t = navTone[dark ? "dark" : "light"];
  return (
    <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80 lg:gap-6">
      {/* Swap for your avatar: <Image src="/avatar.png" ... /> */}
      <div
        className={`flex size-12 items-center justify-center overflow-hidden rounded-full border text-xl ${
          dark ? "border-white/40 bg-white/10" : "border-black bg-white"
        }`}
      >
        <span aria-hidden>🧑🏾‍🎨</span>
      </div>
      <div className="flex flex-col gap-1">
        <p className={`text-base leading-6 ${t.name}`}>Victor Chidiadi</p>
        <p className={`text-sm font-light leading-5 ${t.title}`}>Product Designer</p>
      </div>
    </Link>
  );
}

// Navigation / Status / Next step columns
export function SiteNav({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const t = navTone[dark ? "dark" : "light"];
  const label = `text-sm font-light leading-5 ${t.label}`;
  const value = `text-base leading-6 ${t.value}`;
  return (
    <div className={`flex flex-wrap items-center gap-x-16 gap-y-6 ${className}`}>
      <div className="flex flex-col gap-1">
        <p className={label}>Navigation</p>
        <p className={`flex gap-1 ${value}`}>
          <NavLink href="/#work">Work,</NavLink>
          <NavLink href="/services">Services,</NavLink>
          <NavLink href="/about">About</NavLink>
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <p className={label}>Status</p>
        <div className="flex items-center gap-2">
          <span className="relative flex size-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex size-3 rounded-full bg-green-500" />
          </span>
          <p className={value}>Available</p>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <p className={label}>Next step?</p>
        <p className={value}>
          <NavLink href={CALL_URL} external>Book an intro call</NavLink>
        </p>
      </div>
    </div>
  );
}

export function SiteHeader({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  return (
    <header className="flex flex-col gap-8 pt-9 md:flex-row md:items-center md:justify-between lg:pt-10">
      <SiteBrand dark={dark} />
      <SiteNav dark={dark} />
    </header>
  );
}

const footerThemes = {
  light: {
    wrapper: "bg-[#f7f8fa]",
    border: "border-black/10",
    clock: "text-foreground/75",
    cta: "border border-black/10 bg-[#eceef4]",
    links: "text-foreground/70",
    linkHover: "hover:text-foreground",
    copyright: "text-foreground/70",
  },
  dark: {
    wrapper: "border-t border-white/10 bg-ink text-white",
    border: "border-white/10",
    clock: "text-white/70",
    cta: "border border-transparent bg-white text-ink",
    links: "text-white/60",
    linkHover: "hover:text-white",
    copyright: "text-white/60",
  },
};

export function SiteFooter({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const t = footerThemes[variant];
  return (
    <div className={t.wrapper}>
      <div className={container}>
        <section className={`border-b pb-16 pt-16 ${t.border}`}>
          <Testimonials items={testimonials} variant={variant} />
        </section>

        <footer>
          <div className={`grid items-center gap-10 border-b py-16 md:grid-cols-3 ${t.border}`}>
            <div>
              <p className="flex items-center gap-2">
                Now <span aria-hidden>💻</span>
              </p>
              <p className={`mt-2 flex items-center gap-2.5 text-lg ${t.clock}`}>
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                <LiveClock />
              </p>
            </div>
            <div className="md:justify-self-center">
              <BookCallButton className={t.cta} />
            </div>
            <div className="md:justify-self-end">
              <p>Elsewhere</p>
              <ul className={`mt-2 flex flex-wrap gap-8 text-lg ${t.links}`}>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`transition ${t.linkHover}`}
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={`relative py-16 text-center ${t.copyright}`}>
            <p>© 2026 All Rights Reserved.</p>
            <div className="absolute right-0 top-1/2 -translate-y-1/2">
              <ScrollToTop />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
