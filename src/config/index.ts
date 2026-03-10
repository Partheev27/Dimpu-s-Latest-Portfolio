import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Challagali Gnana Visharad — Dimpu's Portfolio",
  author: "Challagali Gnana Visharad",
  description:
    "Pre-MBA Management Student at IIM Indore. Passionate about product management, data-driven decision making, and building user-centered solutions. KPMG-certified Lean Six Sigma Green Belt.",
  lang: "en",
  siteLogo: "/challagali-small.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "LinkedIn", href: "https://www.linkedin.com/in/gnana-visharad-3457ba285/" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Challagali Gnana Visharad — Dimpu's Portfolio",
    specialty: "Pre-MBA Student at IIM Indore | Product & Strategy",
    summary:
      "Management Student at the Indian Institute of Management, Indore (IPM). KPMG-certified Lean Six Sigma Green Belt with hands-on experience in product strategy, user journey design, data science, and consulting. Passionate about solving real-world problems at the intersection of technology and business.",
    email: "i23daramp@iimidr.ac.in",
  },
  experience: [
    {
      company: "Survey of India, Hyderabad",
      position: "Management Consulting Intern",
      startDate: "Apr 2025",
      endDate: "May 2025",
      summary: [
        "Delivered two high-impact strategic projects under the Additional Surveyor General at NIGST, supporting organizational reform at the national level.",
        "Designed the organizational structure, job descriptions, and governance model for India's first Geospatial Innovation Hub, and built a phased implementation roadmap to operationalize and scale it nationally.",
        "Developed a role-based competency framework for the Indian geospatial sector aligned with NSQF guidelines using gap analysis, and documented 20+ SOPs to standardize institutional operations aligned with CBC 3-pillar guidelines.",
      ],
    },
    {
      company: "AceIpm, Remote",
      position: "Counseling Executive Intern",
      startDate: "Jun 2024",
      endDate: "Jul 2024",
      summary: [
        "Designed a strategic preparation plan and mentored 50+ students through IPMAT Indore & Rohtak, JIPMAT, NPAT, and other competitive entrance exams.",
        "Delivered personalized support through mock interviews, tailored feedback sessions, and skill-building workshops — improving both academic performance and communication readiness for each student's unique journey.",
      ],
    },
  ],
  projects: [
    {
      name: "Kirana-Tech — Digital Retail Platform",
      summary:
        "Full consulting project designing a scalable digital retail platform for Tier-2/3 Indian towns. Built Customer Journey Maps, Service Blueprints, Process Maps, and a working website prototype for kirana store integration.",
      linkPreview: "https://drive.google.com/file/d/1MxWp6Vrq4q-oViY1e72MPROEti0878G5/view?usp=sharing",
      linkSource: "https://drive.google.com/file/d/1MxWp6Vrq4q-oViY1e72MPROEti0878G5/view?usp=sharing",
      image: "/spotifu.png",
    },
    {
      name: "Medical Report Summarization System",
      summary:
        "Fine-tuned Facebook's BART Transformer (139M+ parameters) on 5,000+ Medical Meadow records to generate abstractive medical summaries. Implemented custom tokenization, quality filters, and beam-search decoding — evaluated with ROUGE scores.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/shopify-clon.png",
    },
    {
      name: "Bollywood Database - ER Model & SQL Queries",
      summary:
        "Designed a full Entity-Relationship (ER) model for a Bollywood database as part of the Introduction to Databases course. Defined strong/weak entities, many-to-many cardinalities, relationships, and attributes across a 6-entity schema including Movies, Actors, Production Houses, Critics, Social Media Influencers, and Audience Reviews.",
      image: "/clone-ig.png",
    },
  ],
  about: {
    description: `
      Hi, I'm Challagali Gnana Visharad (a.k.a. Dimpu) — a Pre-MBA student in the Integrated Programme in Management at IIM Indore, graduating in 2026. I scored 98.88 percentile in CAT 2025 and am ranked in the top 5% in Language Skills at IIM Indore.

      I'm a KPMG-certified Lean Six Sigma Green Belt with a strong foundation in product management, user experience design, data science, and management consulting. My work spans building NLP pipelines with BART and LSTM models, designing Customer Journey Maps and Service Blueprints for real consulting clients, and leading cross-functional teams in high-stakes operational environments.

      At Survey of India, I helped design India's first Geospatial Innovation Hub. In my academic projects, I've built everything from ER database models and neural networks to full consulting roadmaps with working prototypes. I'm also a national finalist in case competitions, a competitive dancer, and a Lean Six Sigma practitioner — always looking to combine analytical rigour with creative problem-solving.
    `,
    image: "/challagali-big.jpg",
  },
};

// #5755ff