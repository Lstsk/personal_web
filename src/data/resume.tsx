export const DATA = {
  name: "Carson Lin",
  url: "https://www.carsonlin.dev",
  timeZone: "America/New_York",
  description:
    "CS & Math at Swarthmore College. Machine learning research, formerly Tesla.",
  intro: [
    "Hi, I'm Carson. I study computer science and mathematics with an emphasis in statistics at Swarthmore College, class of 2027.",
    "Last summer I wrote software at [Tesla](https://www.tesla.com). Now my time goes to machine learning research on campus.",
    "I build the systems that put models to work in production. I care most about the parts that break at scale, and about what it takes to trust an agent with real work.",
  ],
  avatarUrl: "/carson_pixel.webp",
  social: [
    { name: "github", url: "https://github.com/Lstsk" },
    { name: "x", url: "https://x.com/lincarson_" },
    { name: "linkedin", url: "https://www.linkedin.com/in/carson-lin/" },
    { name: "email", url: "mailto:carson2027.lin@gmail.com" },
  ],

  work: [
    {
      company: "Tesla",
      href: "https://www.tesla.com",
      title: "Software Engineer Intern",
      dates: "May — Aug 2026",
      short:
        "Built an SRE agent for the edge by turning the team's whole infrastructure into something an agent could reliably use, and that other teams now build their own agents on.",
    },
    {
      company: "Swarthmore College",
      href: "https://www.swarthmore.edu/",
      title: "Undergraduate ML Researcher",
      dates: "Sep 2025 — Present",
      short:
        "Training diffusion models to read insect feeding recordings scored by hand today, in collaboration with USDA and Auburn University.",
    },
    {
      company: "Gnosis Freight",
      href: "https://gnosisfreight.com",
      title: "Software Engineer",
      dates: "May — Aug 2025",
      short:
        "Taught agent to run freight ops at a 90%+ task success rate, and gave ops teams a platform they have since built 100+ workflows on.",
    },
    {
      company: "BAE Systems",
      href: "https://www.baesystems.com/en-us/home",
      title: "Software Engineer Intern",
      dates: "May 2024 — May 2025",
      // Could name the domain here (parts, maintenance, supply chain) if that's
      // fine to say publicly. "Logistics data" is deliberately vague for now.
      short:
        "Wrote the semantic layer compiling non-engineers' clicks into safe SQL, eliminating dashboard request tickets, 50+ built since.",
    },
    {
      company: "Bank of Saipan",
      href: "https://www.bankofsaipan.com/",
      title: "Software Engineer Intern",
      dates: "May — Aug 2023",
      short:
        "Gave a bank its first production monitoring and infrastructure as code, so failures surfaced in minutes instead of whenever someone noticed.",
    },
  ],
  education: [
    {
      school: "Swarthmore College",
      href: "https://www.swarthmore.edu/",
      degree: "B.S. Computer Science & Mathematics",
      dates: "2023 — 2027",
      gpa: "3.82",
      short:
        "Computer systems, data structures and algorithms, algorithms, compilers, networks, machine learning, advanced ML, security in AI.",
    },
  ],
  projects: [
    {
      title: "Hermes",
      href: "https://tryhermes.dev",
      dates: "2026",
      featured: true,
      short: "Agentic outreach that reads your product data and writes the email.",
      description:
        "Connects read-only to a team's product data, finds cohorts worth talking to, then drafts and sends personalized email on a schedule. Dashboard, REST API, MCP server, CLI.",
      technologies: [
        "Next.js",
        "Turborepo",
        "BullMQ",
        "PostgreSQL",
        "Vercel AI SDK",
        "MCP",
      ],
    },
    {
      title: "Weiqi.com",
      href: "https://github.com/BinaryRuns/weiqi.com",
      dates: "2024 —",
      featured: true,
      short: "Real-time online Go with multiplayer, AI review, and game analysis.",
      description:
        "An online Go platform with real-time multiplayer, AI play and post-game analysis.",
      technologies: [
        "Spring Boot",
        "WebSocket",
        "Redis",
        "PostgreSQL",
        "React",
        "Docker",
      ],
    },
    {
      title: "Hatch",
      href: "https://github.com/Lstsk/compiler",
      dates: "2025",
      featured: true,
      short: "A compiler for the Bird language in OCaml, down to assembly and GC.",
      description:
        "Lexer, parser, type checker, code generation and a garbage collector, written for CS75: Compilers.",
      technologies: ["OCaml", "Menhir", "x86 assembly", "C"],
    },
    {
      title: "Nilai",
      href: "https://chromewebstore.google.com/detail/nilai/pladablfphgjljebkeomhjcjdkohcnen",
      dates: "2025",
      featured: false,
      short: "Browser companion that summarizes pages and PDFs.",
      description:
        "A browser extension that summarizes pages and PDFs and suggests where to read next.",
      technologies: [
        "TypeScript",
        "Manifest V3",
        "FastAPI",
        "LangChain",
        "Vector search",
      ],
    },
    {
      title: "Blucks Clip",
      href: "https://github.com/Lstsk/blucks-clip",
      dates: "2025",
      featured: false,
      short: "Finds the key moments in long video.",
      description:
        "Pinpoints the moments worth watching in long video so you can jump straight to them.",
      technologies: ["Flask", "Gemini", "FFmpeg", "React", "Google Cloud"],
    },
    {
      title: "Tri-CoRe",
      href: "https://github.com/Lstsk/Tri-CoRe",
      dates: "2024",
      featured: false,
      short: "Course registration and research applications in one place.",
      description:
        "Course catalog, ratings and a research portal for the Tri-College Consortium.",
      technologies: ["Next.js", "ASP.NET", "MongoDB"],
    },
    {
      title: "carsonlin.dev",
      href: "https://github.com/Lstsk/personal_web",
      dates: "2024 —",
      featured: false,
      short: "This site.",
      description: "This site. Next.js, an MDX blog, deployed on Vercel.",
      technologies: ["Next.js", "Tailwind", "MDX", "Vercel"],
    },
    {
      title: "Game of Life",
      href: "https://github.com/Lstsk/game-of-life",
      dates: "2023",
      featured: false,
      short: "Conway's Game of Life, threaded.",
      description:
        "An interactive simulation of Conway's Game of Life, threaded and rendered live.",
      technologies: ["C", "POSIX threads", "Makefile"],
    },
  ],
} as const;
