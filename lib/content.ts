export const site = {
  name: "Emmanuel Odoemelam",
  role: "Product Designer",
  title: "Snr. Product Designer",
  url: "https://emmanuelodoemelam.com",
  description:
    "Design partner for fast-moving founders and entrepreneurs. Specializing in product design, UX/UI, and startup design.",
  email: "odoemelamuemmanuel@gmail.com",
  calendly: "https://calendly.com/manuelsnr-design/coffee-chat",
  timezone: "Africa/Lagos",
  timezoneLabel: "WAT",
  status: "available" as const,
};

export const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/emmanuel-odoemelam/" },
  { label: "Dribbble", href: "https://dribbble.com/emmanuel_odoemelam" },
  { label: "X", href: "https://x.com/manuelsnr" },
  { label: "GitHub", href: "https://github.com/ManuelSnr/" },
];

export const navigation = [
  { label: "Work,", href: "/#work" },
  { label: "Services,", href: "/services/" },
  { label: "About", href: "/about/", dataText: "About," },
];

export const hero = {
  heading:
    "Ideas are no one's monopoly. Design partner for fast-moving founders and entrepreneurs.",
  body:
    "I partner with Y Combinator founders and ambitious individuals to design and launch revenue-driven mobile apps, web applications, and modern websites that deliver measurable results.",
  poster: "/assets/hero/reel-thumbnail.jpg",
  video: "/assets/hero/reel.mp4",
};

export const credentials = [
  "$5M+ raised by clients I've supported",
  "End-to-end designer: 0→1 MVP and growth phases",
  "5+ years in product, brand, and startup design",
  "Shipped multiple successful products",
  "Proven frameworks that drive measurable results",
  "Trusted by founders across UK, US & Europe",
  "AI tinkerer",
];

export type Partner = { name: string; sector: string };

export const partners: Partner[] = [
  { name: "Penciled (YC W24)", sector: "Healthtech" },
  { name: "Layup (YC W21)", sector: "SaaS" },
  { name: "Theya (YC W23)", sector: "Crypto currency" },
  { name: "Chordio (YC S22)", sector: "AI" },
  { name: "Regirl", sector: "Beauty" },
  { name: "You?", sector: "/" },
];

export type Project = {
  title: string;
  tags: string;
  image: string;
  status: "live" | "coming-soon";
  href?: string;
  elsewhere: { title: string; link: string }[];
};

export const projects: Project[] = [
  {
    title: "A credit card app built around your score",
    tags: "Mobile App Design, Fintech, Motion",
    image: "/assets/work/ohere.webp",
    status: "live",
    href: "/project/ohere/",
    elsewhere: [],
  },
  {
    title: "A merchant console for 12,000+ retailers",
    tags: "Dashboard Design, Data Visualisation, Design System",
    image: "/assets/work/koins-dashboard.webp",
    status: "live",
    elsewhere: [],
  },
  {
    title: "Buy now, pay later for phones and gadgets",
    tags: "Product Design, Web Design, Design System",
    image: "/assets/work/koins-web.webp",
    status: "live",
    elsewhere: [],
  },
  {
    title: "Pay, track and find government services in one place",
    tags: "Product Design, Web Design, Civic Tech",
    image: "/assets/work/rivers-state.webp",
    status: "live",
    elsewhere: [],
  },
  {
    title: "Booking care: appointments, paramedics and pharmacies",
    tags: "Mobile App Design, Healthcare",
    image: "/assets/work/healthcare.webp",
    status: "live",
    elsewhere: [],
  },
  {
    title: "A daily practice app for recovery and growth",
    tags: "Mobile App Design, Wellness",
    image: "/assets/work/igntd.webp",
    status: "live",
    href: "/project/igntd/",
    elsewhere: [],
  },
];

export type Testimonial = {
  quote: string;
  authorName: string;
  authorTitle: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Emmanuel supported our user growth, client engagement, and customer satisfaction through thoughtful, intentional product design rooted in improving the usability of our platform.",
    authorName: "Shawn Shivdat",
    authorTitle: "CEO, Penciled (YC W23)",
    avatar: "/assets/testimonials/shawn-shivdat.jpg",
  },
  {
    quote:
      "Emmanuel has a rare ability to take complex, incomplete ideas and turn them into clear, intuitive, and user-friendly product experiences. His work consistently elevated our products, making them more commercially viable.",
    authorName: "Stian Brendlien",
    authorTitle: "Founder & CTO, PXL AS (Norway)",
    avatar: "/assets/testimonials/stian-brendlien.png",
  },
  {
    quote:
      "One of the strongest product designers I’ve worked with. Technically exceptional and strategically minded.",
    authorName: "Ryan Xue",
    authorTitle: "CEO, Layup (YC W21)",
    avatar: "/assets/testimonials/ryan-xue.png",
  },
  {
    quote:
      "Manuel did a great job on the designs for my SaaS platform. He was easy to work with and really thought through the process behind every screen to ensure ease of use.",
    authorName: "Ben Shevlane",
    authorTitle: "Founder, Inquater",
    avatar: "/assets/testimonials/ben-shevlane.jpeg",
  },
  {
    quote:
      "Worked together under Scabbr and Emmanuel has an exceptional ability to understand the needs of the project and propose a solution that goes beyond just impressive.",
    authorName: "Koushik Raj ",
    authorTitle: "Founder, Scabbr",
    avatar: "/assets/testimonials/koushik-raj.jpeg",
  },
];

