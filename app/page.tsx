"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Code2,
  Database, Github, Linkedin, Mail, Menu, Moon, Smartphone,
  Sparkles, Terminal, X, Sun, Download, ExternalLink, Send,
} from "lucide-react";

// Centralized project data makes it easy to edit project details in one place.
const projects = [
  {
    number: "01", tag: "HEALTH TECHNOLOGY", title: "DoctorLive",
    subtitle: "Smart Telemedicine & Clinic Platform",
    description: "A healthcare platform connecting patients, doctors and administrators through appointments, doctor availability, queue tokens, payment verification, receipts, prescriptions and online consultation workflows.",
    stack: ["Django", "REST API", "Flutter", "Role-based Auth"],
    color: "mint", status: "FEATURED",
  },
  {
    number: "02", tag: "MOBILITY · MAPS", title: "RouteWise AI",
    subtitle: "Smart Journey Planner",
    description: "A cross-platform journey planner with GPS-based location, real-road routing, interactive maps, travel-time calculations and vehicle-based fuel-cost estimates.",
    stack: ["Flutter", "Django", "OpenRouteService", "Maps"],
    color: "blue", status: "COMPLETED",
  },
  {
    number: "03", tag: "PRODUCTIVITY · GAMIFICATION", title: "LifeXP",
    subtitle: "Gamified Productivity System",
    description: "A productivity application that turns daily goals and routines into an RPG-inspired progression experience with quests, XP, rewards, stats and reminders.",
    stack: ["Flutter", "Dart", "Hive", "Notifications"],
    color: "violet", status: "COMPLETED",
  },
  {
    number: "04", tag: "EDTECH · GENERATIVE AI", title: "AI Learning Management System",
    subtitle: "Intelligent Learning Companion",
    description: "An AI-enabled learning platform concept featuring an AI companion, generated notes, quizzes, study planning and learning analytics.",
    stack: ["Django", "Generative AI", "PostgreSQL", "Python"],
    color: "amber", status: "IN DEVELOPMENT",
  },
  {
    number: "05", tag: "AI · DATA · BACKEND", title: "RRVDXB AI Backend",
    subtitle: "Intelligent Data & Prediction Services",
    description: "A backend-focused AI project covering sentiment analysis, price prediction, deal-related workflows, file uploads and API services.",
    stack: ["FastAPI", "Machine Learning", "PostgreSQL", "Python"],
    color: "blue", status: "COMPLETED",
  },
  {
    number: "06", tag: "BUSINESS SOFTWARE", title: "A.D Bhai POS",
    subtitle: "Restaurant Point of Sale System",
    description: "A restaurant POS solution for order taking, kitchen routing, sales history and printable receipts, designed around practical restaurant operations.",
    stack: ["Flutter", "Firebase", "Hive", "Windows"],
    color: "amber", status: "COMPLETED",
  },
  {
    number: "07", tag: "AI · AUTOMATION", title: "AI Aftercare Assistant",
    subtitle: "Personalized Follow-up Automation",
    description: "An assistant concept for personalized post-treatment care information, product suggestions and scheduled follow-up reminders.",
    stack: ["Node.js", "Express", "Automation", "AI"],
    color: "violet", status: "PROJECT CONCEPT",
  },
];

