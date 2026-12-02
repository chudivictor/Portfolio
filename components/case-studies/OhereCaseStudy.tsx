import { Children, isValidElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { Jost } from "next/font/google";
import Reveal from "@/components/Reveal";
import type { CaseStudy } from "@/lib/content";

const jost = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

const asset = (name: string) => `/assets/new-work/work/first-project/${encodeURIComponent(name)}`;

const ink = "text-[#0b0d12]";
const body = "text-lg lg:text-2xl leading-7 lg:leading-[1.6] text-[#5b6170]";

/**
 * Bespoke long-form layout for the Ohere case study: numbered sections,
 * dark pull-quotes and full-bleed screen sets on a warm ground.
 */
export default function OhereCaseStudy({
  previous,
  next,
}: {
  previous: CaseStudy | null;
  next: CaseStudy | null;
}) {
  return (
    <main className={`${jost.className} px-6 lg:px-20 pt-10 lg:pt-30`}>
      <div className="max-w-270 mx-auto flex flex-col">
        <div className="flex items-center gap-3 mb-6 lg:mb-10 animate-[fadeInUp_0.6s_ease-out]">
          <Link href="/" className="nav-link text-sm lg:text-base font-light leading-6 text-[#8a8f9c]">
            <span data-text="Home">Home</span>
          </Link>
          <div className="w-px h-3 bg-[#8a8f9c] opacity-40" />
          <p className={`text-sm lg:text-base leading-6 ${ink}`}>Ohere</p>
        </div>

        <header className="flex flex-col gap-6 lg:gap-8 animate-[fadeInUp_0.6s_ease-out_0.1s_both]">
          <h1 className={`text-4xl lg:text-[64px] leading-tight lg:leading-[1.25] ${ink}`}>
            <span className="font-semibold">OHERE</span>-
            <br />
            Making Credit Easier to Understand, Use &amp; Build
          </h1>
          <p className={`${body} max-w-240`}>
            A mobile credit product designed to help users access flexible credit, manage repayment
            cycles, understand their credit health, and build stronger financial habits from one
            experience.
          </p>
        </header>

        <dl className="flex flex-col gap-6 mt-8 lg:mt-10 animate-[fadeInUp_0.6s_ease-out_0.2s_both]">
          <Meta label="Activities">
            Product Thinking, UX Research, Information Architecture, User Flows, Interaction Design,
            Visual Design, Design System, Prototyping, UX Writing
          </Meta>
          <Meta label="Role">Product Designer</Meta>
          <Meta label="Platform">iOS / Android</Meta>
        </dl>

        <Reveal variant="scale" delay={250} className="mt-12 lg:mt-20">
          <div className="relative w-full aspect-660/559 lg:aspect-1080/640 rounded-2xl overflow-hidden bg-[#0b0d12]">
            <Image
              src="/assets/work/ohere.webp"
              alt="Ohere app on a phone beside Ohere credit cards"
              fill
              priority
              sizes="(min-width: 1080px) 1080px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Section label="Overview" title="Credit shouldn’t require a finance degree to understand">
          <p className={body}>
            Credit products can become complicated very quickly.
            <br />
            A user isn’t simply borrowing money. They need to understand how much credit they have,
            how much they’ve used, when repayment is due, what happens if they miss that date, how
            their activity affects their credit score, and what options are available when they need
            more time.
            <br />
            Ohere brings those relationships into one consumer experience.
            <br />I worked on the product experience across onboarding, credit management,
            statements, repayment cycles, credit reporting, cards, extensions, account management and
            supporting financial workflows.
          </p>
          <div className="mt-8 lg:mt-10 grid grid-cols-2 w-full max-w-120 border border-[#ebe8df] rounded-xl bg-white/40">
            <Stat value="10k+" label="App downloads post-launch" />
            <Stat value="3.0 ★" label="App store rating" divided />
          </div>
        </Section>

        <Section label="01. The Problem" title="Credit information existed. Understanding it was the harder problem.">
          <p className={body}>
            The fundamental challenge wasn’t simply giving users access to credit.
            <br />
            It was helping them continuously answer:
            <br />
            <strong className={`font-semibold italic ${ink}`}>“What’s my credit status right now?”</strong>
          </p>
          <p className={`${body} mt-6 lg:mt-8`}>
            A single credit account contains several interconnected concepts:
            <br />
            <strong className={`font-medium ${ink}`}>
              Credit limit → available credit → spending → billing cycle → statement → repayment →
              grace period → credit score → future limit
            </strong>
          </p>
          <p className={`${body} mt-6 lg:mt-8`}>
            Present too much and the product becomes overwhelming.
            <br />
            Present too little and users don’t understand what they owe, when they need to pay, or why
            their credit status has changed.
          </p>
          <Quote>
            How might we make a <strong className="font-medium">complex credit lifecycle feel predictable and manageable</strong>{" "}
            without hiding information users need to make financial decisions?
          </Quote>
        </Section>

        <Section label="02. Designing the Product" title="Designing around questions, not features">
          <p className={body}>
            Instead of organising the experience around backend concepts, I structured the product
            around the questions users are likely to have.
          </p>
          <QuestionTable />
        </Section>

        <Section label="03. The Home Experience" title="Understanding your credit position at a glance">
          <p className={body}>
            The home screen is designed around the user’s most important questions. It gives a clear
            snapshot of <Em>available credit</Em> <Aside>(what can I spend)</Aside>,{" "}
            <Em>amount owed</Em> <Aside>(what do I need to repay)</Aside>, <Em>credit score</Em>{" "}
            <Aside>(how is my credit doing)</Aside>, and <Em>recent activity</Em>{" "}
            <Aside>(what’s been happening)</Aside> helping users understand their position and take
            action in seconds
          </p>
          <Screens
            src={asset("content.png")}
            alt="Ohere home screen annotated with credit summary, payment status, credit score and recent activity"
            width={2905}
            height={3088}
            className="max-w-210"
          />
        </Section>

        <Section label="04. Credit Health" title="Making a credit score easier to understand">
          <p className={body}>
            A credit score on its own tells users where they stand, but not what to do next. The
            challenge was to make the report useful without overwhelming users with the complexity
            behind the score.
            <br />I designed the experience around three questions:
          </p>
          <Point title="Where do I stand?">
            The current score takes visual priority, supported by its position within the wider score
            range and the latest score movement.
          </Point>
          <Point title="How is my score changing?">
            Rather than placing a detailed chart on the first screen, View score history takes users
            into a dedicated timeline where they can understand changes over time and the events that
            influenced them.
          </Point>
          <Point title="What can I do next?">
            The latest update provides contextual guidance based on the user’s credit factors, with a
            direct path to actions that can help improve their credit health.
          </Point>
          <Screens
            src={asset("rida.png")}
            alt="Ohere credit report screen with a 720 score gauge"
            width={1449}
            height={3088}
            className="max-w-50 lg:max-w-82"
          />
          <Quote>
            The goal wasn’t to turn the report into an analytics dashboard. It was to progressively
            reveal credit information, starting with the user’s current position, then helping them
            understand what changed and what they can do next.
          </Quote>
        </Section>

        <Section label="05. Onboarding" title="Reducing friction before the credit journey begins">
          <p className={body}>
            Applying for credit already requires users to provide personal and financial information
            later in the journey. I didn’t want account creation itself to become another source of
            unnecessary friction.
            <br />
            The onboarding experience was designed to get users started with as little effort as
            possible, while progressively collecting the information needed to create and secure their
            account.
          </p>
          <Point title="A faster way in">
            Continue with Google gives users a familiar, lower-effort way to create an account without
            manually entering their email details.
          </Point>
          <p className={`${body} mt-8 lg:mt-10`}>
            <strong className={`font-medium ${ink}`}>The hypothesis was simple:</strong> reducing the
            number of decisions and fields at the beginning of onboarding could reduce early drop-off
            and help more users progress into the credit application journey.
          </p>
          <Screens
            src={asset("img (1).png")}
            alt="Ohere onboarding: welcome, create account, create password and verify phone number"
            width={3619}
            height={1804}
          />
          <Quote>
            The goal was to make getting into Ohere feel lightweight, while progressively introducing
            the verification required for a financial product.
          </Quote>
        </Section>

        <Section label="06. Credit Decisioning" title="Designing beyond approved or declined">
          <p className={body}>
            Credit applications don’t always result in a simple yes or no. Different financial profiles
            can require different credit products, additional assessment, or different levels of risk
            protection.
            <br />I designed the decision experience to clearly communicate what Ohere has decided, why
            that decision matters, and what the user needs to do next.
            <br />
            Rather than using one generic result screen, the experience adapts to three key outcomes.
          </p>
          <Point title="01- Approved for unsecured credit">
            For eligible users, approval is communicated immediately alongside the information that
            matters most:
            <br />
            <strong className={`font-medium ${ink}`}>
              Credit score · Credit limit · Key terms · Financial profile · Important conditions
            </strong>
            <br />
            The user can understand not only that they’ve been approved, but what they’re getting and
            the terms attached to it before activating their credit.
          </Point>
          <Point title="02- Application under review">
            Not every application can be decided automatically. When additional assessment is
            required, the interface avoids presenting the application as a failure. Instead, it
            explains that the application is still being reviewed, provides context for why this can
            happen, and sets expectations around what happens next.
          </Point>
          <Point title="03- Approved for secured credit">
            Users who don’t qualify for unsecured credit aren’t simply presented with a rejection.
            Where eligible, Ohere provides a secured credit path, allowing the user to build their
            credit profile using a deposit-backed limit. The interface explains the alternative and
            immediately moves the user into choosing their deposit amount, making the decision
            actionable rather than terminal.
          </Point>
          <Screens
            src={asset("img (2).png")}
            alt="Ohere decision screens: approved unsecured, under review and approved secured"
            width={3188}
            height={2135}
            className="max-w-240"
          />
        </Section>

        <Section label="07. Card Management" title="Keeping everyday card control simple">
          <p className={body}>
            Managing a credit card involves several actions, but exposing all of them at once would
            make the primary card experience unnecessarily complex.
            <br />I designed the Cards experience around two levels:
            <br />
            <strong className={`font-medium ${ink}`}>
              a simple overview for everyday use, and a dedicated management layer when users need
              more control.
            </strong>
            <br />
            The main screen keeps the focus on the user’s card and available balance, while Manage
            card reveals the less frequent security and account controls.
          </p>
          <Point title="One card, clear status" tight>
            The card itself is the primary object on the screen, showing the card type and masked
            details without unnecessarily exposing sensitive information.
            <br />
            The current balance sits directly below, giving users immediate financial context before
            they decide what to do next.
          </Point>
          <Point title="Controls when they’re needed" tight>
            Rather than placing every card action on the main screen, Manage card opens a focused
            bottom sheet containing:
            <br />
            Freeze card · Change PIN · Card limits · Report lost/stolen · Card activity
            <br />
            This keeps everyday interactions lightweight while making important controls easy to find
            when needed.
          </Point>
          <Point title="Designing for different levels of urgency" tight>
            Not every card action carries the same consequence.
            <br />
            <Em>Freeze card:</Em> temporarily stops usage while allowing the user to reverse the action.
            <br />
            <Em>Change PIN &amp; Card limits:</Em> Support routine card management.
            <br />
            <Em>Card activity:</Em> Provides visibility into how the card has been used.
            <br />
            <Em>Report lost/stolen:</Em> Provides a clear route into the more serious process of
            blocking and replacing a compromised card.
          </Point>
          <Screens
            src={asset("img (3).png")}
            alt="Ohere cards screen and manage card bottom sheet"
            width={2095}
            height={2135}
            className="max-w-140"
          />
        </Section>

        <section className="mt-20 lg:mt-40">
          <Reveal>
            <h2 className={`text-3xl lg:text-6xl text-center font-medium ${ink}`}>Other Screens</h2>
          </Reveal>
          <Reveal variant="scale" delay={100}>
            <Screens
              src={asset("Frame 1618868842.png")}
              alt="Further Ohere screens: score insights, profile analysis, statements, extensions, support and verification"
              width={3619}
              height={5728}
            />
          </Reveal>
        </section>

        <Section label="Outcome" title="From complex credit workflows to a product used in the real world">
          <p className={body}>
            Ohere evolved into a live consumer credit experience available across iOS and Android,
            with <Em>1K+ downloads.</Em>
            <br />
            The final experience brings the credit journey into one connected system, helping users
            understand their available credit, manage repayments, monitor their credit health, control
            their cards, and navigate different credit outcomes without losing sight of what to do
            next.
            <br />
            Key outcomes:
          </p>
          <div className={`flex flex-col gap-8 lg:gap-10 mt-2 text-lg lg:text-2xl leading-7 lg:leading-[1.6] ${ink}`}>
            <p className="font-medium">
              1K+ downloads
              <br />A live product being used beyond the design environment.
            </p>
            <p>
              iOS + Android
              <br />
              <span className="font-medium">A consistent credit experience across both mobile platforms.</span>
            </p>
            <Point title="Clearer credit management" flush>
              Balances, repayment dates, credit scores and account states are structured around the
              information users need at each stage.
            </Point>
          </div>
        </Section>

        <Section label="Retrospective" title="What I Learned">
          <p className={body}>
            Working on Ohere reinforced that simplifying a financial product doesn’t mean removing
            complexity. It means deciding when that complexity needs to be visible, how it should be
            explained, and what the user needs to do next.
            <br />
            Credit is inherently state-driven. A user’s experience changes as they move from
            application to approval, spending, repayment, extensions and potentially overdue states.
            Designing Ohere meant thinking beyond individual screens and considering how the entire
            experience responds as a user’s financial position changes.
          </p>
          <blockquote
            className={`mt-10 lg:mt-16 lg:mx-6 border-l-[3px] border-[#0b0d12] pl-4 lg:pl-5 italic text-lg lg:text-2xl leading-7 lg:leading-[1.6] ${ink}`}
          >
            Ohere challenged me to think beyond screens and design around financial states,
            consequences and decisions. The result is an experience that makes a complex credit
            journey easier to understand and navigate, while still leaving room for the product to
            evolve.
          </blockquote>
        </Section>

        <nav className="flex justify-center gap-6 items-center py-10 lg:justify-between lg:py-20 mt-10 lg:mt-20">
          <Pager label="Previous" slug={previous?.slug} />
          <Pager label="Next" slug={next?.slug} />
        </nav>
      </div>
    </main>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 lg:gap-3">
      <dt className="text-base lg:text-xl text-[#8a8f9c]">{label}</dt>
      <dd className={`text-base lg:text-xl leading-6 lg:leading-8 ${ink}`}>{children}</dd>
    </div>
  );
}

function Stat({ value, label, divided }: { value: string; label: string; divided?: boolean }) {
  return (
    <div className={`flex flex-col gap-2 p-5 lg:p-7 ${divided ? "border-l border-[#ebe8df]" : ""}`}>
      <p className={`text-2xl lg:text-[32px] font-medium ${ink}`}>{value}</p>
      <p className="text-sm lg:text-base text-[#5b6170]">{label}</p>
    </div>
  );
}

function Section({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-20 lg:mt-40 flex flex-col">
      <Reveal>
        <p className="text-base lg:text-2xl text-[#8a8f9c]">{label}</p>
        <h2 className={`mt-3 lg:mt-5 mb-4 lg:mb-6 text-xl lg:text-[26px] leading-snug font-medium ${ink}`}>
          {title}
        </h2>
      </Reveal>
      {/* Each block enters on its own as it reaches the viewport; screens settle in from scale. */}
      {Children.map(children, (child) => (
        <Reveal
          variant={isValidElement(child) && child.type === Screens ? "scale" : "up"}
          delay={80}
        >
          {child}
        </Reveal>
      ))}
    </section>
  );
}

function Point({
  title,
  children,
  tight,
  flush,
}: {
  title: string;
  children: React.ReactNode;
  tight?: boolean;
  flush?: boolean;
}) {
  return (
    <div className={flush ? "" : tight ? "mt-2" : "mt-8 lg:mt-10"}>
      <h3 className={`text-lg lg:text-2xl leading-7 lg:leading-[1.6] font-medium ${ink}`}>{title}</h3>
      <p className={body}>{children}</p>
    </div>
  );
}

function Quote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="mt-10 lg:mt-16 bg-[#0b0f17] rounded-xl px-6 py-8 lg:px-10 lg:py-12 flex gap-4 lg:gap-5">
      <span aria-hidden className="text-white text-5xl lg:text-7xl leading-none font-semibold italic -mt-1">
        “
      </span>
      <p className="text-white text-lg lg:text-2xl leading-7 lg:leading-[1.6] lg:pt-3">{children}</p>
    </blockquote>
  );
}