/* ----------------------------- Services page ----------------------------- */

export const services = {
  banner: "/assets/services/banner.png",
  heading: "Design that actually moves the needle",
  body:
    "I don't just design screens; I partner with you to align strategy and execution, ensuring design delivers real business impact.",
  whatIDo: [
    "Product & App Design",
    "Website Design",
    "Onboarding Optimisation",
    "Motion Design",
    "Branding",
    "Design Leadership",
  ],
  process: [
    "30-minute coffee chat to understand your product",
    "Project ships in 1-3 weeks",
    "Thoroughly thought through outputs",
  ],
  partners: [
    { name: "Flowglad (YC W25)", sector: "Developer Tools" },
    { name: "Layup (YC W21)", sector: "SaaS" },
    { name: "Penciled (YC W24)", sector: "Healthtech" },
    { name: "Theya (YC W23)", sector: "Crypto currency" },
    { name: "Chordio (YC S22)", sector: "AI" },
    { name: "Gerald (YC W21)", sector: "Consumer" },
    { name: "LexText", sector: "Legal" },
    { name: "GeoFund", sector: "Emmission" },
    { name: "Regirl", sector: "Beauty" },
    { name: "GoodDoctor Africa", sector: "Healthcare" },
    { name: "MIMOSA", sector: "Women Health" },
    { name: "KoinScribe", sector: "Crypto" },
    { name: "You?", sector: "/" },
  ] as Partner[],
};

/* ------------------------------ About page ------------------------------- */

export const about = {
  portrait: "/assets/about/portrait.jpg",
  heading: "Speed isn't optional. Execution is survival.",
  mustHaves: [
    "Purpose: Every design decision starts with why",
    "Precision: Clarity over clutter",
    "Performance: Design is only valuable when it ships",
  ],
  talks: [
    {
      title: "Design strategies to retain your users and minimize churn",
      href: "https://docs.google.com/presentation/d/1h6PhU2dRO8HS8b_tDol2VcR4qvnP49GNCyZow4sIVkE/edit?usp=sharing",
    },
    {
      title: "What is Product Market Fit (PMF)?",
      href: "https://youtu.be/mxoA19TV46E?si=yVVtCI4vlksFJHk2",
    },
    {
      title: "Nuances of soft skills in tech",
      href: "https://pitch.com/v/women-in-it--uyo-9q2t26",
    },
    {
      title: "The Role of Design in Achieving Product–Market Fit.",
      href: "https://drive.google.com/file/d/1nI6ikr9NykVs-jwa40_BP0pDJoVemTQ4/view?usp=drive_link",
    },
  ],
  lens: [
    { caption: "Qatar National Museum", src: "/assets/about/qatar-national-museum.webp" },
    { caption: "Aesthetics", src: "/assets/about/aesthetics.webp" },
    { caption: "Stadium 974, Doha", src: "/assets/about/stadium-974-doha.webp" },
    { caption: "La Nourriture", src: "/assets/about/la-nourriture.webp" },
    { caption: "Pet Kiki & Simba", src: "/assets/about/pet-kiki-simba.webp" },
    { caption: "First experience: Baskin-Robbins", src: "/assets/about/baskin-robbins.webp" },
    { caption: "Banana Island, Doha", src: "/assets/about/banana-island-doha.webp" },
    { caption: "Aesthetics", src: "/assets/about/nostalgia.webp" },
  ],
  mentorship: "https://adplist.org/mentors/manuel-snr",
  community: "https://figma.com/@Manuel_Snr",
};

/* --------------------------- Project case studies ------------------------ */

import projectData from "./projects.json";

export type GalleryItem = {
  type: "image" | "video";
  src: string;
  caption: string;
  /** Still frame shown for video items in the thumbnail rail. */
  poster?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  client: string;
  clientLogo: string | null;
  funding: string;
  industry: string[];
  whatIDid: string[];
  elsewhere: { title: string; link: string }[];
  problem: string;
  solution: string;
  gallery: GalleryItem[];
  impact: { quote: string; author: string; role: string; avatar: string | null };
  media: { title: string; href: string }[];
};

export const caseStudies = projectData as CaseStudy[];

export function getCaseStudy(slug: string) {
  const index = caseStudies.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return {
    project: caseStudies[index],
    previous: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}
