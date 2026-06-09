import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home","About","Skills","Projects","Achievements","Certifications","Resume","Contact"];

const SKILLS = [
  { name: "Python", icon: "🐍", cat: "Language" },
  { name: "SQL", icon: "🗄️", cat: "Database" },
  { name: "Power BI", icon: "📊", cat: "BI Tool" },
  { name: "Excel", icon: "📈", cat: "Analytics" },
  { name: "Data Analytics", icon: "🔍", cat: "Domain" },
  { name: "Machine Learning", icon: "🤖", cat: "AI/ML" },
  { name: "Next.js / React", icon: "⚛️", cat: "Web" },
  { name: "TypeScript", icon: "🔷", cat: "Web" },
  { name: "Node.js", icon: "🟢", cat: "Backend" },
  { name: "Blockchain", icon: "⛓️", cat: "Emerging Tech" },
  { name: "Arduino / IoT", icon: "🔌", cat: "Hardware" },
  { name: "Git & GitHub", icon: "🔧", cat: "DevOps" },
  { name: "Routing & Networking", icon: "🌐", cat: "Networking" },
  { name: "Network Security", icon: "🛡️", cat: "Security" },
  { name: "IAM", icon: "🔐", cat: "Security" },
  { name: "CIA Triad", icon: "🔒", cat: "Security" },
  { name: "Cyber Threats", icon: "⚠️", cat: "Security" },
];

const PROJECTS = [
  {
    id: 1,
    title: "On-Chain Analysis Agent",
    subtitle: "AI · Blockchain · Multi-Agent",
    icon: "🤖",
    color: "#A855F7",
    overview: "An AI-powered blockchain intelligence system that analyzes cryptocurrency data using a multi-agent architecture. It gathers real-time market data, web insights, and token information to generate structured reports, risk assessments, and investment recommendations.",
    problem: "Crypto investors struggle to process vast amounts of on-chain data across multiple sources in real time. Manual analysis is slow, error-prone, and fails to capture cross-source signals.",
    techFrontend: ["Next.js", "React", "TypeScript"],
    techBackend: ["Node.js"],
    techOther: ["CoinGecko API", "Tavily Search API", "LLM-based Analysis", "Vercel"],
    features: [
      "Real-time cryptocurrency data aggregation",
      "AI-generated structured investment reports",
      "Risk assessment & recommendation engine",
      "Multi-source market + web intelligence",
    ],
    contributions: [
      "Developed the Analysis Agent to aggregate data from multiple sources and generate AI-powered reports.",
      "Implemented risk assessment and investment recommendation logic based on collected market and web intelligence.",
    ],
    skills: ["Agentic AI", "Next.js", "TypeScript", "API Integration", "LLM Orchestration"],
    github: "https://github.com/494-rakshu/Datasense",
    demo: "https://analysis-agent-agentathon.vercel.app/",
  },
  {
    id: 2,
    title: "Optimized Blockchain-Based Logistics Retrieval System",
    subtitle: "Blockchain · ACO Algorithm · Security",
    icon: "⛓️",
    color: "#C084FC",
    overview: "A secure and efficient logistics data management platform that leverages Blockchain Technology and Ant Colony Optimization (ACO) to ensure data integrity, transparency, and fast information retrieval. The system encrypts and stores logistics data on a blockchain network, preventing tampering and unauthorized modifications.",
    problem: "Traditional logistics databases are vulnerable to tampering and slow query resolution across distributed environments. There was no reliable mechanism to guarantee data integrity while maintaining retrieval speed.",
    techFrontend: [],
    techBackend: ["Python"],
    techOther: ["Hashing", "Distributed Ledger Technology", "Ant Colony Optimization (ACO)", "Encryption & Decryption", "File Management & Retrieval Systems", "Windows 10+"],
    features: [
      "Blockchain-based tamper-proof data storage",
      "ACO algorithm for optimized retrieval paths",
      "Encryption & decryption of sensitive logistics data",
      "User authentication with signup & login modules",
    ],
    contributions: [
      "Developed a blockchain-based framework for secure logistics data storage and management.",
      "Implemented encryption and decryption mechanisms to protect sensitive logistics information.",
      "Designed and integrated the Ant Colony Optimization (ACO) algorithm for optimized data retrieval.",
      "Developed user authentication modules including signup and login functionalities.",
    ],
    skills: ["Python", "Blockchain", "Cryptography", "Algorithm Design", "Data Security"],
    github: "https://github.com/494-rakshu/IOMP",
    demo: null,
  },
  {
    id: 3,
    title: "Google Ads Campaign Performance Dashboard",
    subtitle: "Power BI · Marketing Analytics",
    icon: "📊",
    color: "#E879F9",
    overview: "An interactive dashboard that analyzes Google Ads campaign performance, helping marketing teams understand how demographics, device usage, timing, and search queries influence advertising results.",
    problem: "Marketing teams lacked a consolidated view to identify which audience segments, devices, and time windows drove the best campaign performance — leading to inefficient ad spend.",
    techFrontend: [],
    techBackend: [],
    techOther: ["Power BI", "Microsoft Excel", "Google Ads Data", "Data Visualization", "Marketing Analytics"],
    features: [
      "Audience segmentation by demographics & device",
      "Time-based campaign performance analysis",
      "Search query engagement & conversion tracking",
      "CTR, impressions, and conversion metric visualizations",
    ],
    contributions: [
      "Independently developed an interactive Google Ads performance dashboard.",
      "Analyzed advertising data to uncover audience, device, and search query insights.",
      "Designed visualizations for CTR, conversions, impressions, and campaign engagement metrics.",
      "Generated actionable recommendations to support data-driven marketing decisions.",
    ],
    skills: ["Power BI", "Excel", "Data Visualization", "Marketing Analytics", "Dashboard Development"],
    github: "https://github.com/494-rakshu/google-ads-dashboard",
    demo: null,
  },
  {
    id: 4,
    title: "Arduino-Based Cyclist Safety Jacket",
    subtitle: "IoT · Embedded Systems · Hardware",
    icon: "🚴",
    color: "#818CF8",
    overview: "A smart safety jacket for cyclists featuring LED-based turn signals, a speed alert alarm, a pace calculator that monitors metabolism, and an embedded GPS tracker — significantly improving cyclist visibility and safety in low-light conditions.",
    problem: "Cyclists face serious visibility challenges at night and in low-light environments. Existing safety gear lacks real-time directional signaling and smart alert capabilities integrated into wearable hardware.",
    techFrontend: [],
    techBackend: [],
    techOther: ["Arduino Uno", "LEDs", "Push Buttons", "Buzzers", "GPS Module", "Arduino IDE", "Embedded C/C++", "IoT & Embedded Systems", "Real-Time Alert Systems"],
    features: [
      "LED-based left/right directional turn signals",
      "Speed alert alarm & pace calculator",
      "GPS-based real-time tracking",
      "Metabolism monitoring for cyclist health",
    ],
    contributions: [
      "Conceptualized and developed an Arduino-based smart safety jacket to improve cyclist visibility.",
      "Designed and implemented the circuit architecture using Arduino Uno, LEDs, push buttons, buzzers, and GPS modules.",
      "Programmed the Arduino microcontroller to convert cyclist hand movements into LED-based directional indicators.",
      "Integrated left-turn and right-turn signaling mechanisms to communicate cyclist intentions to nearby vehicles.",
      "Developed real-time visual alert functionality using LEDs to enhance road safety.",
    ],
    skills: ["Embedded C/C++", "Arduino", "IoT", "Circuit Design", "GPS Integration"],
    github: "https://github.com/494-rakshu/Cyclist-safety-jacket",
    demo: "https://drive.google.com/file/d/1bLKwOVrrxqY7pfatVFTybBGJzEvpZpwP/view",
  },
];