const questions = [
  ["How much can I spend?", "Home / Credit Summary"],
  ["What do I owe?", "Statement"],
  ["When do I need to pay?", "Current Cycle"],
  ["What happened last cycle?", "Past Cycles"],
  ["Why did my score change?", "Credit Report"],
  ["How can I improve it?", "Score Insights"],
  ["Can I get more time?", "Credit Extension"],
  ["Can I spend with my card?", "Card Management"],
];

function QuestionTable() {
  return (
    <table className={`reveal-rows mt-8 lg:mt-10 w-full text-left text-base lg:text-xl ${ink}`}>
      <thead className="bg-[#0b0f17] text-white">
        <tr>
          <th className="font-medium py-4 lg:py-5 pl-4 lg:pl-10 rounded-l-xl w-1/2">User question</th>
          <th className="font-medium py-4 lg:py-5 pl-4 rounded-r-xl">Product response</th>
        </tr>
      </thead>
      <tbody>
        {questions.map(([q, a], i) => (
          <tr
            key={q}
            className={i < questions.length - 1 ? "border-b border-[#ebe8df]" : ""}
            style={{ "--row": i } as React.CSSProperties}
          >
            <td className="py-4 lg:py-5 pl-4 lg:pl-10 pr-4">{q}</td>
            <td className="py-4 lg:py-5 pl-4">{a}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Screens({
  src,
  alt,
  width,
  height,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(min-width: 1080px) 1080px, 100vw"
      className={`block mt-10 lg:mt-16 mx-auto w-full h-auto ${className}`}
    />
  );
}

const Em = ({ children }: { children: React.ReactNode }) => (
  <strong className={`font-medium ${ink}`}>{children}</strong>
);

const Aside = ({ children }: { children: React.ReactNode }) => (
  <em className="font-light text-[#b5b9c3]">{children}</em>
);

function Pager({ label, slug }: { label: string; slug?: string }) {
  if (!slug) {
    return (
      <span className="bg-black/5 px-6 py-3 rounded-xl text-[#0b0d12]/40 text-sm lg:text-base cursor-not-allowed">
        {label}
      </span>
    );
  }
  return (
    <Link
      href={`/project/${slug}/`}
      className="bg-[#0b0f17] px-6 py-3 rounded-xl text-white text-sm lg:text-base hover:bg-[#0b0f17]/85 transition-colors"
    >
      {label}
    </Link>
  );
}
