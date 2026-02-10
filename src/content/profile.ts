// ============================================================
// PROFILE DATA — Edit this file to customize all site content.
// No other file needs to be touched for content changes.
// ============================================================

export const profile = {
  name: "Joseph Badalov",
  locationLine: "New York · student builder",
  roles: ["Student & Entrepreneur", "CEO, Vymara (luxury travel concierge)"],

  // Hero
  heroHeadline: "I build systems that feel effortless.",
  heroSubline: "Student. Founder. Quietly shipping.",
  statusTicker: [
    "Building calm systems for luxury travel.",
    "Designing products with quiet-luxury taste.",
    "Turning ideas into shippable workflows.",
  ],
  passportChips: [
    "TRAVEL SYSTEMS",
    "QUIET LUXURY",
    "AI WORKFLOWS",
    "OPS & LEGAL",
    "PRODUCT DESIGN",
    "STUDENT BUILDER",
    "FULL-STACK CURIOUS",
  ],

  // About
  about: {
    truths: [
      "I like complexity behind the scenes — and calm on the surface.",
      "I build systems: brands, products, workflows, and ops.",
      "I'm a student, but I ship like it's a job.",
    ],
    paragraph:
      "I'm building Vymara — a luxury travel concierge that feels effortless to the client and systematic behind the scenes. I care about design that's quiet, operations that don't break, and tools that make execution faster.",
    signatureLine: "If it doesn't feel smooth, I'm not done.",
    valuesChips: [
      "Taste",
      "Speed with standards",
      "Systems thinking",
      "Calm execution",
      "Ownership",
    ],
  },

  // Work projects
  workProjects: [
    {
      title: "Vymara",
      tag: "Travel / Product",
      outcome: "Turning chaotic trips into calm itineraries.",
      role: "Founder / Operator",
      tools: ["concierge workflows", "brand system", "vendor ops"],
      story:
        "A luxury travel concierge concept built around high-touch planning and clean systems. The goal: premium experiences that feel effortless for the client.",
    },
    {
      title: "Odysseus",
      tag: "AI / Systems",
      outcome: "AI planning + human concierge escalation.",
      role: "Product architect",
      tools: ["LLM workflows", "routing logic", "UX flows"],
      story:
        "An internal concierge brain: automate the boring parts, escalate the nuanced parts to humans — without breaking the experience.",
    },
    {
      title: "Smart Living Solutions",
      tag: "Ops / Tech",
      outcome: "Modern building infrastructure, done clean.",
      role: "Planning & research support",
      tools: ["low-voltage systems", "security", "networking", "access control"],
      story:
        "Supporting a real-world systems business: practical infrastructure, clear scopes, and reliability-first thinking.",
    },
    {
      title: "YouthLink",
      tag: "Education / UX",
      outcome: "Peer mentorship, designed like a conversation.",
      role: "Product lead",
      tools: ["Chat-style UX", "auth", "mentor approval flows"],
      story:
        "A mentor messaging platform concept that keeps communication safe, simple, and supportive — with a conversation-first interface.",
    },
    {
      title: "Pool Check-In System",
      tag: "Software / Reliability",
      outcome: "Small system, big reliability upgrade.",
      role: "Maintainer",
      tools: ["PyQt6", "logging", "edge cases"],
      story:
        "Incremental improvements that matter: better logging, clearer states, fewer surprises at runtime.",
    },
  ],

  // Labs
  labs: [
    "Design tokens + brand systems that scale across web + mobile.",
    "AI-assisted ops: prompts that behave like SOPs.",
    "Travel content engine ideas: short-form hotel/destination formats.",
    "App + site architecture experiments (Next.js + Flutter ecosystem).",
    "Structured study systems for SAT / Regents.",
    "Finance tooling curiosity: modeling + systems.",
  ],

  // Build log
  buildLog: [
    "Reworked personal brand into an editorial one-pager.",
    "Evolving Vymara from concierge service → product ecosystem.",
    "Experimenting with an AI concierge escalation model (Odysseus).",
    "Building consistent design language (quiet luxury).",
    "Prototyping chat-style UX patterns (YouthLink).",
    "Iterating systems that reduce operational friction.",
  ],

  // Now dashboard
  now: {
    lastUpdated: "February 2026",
    focus: "Building Vymara's brand + systems",
    building: "Personal site + travel content formats",
    learning: "Product, marketing, and execution systems",
    reading: "[PUT A BOOK / ARTICLE]",
    openTo: "[COLLABS / INTERNSHIPS / PARTNERSHIPS]",
  },

  // Links
  links: {
    email: "[PUT YOUR EMAIL]",
    linkedin: "[PUT YOUR LINK]",
    socialOptional: "", // Leave empty to hide
  },

  // Sections for nav
  sections: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "labs", label: "Labs" },
    { id: "now", label: "Now" },
    { id: "contact", label: "Contact" },
  ] as const,

  // Easter egg
  easterEgg: {
    title: "You found it.",
    message:
      "This site was built in one sitting with Next.js, Tailwind, and Framer Motion. No templates. No stock photos. Just systems thinking applied to a personal page.",
  },
} as const;

export type WorkProject = (typeof profile.workProjects)[number];
export type Section = (typeof profile.sections)[number];
