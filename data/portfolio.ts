export type ProjectCategory = "Full-Stack" | "AI";

export interface IsometricNode {
  id: string;
  label: string;
  sublabel: string;
  status: string;
  stackSummary: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  categories: ProjectCategory[];
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  featured?: boolean;
  year: string;
  metricLabel: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
  certificateUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  focus: string;
  location: string;
  isPrimary?: boolean;
}

export type MediaKind = "posters" | "book-cover" | "reels";

export interface MediaGalleryItem {
  title: string;
  caption?: string;
  type: "image" | "video" | "instagram" | "youtube" | "pdf";
  src: string;
  poster?: string;
}

export interface CreativeMediaItem {
  id: string;
  title: string;
  date: string;
  tool: "DaVinci Resolve" | "Canva" | "DaVinci Resolve & Canva";
  format: string;
  kind: MediaKind;
  description: string;
  thumbnailUrl?: string;
  folderHint: string;
  gallery: MediaGalleryItem[];
}

export interface NavItem {
  label: string;
  href: string;
}

export const portfolioData = {
  seo: {
    title: "Yoha Dev",
    description:
      "Portfolio of M Yoharudran Atsilia, Integrated M.Tech Software Engineering student at VIT Chennai, Cloud Engineering & AI Developer, and Vice President at CODE{Y}GEN.",
    url: "https://itzyoha.vercel.app",
    keywords: [
      "M Yoharudran Atsilia",
      "Yoha",
      "Cloud Engineering",
      "Cloud Engineer",
      "AI Developer",
      "Full-Stack Developer",
      "VIT Chennai",
      "CODE{Y}GEN",
      "Next.js",
      "FastAPI",
      "Software Engineering",
    ],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Media", href: "#creative-media" },
    { label: "Contact", href: "#contact" },
  ] as NavItem[],

  identity: {
    fullName: "M Yoharudran Atsilia",
    nickname: "Yoha",
    monogram: "YOHA // DEV",
    headline:
      "Integrated M.Tech Software Engineering Student (3rd Year, VIT Chennai) | Full-Stack, Cloud & AI Developer | Vice President @ CODE{Y}GEN",
    tagline:
      "Building scalable full-stack platforms, predictive AI systems, and high-impact scalable software solutions.",
    location: "Chennai, India",
    careerFocus: "Cloud Engineering & AI",
    profileImage: "/profile.jpg" as string,
    resumeUrl: "/resume.pdf",
    githubUrl: "https://github.com/ItzYoha",
    linkedinUrl: "https://www.linkedin.com/in/yoharudran/",
    email: "yoharudran7@gmail.com",
  },

  heroSystem: {
    hub: {
      id: "hub",
      label: "YOHA // DEV",
      sublabel: "Cloud & AI Core",
      status: "ONLINE",
      stackSummary: "Integrated M.Tech SE · Cloud, AI & Systems Architecture",
    } as IsometricNode,
    nodes: [
      {
        id: "frontend",
        label: "FRONTEND",
        sublabel: "Next.js",
        status: "ACTIVE",
        stackSummary: "Next.js 15, React, Tailwind CSS, Framer Motion",
      },
      {
        id: "ai-ml",
        label: "AI / ML",
        sublabel: "FastAPI & R",
        status: "INFERENCE",
        stackSummary: "Python, FastAPI, Scikit-Learn, R, Gemini 1.5 Flash",
      },
      {
        id: "backend",
        label: "BACKEND",
        sublabel: "Node / SQL",
        status: "SYNCED",
        stackSummary: "Node.js, Express.js, MongoDB, MySQL, Firebase",
      },
      {
        id: "codeygen",
        label: "CODE{Y}GEN",
        sublabel: "Vice President",
        status: "LEADING",
        stackSummary: "Technical Community Leadership · 150+ Event Scale",
      },
      {
        id: "ecoroute",
        label: "ECOROUTE AI",
        sublabel: "Predictive LB",
        status: "ROUTING",
        stackSummary: "Predictive Network Load Balancer · ML Telemetry",
      },
      {
        id: "deploy",
        label: "DEPLOY",
        sublabel: "Vercel",
        status: "EDGE LIVE",
        stackSummary: "Turborepo, CI/CD, Edge Builds, Production Ops",
      },
    ] as IsometricNode[],
  },

  about: {
    index: "01",
    eyebrow: "ABOUT ME",
    headline:
      "Engineering scalable cloud platforms and applied AI systems with crisp execution.",
    paragraphs: [
      "I am a 3rd-year Integrated M.Tech Software Engineering student at VIT Chennai focused on building end-to-end full-stack applications, cloud-ready infrastructure, and applied AI systems. From predictive network load balancing pipelines to rapid 8-hour hackathon launches, I care deeply about clean architecture, measurable performance, and systems that scale effortlessly.",
      "Beyond shipping production code, I serve as Vice President of CODE{Y}GEN at VIT Chennai, combining technical execution with community leadership and visual storytelling. My goal sits at the intersection of Cloud Engineering and AI — turning complex infrastructure and intelligence challenges into reliable, high-impact software.",
    ],
    stats: [
      "Vice President @ CODE{Y}GEN",
      "Cloud Engineering & AI",
      "VIT Chennai",
    ],
    focusNote: "Career Focus: Cloud Engineering & AI",
  },

  skills: {
    index: "02",
    eyebrow: "TECHNICAL STACK",
    headline: "Built across the stack, from predictive models to polished interfaces.",
    groups: [
      {
        id: "languages",
        index: "01",
        title: "Languages",
        description:
          "Core systems, algorithmic foundations, statistical modeling, and full-stack web scripting.",
        items: ["Java", "Python", "C++", "C", "JavaScript", "SQL", "R"],
      },
      {
        id: "web-ai",
        index: "02",
        title: "Web & AI",
        description:
          "Modern React frameworks, low-latency APIs, machine learning pipelines, and cloud databases.",
        items: [
          "Next.js 15",
          "React",
          "Node.js",
          "Express.js",
          "FastAPI",
          "Tailwind CSS",
          "Turborepo",
          "Scikit-Learn",
          "Firebase",
          "MongoDB",
          "MySQL",
        ],
      },
      {
        id: "tools-creative",
        index: "03",
        title: "Tools & Creative",
        description:
          "Developer workflows, edge deployments, high-impact motion editing, and brand design.",
        items: [
          "Git",
          "GitHub",
          "VS Code",
          "Vercel",
          "DaVinci Resolve",
          "Canva",
        ],
      },
    ] as SkillGroup[],
  },

  projects: {
    index: "03",
    eyebrow: "SELECTED PROJECTS",
    headline: "Systems shipped from concept to production.",
    items: [
      {
        id: "ecoroute-ai",
        title: "EcoRoute AI",
        categories: ["AI", "Full-Stack"],
        summary:
          "Predictive network load balancer engineered with Node.js, Express.js, Python, FastAPI, Scikit-Learn, and R — deployed on Vercel.",
        highlights: [
          "Predictive traffic forecasting via Scikit-Learn & R analytics",
          "Dual-service Node.js/Express gateway and FastAPI ML inference engine",
        ],
        tech: [
          "Node.js",
          "Express.js",
          "Python",
          "FastAPI",
          "Scikit-Learn",
          "R",
          "Vercel",
        ],
        githubUrl: "https://github.com/ItzYoha",
        featured: true,
        year: "2026",
        metricLabel: "PREDICTIVE LOAD BALANCER",
      },
      {
        id: "ai-productivity-planner",
        title: "AI Productivity Planner",
        categories: ["AI", "Full-Stack"],
        summary:
          "Built and deployed in a 7-hour overnight hackathon (Bitwars 3.0 at VIT Chennai) using Next.js 15, Turborepo, Tailwind CSS, and Gemini 1.5 Flash.",
        highlights: [
          "Shipped end-to-end under 7-hour Bitwars 3.0 sprint constraints",
          "Real-time schedule synthesis powered by Gemini 1.5 Flash",
        ],
        tech: [
          "Next.js 15",
          "Turborepo",
          "Tailwind CSS",
          "Gemini 1.5 Flash",
        ],
        githubUrl: "https://github.com/ItzYoha",
        featured: true,
        year: "2026",
        metricLabel: "7-HR HACKATHON LAUNCH",
      },
      {
        id: "jilio",
        title: "Jilio",
        categories: ["Full-Stack"],
        summary:
          "End-to-end e-commerce platform with Customer, Merchant, Admin, and Delivery modules, Razorpay integration, and a MongoDB/Express/Node.js backend.",
        highlights: [
          "4-role commerce architecture: Customer, Merchant, Admin & Delivery",
          "Integrated Razorpay checkout and order lifecycle persistence",
        ],
        tech: [
          "Node.js",
          "Express.js",
          "MongoDB",
          "Razorpay",
          "JavaScript",
        ],
        githubUrl: "https://github.com/ItzYoha",
        featured: false,
        year: "2025",
        metricLabel: "4-MODULE E-COMMERCE",
      },
      {
        id: "shubus",
        title: "Shubus",
        categories: ["Full-Stack"],
        summary:
          "Online campus shuttle bus seat registration prototype built with HTML, CSS, JavaScript, and Firebase.",
        highlights: [
          "Interactive real-time seat availability & booking flow",
          "Backed by Firebase authentication and cloud state sync",
        ],
        tech: ["HTML", "CSS", "JavaScript", "Firebase"],
        githubUrl: "https://github.com/ItzYoha",
        featured: false,
        year: "2025",
        metricLabel: "CAMPUS MOBILITY PROTOTYPE",
      },
    ] as ProjectItem[],
  },

  experience: {
    index: "04",
    eyebrow: "EXPERIENCE & LEADERSHIP",
    headline: "Engineering internships, technical leadership, and large-scale execution.",
    items: [
      {
        id: "hns-technologies",
        role: "Summer Software Engineering Intern",
        organization: "HNS Technologies",
        location: "Chennai, India",
        period: "June 2026",
        type: "Internship",
        summary:
          "Completed a focused 1 month software engineering internship contributing to production application development, code quality workflows, and collaborative delivery.",
        highlights: [
          "Delivered full-stack feature modules in an industry engineering environment",
          "Collaborated on sprint reviews, debugging, and deployment readiness",
        ],
      },
      {
        id: "codeygen-vp",
        role: "Vice President",
        organization: "CODE{Y}GEN, VIT Chennai",
        location: "VIT Chennai",
        period: "Nov 2026 – Present",
        type: "Leadership",
        summary:
          "Promoted from Outreach to Vice President to lead strategic direction, technical workshops and flagship developer events.",
        highlights: [
          "Elevated from Outreach Lead & Social Media & Marketing Lead",
          "Overseeing club operations, sponsorships, technical initiatives, and brand growth",
        ],
      },
      {
        id: "interpret-x",
        role: "Student Coordinator, INTERPRET X",
        organization: "CODE{Y}GEN, VIT Chennai",
        location: "VIT Chennai",
        period: "Feb 2026",
        type: "Event Leadership",
        summary:
          "Led a 5-hour offline coding event for 150+ participants hosted by CODE{Y}GEN, managing technical logistics, participant experience, and cross-team coordination.",
        highlights: [
          "Orchestrated end-to-end execution for 150+ on-campus student developers",
          "Directed scheduling, problem-statement flow, and live event operations",
        ],
      },
    ] as ExperienceItem[],
  },

  certifications: {
    index: "05",
    eyebrow: "CERTIFICATIONS",
    headline:
      "Verified foundations in generative AI, software engineering, DSA, networking, and operating systems.",
    items: [
      {
        id: "ibm-genai",
        title: "IBM Advanced Generative AI",
        issuer: "IBM",
        date: "July 2026",
        focus: "LLM Architecture, Prompt Engineering & Applied GenAI",
        certificateUrl: "/certificates/ibm-advanced-genai.pdf",
      },
      {
        id: "summer-internship",
        title: "Summer Internship Certificate",
        issuer: "HNS Technologies",
        date: "June 2026",
        focus: "Software Engineering Internship Completion & Production Delivery",
        certificateUrl: "/certificates/summer-internship.pdf",
      },
      {
        id: "dsa-bootcamp",
        title: "DSA Bootcamp Certificate",
        issuer: "DSA Bootcamp",
        date: "Verified Credential",
        focus: "Data Structures, Algorithmic Problem Solving & Complexity Analysis",
        certificateUrl: "/certificates/dsa-bootcamp.pdf",
      },
      {
        id: "cisco-networking-basics",
        title: "Networking Basics",
        issuer: "Cisco",
        date: "Verified Credential",
        focus: "TCP/IP, Network Protocols, Routing Fundamentals & Connectivity",
        certificateUrl: "/certificates/cisco-networking-basics.pdf",
      },
      {
        id: "google-os-and-you",
        title: "Operating Systems and You",
        issuer: "Google",
        date: "Verified Credential",
        focus: "OS Architecture, Process Management, Filesystems & Administration",
        certificateUrl: "/certificates/google-os-and-you.pdf",
      },
    ] as CertificationItem[],
  },

  education: {
    index: "06",
    eyebrow: "EDUCATION",
    headline: "Academic grounding in software engineering and computer science.",
    items: [
      {
        id: "vit-chennai",
        institution: "Vellore Institute of Technology (VIT), Chennai",
        degree: "Integrated M.Tech. in Software Engineering",
        period: "3rd Year · Fall 2026",
        focus: "Focus on Cloud Engineering, Full-Stack Web Development & Applied AI Systems",
        location: "Chennai, India",
        isPrimary: true,
      },
      {
        id: "ashram-school",
        institution: "The Ashram School",
        degree: "ICSE & ISC",
        period: "Higher Secondary & Secondary",
        focus: "Science, Mathematics & Computer Applications",
        location: "Chennai, India",
        isPrimary: false,
      },
    ] as EducationItem[],
  },

  creativeMedia: {
    index: "07",
    eyebrow: "CREATIVE MEDIA",
    headline: "Visual storytelling crafted in DaVinci Resolve & Canva.",
    subtitle: "Click any card to browse posters, book covers, and reels.",
    items: [
      {
        id: "event-posters",
        title: "Event Posters",
        date: "CODE{Y}GEN & Events",
        tool: "Canva",
        format: "Poster & Campaign Gallery",
        kind: "posters",
        description:
          "High-impact event posters, sponsorship visuals, and announcement creatives designed for CODE{Y}GEN and flagship campus hackathons.",
        folderHint: "public/media/posters/",
        gallery: [
          {
            title: "Event Poster 01",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-1.png",
          },
          {
            title: "Event Poster 02",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign2.png",
          },
          {
            title: "Event Poster 03",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PoisterDesign-3.png",
          },
          {
            title: "Event Poster 04",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-4.png",
          },
          {
            title: "Event Poster 05",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-5.png",
          },
          {
            title: "Event Poster 06",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-6.png",
          },
          {
            title: "Event Poster 07",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-7.png",
          },
          {
            title: "Event Poster 08",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-8.png",
          },
          {
            title: "Event Poster 09",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-9.png",
          },
          {
            title: "Event Poster 10",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-10.png",
          },
          {
            title: "Event Poster 11",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-11.png",
          },
          {
            title: "Event Poster 12",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-12.png",
          },
          {
            title: "Event Poster 13",
            caption: "Canva · Event Poster",
            type: "image",
            src: "/media/posters/PosterDesign-13.png",
          },
        ],
      },
      {
        id: "amazon-book-covers",
        title: "Published Book Covers for Amazon",
        date: "Print & Kindle",
        tool: "Canva",
        format: "Editorial Cover Gallery",
        kind: "book-cover",
        description:
          "Commercial-grade typography, spine-to-cover layout systems, and high-contrast visual hierarchy designed for Amazon KDP publishing.",
        folderHint: "public/media/book-covers/",
        gallery: [
          {
            title: "Amazon Book Cover 01",
            caption: "Canva · Amazon KDP",
            type: "image",
            src: "/media/book-covers/BookDesign-1.png",
          },
          {
            title: "Amazon Book Cover 02",
            caption: "Canva · Amazon KDP",
            type: "image",
            src: "/media/book-covers/BookDesign-2.png",
          },
          {
            title: "Amazon Book Cover 03",
            caption: "Canva · Amazon KDP",
            type: "image",
            src: "/media/book-covers/BookDesign-3.png",
          },
        ],
      },
      {
        id: "instagram-reels",
        title: "Instagram Reels",
        date: "Short-Form Video",
        tool: "DaVinci Resolve",
        format: "9:16 Reels Gallery",
        kind: "reels",
        description:
          "Fast-paced vertical edits, kinetic typography, and rhythmic sound-synced event reels crafted in DaVinci Resolve for CODE{Y}GEN and social campaigns.",
        folderHint: "public/media/reels/",
        gallery: [
          {
            title: "CODE{Y}GEN Event Reel",
            caption: "DaVinci Resolve · Instagram Reel",
            type: "instagram",
            src: "https://www.instagram.com/reel/DUlmWeeEti5/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==/",
          },
          {
            title: "CODE{Y}GEN Event Reel",
            caption: "DaVinci Resolve · Instagram Reel",
            type: "instagram",
            src: "https://www.instagram.com/reel/DhPfxCIuqQk/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
          },
          {
            title: "CODE{Y}GEN Event Reel",
            caption: "DaVinci Resolve · Instagram Reel",
            type: "instagram",
            src: "https://www.instagram.com/reel/DTLd-xFEr0Q/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
          },
        ],
      },
    ] as CreativeMediaItem[],
  },

  contact: {
    index: "08",
    eyebrow: "CONTACT",
    headline: "Let's build something fast, intelligent, and memorable.",
    subcopy:
      "Open to Cloud Engineering, AI, and Software Engineering internships, collaborative AI builds, and speaking or event partnerships.",
  },
} as const;