const skillGroups = [
  { icon: BrainCircuit, title: "AI & Machine Learning", items: ["Python", "Machine Learning", "Generative AI", "NLP", "Model Evaluation"] },
  { icon: Terminal, title: "Backend Engineering", items: ["Django", "FastAPI", "Node.js", "Express", "REST APIs"] },
  { icon: Database, title: "Data & Databases", items: ["PostgreSQL", "Firebase", "Data Analysis", "Database Design"] },
  { icon: Smartphone, title: "App Development", items: ["Flutter", "Dart", "React", "Responsive UI", "Windows Apps"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("ALL");

  const filteredProjects = filter === "ALL"
    ? projects
    : projects.filter((project) => project.tag.includes(filter));

  const nav = [
    ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
    ["Journey", "#journey"], ["Contact", "#contact"],
  ];

  return (
    <main className={dark ? "site dark" : "site light"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* Navigation stays compact on mobile and links to page sections. */}
      <header className="header">
        <a className="brand" href="#home"><span className="brand-mark">FM</span><span>FAISAL<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Toggle color theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="button button-small button-outline desktop-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className="icon-button mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      {/* Hero introduces the developer and the core areas of work. */}
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <span className="availability-dot" /> AVAILABLE FOR OPPORTUNITIES
          </motion.div>
          <motion.p className="eyebrow" initial="hidden" animate="visible" variants={fadeUp}>HELLO, I&apos;M</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>Faisal Majeed<span className="hero-period">.</span></motion.h1>
          <motion.div className="hero-role" initial="hidden" animate="visible" variants={fadeUp}>
            <span className="role-line" /> AI Developer <span className="role-muted"> & Software Engineer</span>
          </motion.div>
          <motion.p className="hero-description" initial="hidden" animate="visible" variants={fadeUp}>
            I build intelligent, reliable and user-focused software — combining artificial intelligence with modern backend and application development.
          </motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp}>
            <a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17} /></a>
            <a href="#contact" className="button button-ghost">Get in touch <ArrowDownRight size={17} /></a>
          </motion.div>
          <div className="hero-tech"><span>FOCUS AREAS</span><b>Python</b><i /> <b>AI / ML</b><i /> <b>Backend APIs</b></div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="profile-card">
            <div className="profile-top"><span>DEVELOPER PROFILE</span><span className="profile-live">● ONLINE</span></div>
            <div className="profile-monogram">FM<span>_</span></div>
            <div className="profile-name">Faisal Majeed</div>
            <div className="profile-title">AI DEVELOPER</div>
            <div className="profile-divider" />
            <div className="profile-stat-row"><span>BUILDING WITH</span><strong>INTELLIGENCE + CODE</strong></div>
            <div className="profile-code"><span>01</span> const vision = <em>&quot;Build useful AI&quot;</em>;<br /><span>02</span> <b>create</b>(vision);<br /><span>03</span> <i>// keep improving</i></div>
          </div>
          <div className="floating-chip chip-ai"><BrainCircuit size={16} /> AI / ML</div>
          <div className="floating-chip chip-code"><Code2 size={16} /> SOFTWARE</div>
          <div className="hero-index">01 <span>—</span> 07</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="metrics section-wrap">
        <div><strong>07<span>+</span></strong><small>PROJECTS SHOWCASED</small></div>
        <div><strong>04</strong><small>CORE SKILL DOMAINS</small></div>
        <div><strong>AI<span>×</span></strong><small>ENGINEERING MINDSET</small></div>
        <div className="metrics-note">Turning ideas into<br /><em>practical products.</em></div>
      </section>

      {/* About section focuses on practical problem-solving rather than inflated claims. */}
      <section className="section section-wrap" id="about">
        <div className="section-heading"><p className="eyebrow">01 / WHO I AM</p><h2>Curious by nature.<br /><em>Builder by choice.</em></h2></div>
        <div className="about-content">
          <p className="about-lead">I&apos;m an AI Developer with hands-on experience in machine learning, generative AI, backend APIs and cross-platform applications.</p>
          <p className="body-copy">I enjoy turning complex ideas into practical software — from intelligent learning experiences and data-driven systems to tools that solve everyday business problems. My approach combines experimentation, thoughtful engineering and continuous improvement.</p>
          <div className="about-tags"><span>AI Developer</span><span>Backend Engineer</span><span>Problem Solver</span><span>Product Builder</span></div>
        </div>
      </section>

      <section className="section section-wrap" id="skills">
        <div className="section-heading"><p className="eyebrow">02 / TECHNICAL EXPERTISE</p><h2>Tools for turning<br /><em>ideas into reality.</em></h2></div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return <motion.article className="skill-card" key={group.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="skill-card-top"><span>0{index + 1}</span><Icon size={21} /></div>
              <h3>{group.title}</h3>
              <div className="skill-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.article>;
          })}
        </div>
      </section>

      {/* Project list preserves all seven entries from the current portfolio. */}
      <section className="section section-wrap projects-section" id="projects">
        <div className="section-heading project-heading"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects with<br /><em>purpose.</em></h2></div><p className="project-intro">A selection of software and AI-focused work exploring real-world problems, useful workflows and thoughtful product experiences.</p></div>
        <div className="filter-row">
          {["ALL", "AI", "HEALTH", "BUSINESS", "MOBILITY"].map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}
          <span className="project-count">{String(filteredProjects.length).padStart(2, "0")} PROJECTS</span>
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project) => <motion.article layout key={project.number} className={`project-card ${project.color}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .4 }}>
            <div className="project-card-head"><span>{project.number} / {project.tag}</span><span className="project-status">{project.status}</span></div>
            <div className="project-visual"><div className="visual-grid" /><div className="visual-symbol">{project.number === "01" ? <BrainCircuit /> : project.number === "02" ? <ArrowUpRight /> : project.number === "06" ? <Database /> : <Code2 />}</div><span className="visual-caption">FM / PROJECT {project.number}</span></div>
            <div className="project-card-body"><p className="project-kicker">{project.title}</p><h3>{project.subtitle}</h3><p className="project-description">{project.description}</p>
              <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="project-card-foot"><span>CASE STUDY · {project.number}</span><span className="project-arrow"><ArrowUpRight size={18} /></span></div>
            </div>
          </motion.article>)}
        </div>
        <p className="project-note">Project links and detailed case studies can be connected here once the public repositories and demos are confirmed.</p>
      </section>

      <section className="section section-wrap journey-section" id="journey">
        <div className="section-heading"><p className="eyebrow">04 / MY BACKGROUND</p><h2>Learning never<br /><em>stops.</em></h2></div>
        <div className="timeline">
          <div className="timeline-item"><span className="timeline-date">EDUCATION</span><div><h3>Computer Science</h3><p>Building a foundation across programming, databases, software development and artificial intelligence.</p></div><span className="timeline-mark">01</span></div>
          <div className="timeline-item"><span className="timeline-date">CONTINUOUS LEARNING</span><div><h3>Applied AI Development</h3><p>Learning through hands-on projects in machine learning, generative AI, automation and backend engineering.</p></div><span className="timeline-mark">02</span></div>
          <div className="timeline-item"><span className="timeline-date">2026 — PRESENT</span><div><h3>AI & Backend Development</h3><p>Building practical applications and exploring scalable APIs, intelligent workflows and product-focused engineering.</p></div><span className="timeline-mark">03</span></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div><p className="eyebrow">05 / AVAILABLE FOR COLLABORATION</p><h2>Have an idea?<br /><em>Let&apos;s build it.</em></h2><p className="contact-copy">Have a project, opportunity or collaboration in mind? I&apos;d be glad to hear about it.</p></div>
          <div className="contact-links">
            <a href="mailto:hello@example.com" className="contact-link"><span><Mail size={19} /> EMAIL ME</span><ArrowUpRight /></a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="contact-link"><span><Github size={19} /> GITHUB</span><ArrowUpRight /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="contact-link"><span><Linkedin size={19} /> LINKEDIN</span><ArrowUpRight /></a>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">FM</span><span>FAISAL<span className="brand-dot">.</span></span></a><p>Designed & built with curiosity. © 2026 Faisal Majeed.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