const ACHIEVEMENTS = [
  {
    icon: "🏆",
    title: "Agentathon 2025",
    org: "GDG Hyderabad",
    date: "December 2025",
    badge: "Hackathon",
    desc: "Participated as part of Team Cedra in Agentathon 2025 — a Guinness World Record-breaking Agentic AI Hackathon with 2,300+ builders. Organized by Google Developer Groups (GDG) Hyderabad at Malla Reddy University, Hyderabad on Dec 20–21, 2025. Collaborated on Agentic AI solutions and engaged with industry professionals.",
    skills: ["Agentic AI", "Hackathon", "Teamwork", "Google AI"],
  },
  {
    icon: "🎓",
    title: "McKinsey Forward Program",
    org: "McKinsey & Company",
    date: "March 2026",
    badge: "Leadership Program",
    desc: "Selected for McKinsey's global initiative designed to strengthen key professional skills — including structured problem-solving, communication, collaboration, and leadership — preparing emerging talent for real-world business challenges.",
    skills: ["Problem Solving", "Leadership", "Communication", "Professional Development"],
  },
];

const CERTIFICATIONS = [
  // ── 2026 ──
  {
    name: "Programming Fundamentals — Python Micro Certification",
    org: "PwC Acceleration Center India",
    date: "May 2026",
    credId: null,
    link: "https://pwc.tekstac.com/blocks/tekbadges/badge.php?id=8882",
    color: "#A855F7",
  },
  {
    name: "Modern Database Systems",
    org: "PwC Acceleration Center India",
    date: "April 2026",
    credId: null,
    link: "https://pwc.tekstac.com/blocks/tekbadges/badge.php?id=4688",
    color: "#A78BFA",
  },
  {
    name: "Gen-AI Prompt Engineering and Introduction to AI Agents",
    org: "PwC Acceleration Center India",
    date: "March 2026",
    credId: null,
    link: "https://pwc.tekstac.com/blocks/tekbadges/badge.php?id=2560",
    color: "#C084FC",
  },
  // ── Dec 2025 ──
  {
    name: "Microsoft Security, Compliance & Identity Fundamentals",
    org: "Microsoft",
    date: "December 2025",
    credId: null,
    link: "https://learn.microsoft.com/en-us/users/rakshithareddy-1103/achievements/b98xj8ad",
    color: "#E879F9",
  },
  {
    name: "Google Analytics Certification",
    org: "Skillshop",
    date: "December 2025",
    credId: "169295549",
    link: "https://skillshop.credential.net/5fd2e4dc-b9e3-4e7b-83d3-f057db7e9d39#acc.CDzLcJrp",
    color: "#818CF8",
  },
  {
    name: "Trends in Cybersecurity",
    org: "Skillsoft",
    date: "December 2025",
    credId: "169773710",
    link: "https://skillsoft.digitalbadges.skillsoft.com/3c45eb5e-9c5b-4fa4-a88f-0abfb2344ba2",
    color: "#A855F7",
  },
  // ── Oct 2025 ──
  {
    name: "Microsoft Excel",
    org: "Coursera",
    date: "October 2025",
    credId: null,
    link: "https://www.coursera.org/account/accomplishments/verify/7GI8HZLX73SW",
    color: "#818CF8",
  },
  // ── Jul 2025 ──
  {
    name: "Tata GenAI Powered Data Analytics Job Simulation",
    org: "Forage",
    date: "July 2025",
    credId: "ghNjXzxdZpu9JCay9",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_cEQWipeApH6bpCSLa_1752301471497_completion_certificate.pdf",
    color: "#E879F9",
  },
  {
    name: "SQL (Basic)",
    org: "HackerRank",
    date: "July 2025",
    credId: "DE46472B7114",
    link: "https://www.hackerrank.com/certificates/de46472b7114",
    color: "#A78BFA",
  },
  {
    name: "Python (Basic)",
    org: "HackerRank",
    date: "July 2025",
    credId: "FB1B3166A604",
    link: "https://www.hackerrank.com/certificates/fb1b3166a604",
    color: "#A855F7",
  },
  // ── Jan 2025 ──
  {
    name: "Power BI for Beginners",
    org: "Simplilearn",
    date: "January 2025",
    credId: "77770140",
    link: null,
    color: "#C084FC",
  },
  {
    name: "Chronicle Security Operations Platform Fundamentals",
    org: "Google",
    date: "January 2025",
    credId: "169295549",
    link: "https://www.skills.google/public_profiles/53eb3dab-7cd7-41a3-9654-c879a89c43f2/badges/21314201",
    color: "#E879F9",
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView(0.12);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(36px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const allTech = [...project.techFrontend, ...project.techBackend, ...project.techOther];
  return (
    <div style={{ background: "rgba(15,15,45,0.85)", border: `1px solid ${expanded ? project.color + "44" : "rgba(168,85,247,0.1)"}`, borderRadius: 14, padding: 28, display: "flex", flexDirection: "column", gap: 0, transition: "all 0.25s ease", cursor: "default" }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 14 }}>
        <div style={{ width: 52, height: 52, borderRadius: 12, background: `${project.color}18`, border: `1px solid ${project.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{project.icon}</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#F0EBFF", lineHeight: 1.3, marginBottom: 4 }}>{project.title}</div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: project.color, letterSpacing: 0.5 }}>{project.subtitle}</div>
        </div>
      </div>

      {/* Overview */}
      <p style={{ color: "#9CA3C4", fontSize: 13, lineHeight: 1.75, marginBottom: 14 }}>{project.overview}</p>

      {/* Tech tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
        {allTech.map(t => <span key={t} style={{ display: "inline-block", padding: "3px 9px", borderRadius: 20, fontSize: 11, fontFamily: "'Space Mono',monospace", background: "rgba(168,85,247,0.07)", color: "#A855F7", border: "1px solid rgba(168,85,247,0.18)" }}>{t}</span>)}
      </div>

      {/* Expandable details */}
      {expanded && (
        <div style={{ borderTop: "1px solid rgba(168,85,247,0.08)", paddingTop: 16, marginBottom: 16 }}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: project.color, letterSpacing: 1, marginBottom: 8 }}>PROBLEM SOLVED</div>
            <p style={{ color: "#9CA3C4", fontSize: 13, lineHeight: 1.75 }}>{project.problem}</p>
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: project.color, letterSpacing: 1, marginBottom: 8 }}>KEY FEATURES</div>
            {project.features.map((f, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 5 }}><span style={{ color: project.color, marginTop: 2, flexShrink: 0 }}>▸</span><span style={{ color: "#9CA3C4", fontSize: 13 }}>{f}</span></div>)}
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: project.color, letterSpacing: 1, marginBottom: 8 }}>MY CONTRIBUTIONS</div>
            {project.contributions.map((c, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 5 }}><span style={{ color: project.color, marginTop: 2, flexShrink: 0 }}>▸</span><span style={{ color: "#9CA3C4", fontSize: 13 }}>{c}</span></div>)}
          </div>
          <div>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: project.color, letterSpacing: 1, marginBottom: 8 }}>SKILLS DEMONSTRATED</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {project.skills.map(s => <span key={s} style={{ padding: "2px 9px", borderRadius: 20, fontSize: 11, background: `${project.color}12`, color: project.color, border: `1px solid ${project.color}30`, fontFamily: "'Space Mono',monospace" }}>{s}</span>)}
            </div>
          </div>
        </div>
      )}

      {/* Action row */}
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: "auto", paddingTop: expanded ? 0 : 4, flexWrap: "wrap" }}>
        <a href={project.github} target="_blank" rel="noreferrer" style={{ padding: "8px 16px", background: "transparent", border: "1px solid rgba(168,85,247,0.25)", color: "#A855F7", borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 11, textDecoration: "none", transition: "all 0.2s" }}
          onMouseEnter={e => { e.target.style.background = "rgba(168,85,247,0.08)"; e.target.style.borderColor = "#A855F7"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(168,85,247,0.25)"; }}>
          ⬡ GitHub
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" style={{ padding: "8px 16px", background: project.color, border: "none", color: "#FFFFFF", borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 11, textDecoration: "none", fontWeight: 700 }}>
            ↗ Live Demo
          </a>
        )}
        <button onClick={() => setExpanded(e => !e)} style={{ marginLeft: "auto", padding: "8px 14px", background: "transparent", border: "1px solid rgba(168,85,247,0.15)", color: "#9CA3C4", borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 11, cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={e => { e.target.style.color = "#A855F7"; e.target.style.borderColor = "rgba(168,85,247,0.3)"; }}
          onMouseLeave={e => { e.target.style.color = "#9CA3C4"; e.target.style.borderColor = "rgba(168,85,247,0.15)"; }}>
          {expanded ? "▲ Less" : "▾ Details"}
        </button>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const headline = "Aspiring Cloud Architect | Cloud Computing & Cybersecurity Enthusiast | CSE Student";

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(iv); setTimeout(() => setLoading(false), 300); return 100; }
        return p + 3;
      });
    }, 40);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (loading) return;
    let i = 0;
    const t = setInterval(() => { setTypedText(headline.slice(0, i)); i++; if (i > headline.length) clearInterval(t); }, 36);
    return () => clearInterval(t);
  }, [loading]);

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV_LINKS.map(n => n.toLowerCase());
      let cur = "home";
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) cur = id;
      });
      setActive(cur.charAt(0).toUpperCase() + cur.slice(1));
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const [menuOpen, setMenuOpen] = useState(false);

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#080818", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono',monospace" }}>
      <div style={{ fontSize: 30, color: "#A855F7", fontWeight: 700, letterSpacing: 4, marginBottom: 6 }}>RR</div>
      <div style={{ color: "#9CA3C4", fontSize: 11, letterSpacing: 3, marginBottom: 30 }}>INITIALIZING PORTFOLIO</div>
      <div style={{ width: 220, height: 2, background: "rgba(168,85,247,0.1)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", background: "#A855F7", width: `${progress}%`, transition: "width 0.04s linear", boxShadow: "0 0 8px #A855F7" }} />
      </div>
      <div style={{ color: "#A855F7", fontSize: 11, marginTop: 10 }}>{progress}%</div>
    </div>
  );

  return (
    <div style={{ background: "#080818", minHeight: "100vh", fontFamily: "'DM Sans','Segoe UI',sans-serif", color: "#E2D9F3", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:#080818}
        ::-webkit-scrollbar-thumb{background:#A855F7;border-radius:2px}
        html{scroll-behavior:smooth}
        .star{position:fixed;border-radius:50%;background:#A855F7;pointer-events:none;z-index:0}
        @keyframes twinkle{0%,100%{opacity:.1}50%{opacity:.55}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(168,85,247,0.3)}70%{box-shadow:0 0 0 16px rgba(168,85,247,0)}100%{box-shadow:0 0 0 0 rgba(168,85,247,0)}}
        .float-anim{animation:float 5s ease-in-out infinite}
        .blink{animation:blink 1.1s step-end infinite}
        .pulse-anim{animation:pulse 2.5s ease-out infinite}
        .mono{font-family:'Space Mono',monospace}
        .glass{background:rgba(8,8,24,0.88);backdrop-filter:blur(16px);border-bottom:1px solid rgba(168,85,247,0.1)}
        .nav-link{background:none;border:none;color:#9CA3C4;font-family:'Space Mono',monospace;font-size:11px;cursor:pointer;letter-spacing:1px;padding:4px 0;border-bottom:1px solid transparent;transition:all .2s}
        .nav-link:hover,.nav-link.active{color:#A855F7;border-bottom-color:#A855F7}
        .btn-primary{padding:12px 28px;background:linear-gradient(135deg,#A855F7,#7C3AED);border:none;color:#FFFFFF;border-radius:6px;font-family:'Space Mono',monospace;font-size:12px;cursor:pointer;font-weight:700;letter-spacing:1px;transition:all .2s;text-decoration:none;display:inline-block}
        .btn-primary:hover{box-shadow:0 0 18px rgba(168,85,247,0.35);transform:translateY(-1px)}
        .btn-outline{padding:12px 28px;background:transparent;border:1px solid #A855F7;color:#A855F7;border-radius:6px;font-family:'Space Mono',monospace;font-size:12px;cursor:pointer;letter-spacing:1px;transition:all .2s;text-decoration:none;display:inline-block}
        .btn-outline:hover{background:rgba(168,85,247,0.06);transform:translateY(-1px)}
        .section-label{font-family:'Space Mono',monospace;color:#A855F7;font-size:11px;letter-spacing:3px;margin-bottom:6px}
        a{transition:opacity .2s}
        a:hover{opacity:.85}
      `}</style>

      {/* Stars */}
      {Array.from({ length: 50 }).map((_, i) => {
        const sz = Math.random() * 2 + 1;
        return <div key={i} className="star" style={{ width: sz, height: sz, top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, animation: `twinkle ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 3}s infinite` }} />;
      })}

      {/* Navbar */}
      <nav className="glass" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "12px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="mono" style={{ color: "#A855F7", fontWeight: 700, fontSize: 18, letterSpacing: 2 }}>RR<span style={{ color: "#6B6B8A" }}>.</span></div>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          {NAV_LINKS.map(l => <button key={l} className={`nav-link${active === l ? " active" : ""}`} onClick={() => scrollTo(l)}>{l}</button>)}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "110px 40px 80px", position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ maxWidth: 860 }}>
          <div className="mono" style={{ color: "#A855F7", fontSize: 11, letterSpacing: 3, marginBottom: 18, opacity: 0.8 }}>HELLO, WORLD — I AM</div>
          <div className="float-anim" style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(135deg,rgba(168,85,247,0.15),rgba(124,58,237,0.08))", border: "2px solid rgba(168,85,247,0.3)", margin: "0 auto 22px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span className="mono" style={{ fontSize: 22, fontWeight: 700, color: "#A855F7" }}>RR</span>
          </div>
          <h1 style={{ fontSize: "clamp(38px,6.5vw,76px)", fontWeight: 600, color: "#F0EBFF", lineHeight: 1.1, letterSpacing: -1, marginBottom: 14 }}>
            Rakshitha <span style={{ color: "#A855F7" }}>Reddy</span>
          </h1>
          <div className="mono" style={{ color: "#9CA3C4", fontSize: "clamp(12px,2vw,15px)", marginBottom: 18, minHeight: 26 }}>
            {typedText}<span className="blink" style={{ color: "#A855F7" }}>|</span>
          </div>
          <p style={{ color: "#9CA3C4", fontSize: 16, maxWidth: 560, margin: "0 auto 38px", lineHeight: 1.75 }}>
            Building <span style={{ color: "#A855F7" }}>secure cloud systems</span> and defending digital infrastructure with a <span style={{ color: "#A855F7" }}>security-first mindset</span>.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-outline pulse-anim" onClick={() => scrollTo("Projects")}>View Projects →</button>
            <button className="btn-primary" onClick={() => scrollTo("Contact")}>Contact Me</button>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "90px 40px", background: "rgba(15,15,45,0.4)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1050, margin: "0 auto" }}>
          <FadeUp>
            <div className="section-label">01. ABOUT ME</div>
            <h2 style={{ fontSize: "clamp(26px,4.5vw,42px)", fontWeight: 600, color: "#F0EBFF", marginBottom: 36 }}>The Person Behind the Data</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
              <div>
                <p style={{ color: "#9CA3C4", fontSize: 15, lineHeight: 1.85, marginBottom: 16 }}>
                  I'm <span style={{ color: "#A855F7" }}>Rakshitha Reddy</span>, a Computer Science & Engineering student passionate about <span style={{ color: "#F0EBFF" }}>Cloud Computing</span> and <span style={{ color: "#F0EBFF" }}>Cybersecurity</span>.
                </p>
                <p style={{ color: "#9CA3C4", fontSize: 15, lineHeight: 1.85, marginBottom: 16 }}>
                  I'm driven by the challenge of building secure, scalable systems in the cloud. From exploring cloud infrastructure and security operations to working on AI-powered and blockchain projects, I bring both technical depth and a security-first mindset to everything I build.
                </p>
                <p style={{ color: "#9CA3C4", fontSize: 15, lineHeight: 1.85, marginBottom: 24 }}>
                  I continuously grow through projects, certifications, hackathons, and programs like the <span style={{ color: "#A855F7" }}>McKinsey Forward Program</span> and <span style={{ color: "#A855F7" }}>Agentathon 2025</span>.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Cloud Computing","Cybersecurity","AI & Agentic Systems","Blockchain","Security Operations","IoT"].map(t => (
                    <span key={t} style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontFamily: "'Space Mono',monospace", background: "rgba(168,85,247,0.07)", color: "#A855F7", border: "1px solid rgba(168,85,247,0.18)" }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { icon: "🚀", val: "4", label: "Real Projects" },
                  { icon: "📜", val: "12", label: "Certifications" },
                  { icon: "🏆", val: "2", label: "Recognitions" },
                  { icon: "🌐", val: "3+", label: "Tech Domains" },
                ].map(s => (
                  <div key={s.label} style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.1)", borderRadius: 12, padding: "22px 16px", textAlign: "center" }}>
                    <div style={{ fontSize: 26, marginBottom: 8 }}>{s.icon}</div>
                    <div className="mono" style={{ fontSize: 24, fontWeight: 700, color: "#A855F7" }}>{s.val}</div>
                    <div style={{ fontSize: 12, color: "#9CA3C4", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "90px 40px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1050, margin: "0 auto" }}>
          <FadeUp>
            <div className="section-label">02. SKILLS</div>
            <h2 style={{ fontSize: "clamp(26px,4.5vw,42px)", fontWeight: 600, color: "#F0EBFF", marginBottom: 36 }}>Technical Arsenal</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
              {SKILLS.map((s, i) => (
                <FadeUp key={s.name} delay={i * 0.05}>
                  <div style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.1)", borderRadius: 10, padding: "16px 18px", display: "flex", alignItems: "center", gap: 12, transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(168,85,247,0.3)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(168,85,247,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                    <span style={{ fontSize: 22 }}>{s.icon}</span>
                    <div>
                      <div style={{ fontSize: 14, color: "#E2D9F3" }}>{s.name}</div>
                      <div className="mono" style={{ fontSize: 10, color: "#A855F7", opacity: 0.7 }}>{s.cat}</div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "90px 40px", background: "rgba(15,15,45,0.4)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1050, margin: "0 auto" }}>
          <FadeUp>
            <div className="section-label">03. PROJECTS</div>
            <h2 style={{ fontSize: "clamp(26px,4.5vw,42px)", fontWeight: 600, color: "#F0EBFF", marginBottom: 10 }}>Featured Work</h2>
            <p style={{ color: "#9CA3C4", fontSize: 15, marginBottom: 36 }}>Real-world projects demonstrating data-driven problem solving, AI engineering, and embedded systems development.</p>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 22 }}>
            {PROJECTS.map((p, i) => (
              <FadeUp key={p.id} delay={i * 0.07}>
                <ProjectCard project={p} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section id="achievements" style={{ padding: "90px 40px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1050, margin: "0 auto" }}>
          <FadeUp>
            <div className="section-label">04. ACHIEVEMENTS</div>
            <h2 style={{ fontSize: "clamp(26px,4.5vw,42px)", fontWeight: 600, color: "#F0EBFF", marginBottom: 36 }}>Beyond the Classroom</h2>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 22 }}>
            {ACHIEVEMENTS.map((a, i) => (
              <FadeUp key={a.title} delay={i * 0.1}>
                <div style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.1)", borderRadius: 14, padding: 28, transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(168,85,247,0.03)"; e.currentTarget.style.borderColor = "rgba(168,85,247,0.25)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(15,15,45,0.85)"; e.currentTarget.style.borderColor = "rgba(168,85,247,0.1)"; }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <span style={{ fontSize: 32, minWidth: 38 }}>{a.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
                        <span style={{ fontSize: 15, fontWeight: 600, color: "#F0EBFF" }}>{a.title}</span>
                        <span className="mono" style={{ fontSize: 9, color: "#A855F7", background: "rgba(168,85,247,0.08)", padding: "2px 8px", borderRadius: 20, border: "1px solid rgba(168,85,247,0.2)" }}>{a.badge}</span>
                      </div>
                      <div className="mono" style={{ fontSize: 11, color: "#A855F7", opacity: 0.75, marginBottom: 4 }}>{a.org} · {a.date}</div>
                      <p style={{ color: "#9CA3C4", fontSize: 13, lineHeight: 1.75, marginBottom: 14 }}>{a.desc}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                        {a.skills.map(s => <span key={s} style={{ padding: "2px 8px", borderRadius: 20, fontSize: 10, background: "rgba(168,85,247,0.06)", color: "#A855F7", border: "1px solid rgba(168,85,247,0.15)", fontFamily: "'Space Mono',monospace" }}>{s}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" style={{ padding: "90px 40px", background: "rgba(15,15,45,0.4)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1050, margin: "0 auto" }}>
          <FadeUp>
            <div className="section-label">05. CERTIFICATIONS</div>
            <h2 style={{ fontSize: "clamp(26px,4.5vw,42px)", fontWeight: 600, color: "#F0EBFF", marginBottom: 36 }}>Credentials & Learning</h2>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18 }}>
            {CERTIFICATIONS.map((c, i) => (
              <FadeUp key={c.name} delay={i * 0.06}>
                <div style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.1)", borderRadius: 12, padding: "22px 22px 18px", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${c.color}44`; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(168,85,247,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${c.color}18`, border: `1px solid ${c.color}44`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12, fontSize: 18 }}>📜</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#F0EBFF", marginBottom: 5, lineHeight: 1.4 }}>{c.name}</div>
                  <div className="mono" style={{ fontSize: 10, color: c.color, marginBottom: 4, opacity: 0.85 }}>{c.org}</div>
                  <div className="mono" style={{ fontSize: 10, color: "#9CA3C4", marginBottom: 10 }}>{c.date}</div>
                  {c.credId && <div style={{ fontSize: 11, color: "#6B6B8A", marginBottom: 10, fontFamily: "'Space Mono',monospace" }}>ID: {c.credId}</div>}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#A855F7", flexShrink: 0 }} />
                    <span style={{ fontSize: 11, color: "#9CA3C4" }}>Verified Certificate</span>
                  </div>
                  {c.link && (
                    <a href={c.link} target="_blank" rel="noreferrer" style={{ display: "block", padding: "7px 0", textAlign: "center", border: `1px solid ${c.color}33`, borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 10, color: c.color, textDecoration: "none", transition: "all 0.2s" }}
                      onMouseEnter={e => e.target.style.background = `${c.color}10`}
                      onMouseLeave={e => e.target.style.background = "transparent"}>
                      ↗ Verify Credential
                    </a>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESUME ── */}
      <section id="resume" style={{ padding: "90px 40px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <FadeUp>
            <div className="section-label" style={{ textAlign: "center", justifyContent: "center", display: "flex" }}>06. RESUME</div>
            <h2 style={{ fontSize: "clamp(26px,4.5vw,42px)", fontWeight: 600, color: "#F0EBFF", marginBottom: 14 }}>Download My CV</h2>
            <p style={{ color: "#9CA3C4", fontSize: 15, lineHeight: 1.75, marginBottom: 36 }}>
              My complete resume covering education, technical skills, real-world projects, certifications, and achievements — optimized for data analytics and software development roles.
            </p>

            {/* PDF Preview Card */}
            <div style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.15)", borderRadius: 14, padding: 32, marginBottom: 28, textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid rgba(168,85,247,0.08)" }}>
                <div style={{ width: 52, height: 64, background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>📄</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#F0EBFF", marginBottom: 4 }}>Rakshitha_Reddy_Resume.pdf</div>
                  <div className="mono" style={{ fontSize: 10, color: "#A855F7" }}>Computer Science & Engineering · Data Analytics</div>
                  <div className="mono" style={{ fontSize: 10, color: "#6B6B8A", marginTop: 3 }}>Last updated: 2025</div>
                </div>
              </div>
              {[
                ["Education", "B.Tech — Computer Science & Engineering"],
                ["Focus Areas", "Data Analytics, AI, Business Intelligence, Software Dev"],
                ["Languages", "Python, SQL, TypeScript, JavaScript, Embedded C"],
                ["Tools & Frameworks", "Power BI, Next.js, React, Node.js, Arduino IDE"],
                ["Achievements", "Agentathon 2025 (GDG), McKinsey Forward Program"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", gap: 14, padding: "10px 0", borderBottom: "1px solid rgba(168,85,247,0.05)" }}>
                  <span className="mono" style={{ color: "#A855F7", fontSize: 10, minWidth: 110, paddingTop: 2 }}>{k}</span>
                  <span style={{ color: "#E2D9F3", fontSize: 13 }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/resume/Rakshitha_Reddy_Resume.pdf" target="_blank" rel="noreferrer" className="btn-outline">↗ View Resume</a>
              <a href="/resume/Rakshitha_Reddy_Resume.pdf" download className="btn-primary">⬇ Download Resume</a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "90px 40px", background: "rgba(15,15,45,0.4)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <FadeUp>
            <div className="section-label">07. CONTACT</div>
            <h2 style={{ fontSize: "clamp(26px,4.5vw,42px)", fontWeight: 600, color: "#F0EBFF", marginBottom: 12 }}>Let's Connect</h2>
            <p style={{ color: "#9CA3C4", fontSize: 15, marginBottom: 40, lineHeight: 1.75 }}>
              I'm actively looking for internship opportunities in data analytics, AI, and software development. Feel free to reach out!
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 32 }}>
              {[
                { icon: "💼", label: "LinkedIn", val: "linkedin.com/in/rakshitha-reddy-a6b6412a4", href: "https://www.linkedin.com/in/rakshitha-reddy-a6b6412a4/" },
                { icon: "🐱", label: "GitHub", val: "github.com/494-rakshu", href: "https://github.com/494-rakshu" },
                { icon: "📧", label: "Email", val: "brakshitareddy1234@gmail.com", href: "mailto:brakshitareddy1234@gmail.com" },
                { icon: "📍", label: "Location", val: "India", href: null },
              ].map(c => {
                const inner = (
                  <div style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.1)", borderRadius: 12, padding: "18px 20px", textDecoration: "none", display: "block", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(168,85,247,0.3)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(168,85,247,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                    <div style={{ fontSize: 20, marginBottom: 8 }}>{c.icon}</div>
                    <div className="mono" style={{ fontSize: 10, color: "#A855F7", marginBottom: 4, letterSpacing: 1 }}>{c.label}</div>
                    <div style={{ color: "#9CA3C4", fontSize: 12, wordBreak: "break-all" }}>{c.val}</div>
                  </div>
                );
                return c.href
                  ? <a key={c.label} href={c.href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>{inner}</a>
                  : <div key={c.label}>{inner}</div>;
              })}
            </div>

            {/* Contact Form */}
            {!sent ? (
              <div style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.1)", borderRadius: 14, padding: 28 }}>
                <div style={{ marginBottom: 16 }}>
                  <label className="mono" style={{ display: "block", fontSize: 10, color: "#A855F7", marginBottom: 7, letterSpacing: 1 }}>YOUR NAME</label>
                  <input value={contactForm.name} onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))} placeholder="Your Name" style={{ width: "100%", padding: "11px 14px", background: "rgba(168,85,247,0.04)", border: "1px solid rgba(168,85,247,0.15)", borderRadius: 6, color: "#F0EBFF", fontSize: 14, outline: "none", fontFamily: "'DM Sans',sans-serif" }} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label className="mono" style={{ display: "block", fontSize: 10, color: "#A855F7", marginBottom: 7, letterSpacing: 1 }}>EMAIL</label>
                  <input value={contactForm.email} onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com" type="email" style={{ width: "100%", padding: "11px 14px", background: "rgba(168,85,247,0.04)", border: "1px solid rgba(168,85,247,0.15)", borderRadius: 6, color: "#F0EBFF", fontSize: 14, outline: "none", fontFamily: "'DM Sans',sans-serif" }} />
                </div>
                <div style={{ marginBottom: 22 }}>
                  <label className="mono" style={{ display: "block", fontSize: 10, color: "#A855F7", marginBottom: 7, letterSpacing: 1 }}>MESSAGE</label>
                  <textarea value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell me about the opportunity or just say hi!" rows={5} style={{ width: "100%", padding: "11px 14px", background: "rgba(168,85,247,0.04)", border: "1px solid rgba(168,85,247,0.15)", borderRadius: 6, color: "#F0EBFF", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "'DM Sans',sans-serif" }} />
                </div>
                <button className="btn-primary" onClick={() => setSent(true)}>Send Message →</button>
              </div>
            ) : (
              <div style={{ background: "rgba(15,15,45,0.85)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 14, padding: "40px 28px", textAlign: "center" }}>
                <div style={{ fontSize: 44, marginBottom: 14 }}>✅</div>
                <div style={{ fontSize: 17, color: "#A855F7", fontWeight: 600, marginBottom: 8 }}>Message Sent!</div>
                <p style={{ color: "#9CA3C4" }}>Thank you for reaching out. I'll get back to you soon.</p>
              </div>
            )}
          </FadeUp>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "36px", textAlign: "center", borderTop: "1px solid rgba(168,85,247,0.07)", position: "relative", zIndex: 1 }}>
        <div className="mono" style={{ color: "#9CA3C4", fontSize: 11, marginBottom: 6 }}>
          Designed & Built by <span style={{ color: "#A855F7" }}>Rakshitha Reddy</span>
        </div>
        <div className="mono" style={{ color: "#6B6B8A", fontSize: 10, letterSpacing: 1 }}>
          CSE Student · Data Analytics Enthusiast
        </div>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 16 }}>
          {[
            ["LinkedIn", "https://www.linkedin.com/in/rakshitha-reddy-a6b6412a4/"],
            ["GitHub", "https://github.com/494-rakshu"],
            ["Email", "mailto:brakshitareddy1234@gmail.com"],
          ].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" style={{ color: "#9CA3C4", textDecoration: "none", fontSize: 11, fontFamily: "'Space Mono',monospace", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#A855F7"}
              onMouseLeave={e => e.target.style.color = "#9CA3C4"}>{label}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
