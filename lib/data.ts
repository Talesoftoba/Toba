export const site = {
  name: "Toba Ayoola",
  alternateName: "Samuel Ayoola",
  brand: "Toba",
  role: "Full-Stack Software Engineer",
  location: "Lagos, Nigeria",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tobacodes.vercel.app").replace(/\/$/, ""),
  email: "Tobaking4@gmail.com",
  whatsapp: "https://wa.me/2349039224121",
  github: "https://github.com/Talesoftoba",
  linkedin: "https://www.linkedin.com/in/toba-ayoola-7b70823ab",
  // TODO: replace with your real X (Twitter) profile URL, then also add it to `sameAs` below.
  x: "https://x.com/Talesoftoba",
  description:
    "Toba Ayoola is a Full-Stack Software Engineer in Lagos, Nigeria building scalable SaaS, e-commerce and fintech platforms with Next.js, TypeScript and Node.js.",
} as const;

/** Official profiles Google should connect to your name (used in structured data). */
export const sameAs: string[] = [site.github, site.linkedin, site.x];

/** Topics you want to be associated with (used in structured data). */
export const knowsAbout: string[] = [
  "Full-Stack Software Engineering",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Supabase",
  "Firebase",
  "Prisma",
  "Stripe",
  "Paystack",
  "REST APIs",
  "SaaS platforms",
  "E-commerce",
  "Mass Communication",
];

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
] as const;

export type ProjectColor = "sky" | "lime" | "coral";

export type Project = {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  href: string;
  /** Live site used for the automatic screenshot fallback. */
  live: string;
  /** Put your own screenshot here (public/images/projects/<slug>.png) and it is used first. */
  image: string;
  color: ProjectColor;
};

export const projects: Project[] = [
  {
    slug: "marketstore",
    name: "MarketStore",
    description:
      "A full-stack retail platform with Stripe checkout, real-time order tracking and a role-based admin panel.",
    tags: ["Next.js", "Stripe", "Supabase"],
    href: "https://nextjs-storeweb.vercel.app/",
    live: "https://nextjs-storeweb.vercel.app/",
    image: "/images/projects/marketstore.png",
    color: "sky",
  },
  {
    slug: "spendly",
    name: "Spendly",
    description:
      "A multi-tenant finance dashboard with budget tracking, analytics, multi-currency support and real-time alerts.",
    tags: ["Next.js", "Prisma", "Supabase"],
    href: "https://spendly-steel.vercel.app/",
    live: "https://spendly-steel.vercel.app/",
    image: "/images/projects/spendly.png",
    color: "lime",
  },
  {
    slug: "primx",
    name: "PrimX",
    description:
      "A B2B marine engineering marketplace with Paystack checkout, supplier management and AI-powered live chat.",
    tags: ["Node.js", "Firebase", "Paystack"],
    href: "https://primx-market.vercel.app/",
    live: "https://primx-market.vercel.app/",
    image: "/images/projects/primx.png",
    color: "coral",
  },
];

export const aboutHeadline = "From the Language of Communication\nto the Language of Code.";

export const aboutIntro =
  "I’m Toba — a Software Engineer building intelligent systems, solving complex problems, and turning ambitious ideas into meaningful technology.";

export const aboutStory: { lead?: boolean; text: string }[] = [
  { lead: true, text: "I didn’t start with code. I started with curiosity." },
  {
    text: "My journey into software engineering began with a background in Mass Communication, where I developed a deeper appreciation for human interaction, critical thinking, and the power of ideas. That foundation continues to shape how I approach engineering today — understanding people, asking the right questions, and recognising that meaningful solutions begin with understanding the problems they are meant to solve.",
  },
  {
    text: "What started as an interest in technology evolved into a commitment to engineering systems, solving complex challenges, and transforming ideas into products with real-world value.",
  },
  {
    text: "I’ve delivered scalable SaaS platforms, real-time systems, and e-commerce solutions across fintech, maritime, and retail, leading backend architecture and integrating complex services spanning payment infrastructure, AI, and real-time data systems.",
  },
  {
    text: "Beyond technical execution, I bring a strong sense of ownership, effective communication, active listening, and a problem-solving mindset to everything I do.",
  },
  {
    text: "I’m driven by the opportunity to challenge conventional thinking, push beyond established boundaries, and engineer solutions that expand what’s possible with technology.",
  },
];

export const experience = [
  {
    title: "Full-Stack Engineer — Backend Lead",
    kind: "Backend lead",
    text: "Led backend architecture of a B2B marine engineering marketplace from greenfield to production. Built Paystack payments with webhook reconciliation, an AI-powered live chat, Firestore real-time data models, and clear TypeScript and React API contracts with the frontend team.",
  },
  {
    title: "Full-Stack Engineer",
    kind: "Platform",
    text: "Working across the full stack on an all-in-one business platform spanning email, CRM, HR and accounting.",
  },
  {
    title: "Software Engineer — Server Management",
    kind: "Servers",
    text: "Combined software engineering with hands-on server management responsibilities, keeping applications running reliably in production.",
  },
  {
    title: "Senior Frontend & Full-Stack Engineer",
    kind: "Product",
    text: "Delivered multi-tenant SaaS and e-commerce products end to end: real-time budget alerts, Stripe checkout with webhook-driven orders, NextAuth and JWT authentication with RBAC, and CI/CD pipelines with environment-specific configs. Resolved production-critical issues across Prisma migrations, SSE deduplication and Supabase hydration.",
  },
  {
    title: "Continuous learning",
    kind: "Growth",
    text: "Deepening practical knowledge of database transactions, concurrency, distributed systems and infrastructure.",
  },
];
