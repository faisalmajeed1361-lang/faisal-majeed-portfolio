'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Moon, Sun, Download,
  Code2, BrainCircuit, Smartphone, Database, Sparkles, ExternalLink, ChevronLeft, ChevronRight, MessageCircle, Award, FileText, ShieldCheck
} from 'lucide-react';

// Portfolio data is kept in one place so project details and links are easy to update.
const projects = [
  { name: 'DoctorLive', type: 'Healthcare Platform', description: 'A doctor appointment and telemedicine platform concept with doctor discovery, availability, appointment tokens and patient workflows.', stack: 'Django · Python · REST API · PostgreSQL', icon: '✚' },
  { name: 'RouteWise AI', type: 'Smart Travel & Trip Planning', description: 'A trip planning application that estimates fuel requirements and travel costs using vehicle type, fuel type and trip distance.', stack: 'Flutter · Django · Python · REST API', icon: '⌁' },
  { name: 'LifeXP', type: 'Gamified Productivity App', description: 'A productivity RPG inspired by game quest systems, with daily quests, XP, rewards, reminders, profile progress and stats.', stack: 'Flutter · Dart · Hive · Local Notifications', icon: '⚔' },
  { name: 'AI Learning Management System', type: 'AI Education Concept', description: 'An AI-focused learning platform concept designed to support structured learning experiences and smarter educational workflows.', stack: 'AI · Python · Web Development', icon: '✳' },
  { name: 'RRVDXB AI Backend', type: 'AI Backend Project', description: 'An AI-oriented backend project included in the portfolio; add the final feature summary and repository link when confirmed.', stack: 'Python · Backend Development · AI', icon: '◈' },
  { name: 'A.D Bhai POS', type: 'Restaurant Point of Sale', description: 'A restaurant POS system covering billing, order handling, kitchen workflows, receipts and sales reporting.', stack: 'Flutter · Dart · Hive · PDF/Printing', icon: '▦' },
  { name: 'AI Aftercare Assistant', type: 'AI Assistant Concept', description: 'An AI assistant project concept focused on supporting aftercare workflows. Add verified functionality and demo links before publishing.', stack: 'AI · Python · Application Development', icon: '✦' },
];

const skills = [
  { title: 'Languages', detail: 'Python · SQL · Node.js', icon: Code2 },
  { title: 'AI & Data', detail: 'Machine Learning · Deep Learning · NLP · EDA · ETL · LLM · Prompt Engineering', icon: BrainCircuit },
  { title: 'Frameworks & Databases', detail: 'Django · Flask · FastAPI · Streamlit · PostgreSQL · Next.js · React · TypeScript · REST APIs', icon: Database },
  { title: 'Cloud & Tools', detail: 'Azure · Docker · Git · GitHub · Google Colab · Flutter · Dart · Hive', icon: Smartphone },
  { title: 'Leadership', detail: 'Team Leadership · Problem Solving · Communication', icon: Sparkles },
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  // Show the compact FM home shortcut after the visitor starts scrolling.
  const [showScrollLogo, setShowScrollLogo] = useState(false);

  useEffect(() => {
    // Track page scroll and reveal the FM shortcut after a small scroll distance.
    const handleScroll = () => setShowScrollLogo(window.scrollY > 120);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const [filter, setFilter] = useState('All');
  // Track the visible project and slide direction for the animated carousel.
  const [projectIndex, setProjectIndex] = useState(0);
  const [projectDirection, setProjectDirection] = useState(1);
  // Contact form fields and UI status.
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [slideValue, setSlideValue] = useState(0);
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState('');

  // Send the visitor's message to the portfolio owner's email via FormSubmit.
  async function sendContactMessage() {
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setSendStatus('Please complete all fields before sending.');
      setSlideValue(0);
      return;
    }
    setSending(true);
    setSendStatus('');
    try {
      const response = await fetch('https://formsubmit.co/ajax/faisalmajeed1361@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          message: contactMessage.trim(),
          _subject: 'New message from Faisal Majeed Portfolio',
          _template: 'table',
          _captcha: 'false'
        })
      });
      const result = await response.json();
      if (!response.ok || result.success !== 'true') {
        throw new Error('The contact service did not accept the message.');
      }
      setSendStatus('Message sent successfully. Thank you for reaching out!');
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setSlideValue(0);
    } catch {
      setSendStatus('Message could not be sent. Please email faisalmajeed1361@gmail.com directly.');
      setSlideValue(0);
    } finally {
      setSending(false);
    }
  }

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.type)))];
  const visibleProjects = filter === 'All' ? projects : projects.filter((p) => p.type === filter);
  // Navigate through filtered projects and wrap at either end.
  const activeProject = visibleProjects[projectIndex] ?? visibleProjects[0];
  const changeProject = (direction: number) => {
    if (!visibleProjects.length) return;
    setProjectDirection(direction);
    setProjectIndex((current) => (current + direction + visibleProjects.length) % visibleProjects.length);
  };
  const changeFilter = (category: string) => {
    setFilter(category);
    setProjectIndex(0);
  };

  return (
    <main className={dark ? 'site dark' : 'site light'}>
      {/* Decorative animated background layers stay behind all portfolio content. */}
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-orb ambient-orb-one" />
        <span className="ambient-orb ambient-orb-two" />
        <span className="ambient-orb ambient-orb-three" />
        <span className="ambient-grid" />
      </div>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home"><span className="brand-mark">FM</span><span>FAISAL<span className="accent">.</span></span></a>
          {showScrollLogo && <a className="scroll-fm-mark" href="#home" aria-label="Back to top" title="Back to top">FM</a>}
          <div className={`nav-links ${menu ? 'show' : ''}`}>
            {['About', 'Skills', 'Projects', 'Experience', 'Certificates'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenu(false)}>{item}</a>)}
            <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
            <span className="resume-nav-group"><a className="resume-nav-link" href="/resume.pdf" target="_blank" rel="noreferrer" onClick={() => setMenu(false)}>Resume</a><a className="resume-download-icon" href="/resume.pdf" download="Faisal-Majeed-CV.pdf" aria-label="Download resume"><Download size={14}/></a></span>
          </div>
          <div className="nav-actions">
            <button className="icon-btn" aria-label="Toggle color theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16}/></a>
            <button className="icon-btn mobile-menu" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
          </div>
        </nav>
      </header>

      <section id="home" className="hero container">
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</motion.div>
          <motion.h1 className="hero-title" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}>Hi, I&apos;m<br/><span className="gradient-text hero-name">Faisal Majeed.</span></motion.h1>
          <p className="hero-sub"><strong className="hero-role">A Data Scientist and AI/ML Developer</strong> and software builder focused on turning ideas into practical digital products across AI, web and mobile.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href="#contact">Get in touch <Mail size={16}/></a></div>
          <div className="social-row"><a href="https://github.com/faisalmajeed1361-lang" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span className="location">Pakistan · Open to remote work</span></div>
        </div>
        <motion.div className="hero-art editorial-hero-art" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:'easeOut'}}>
          {/* Editorial portrait stage replaces the previous 3D cube composition. */}
          <div className="portrait-backdrop" aria-hidden="true"><span>FM</span></div>
          <div className="portrait-frame">
            <img className="avatar profile-photo" src="/profile.jpg" alt="Faisal Majeed profile photo" />
            <div className="portrait-frame-bottom"><strong>FAISAL<br/>MAJEED<span>.</span></strong><strong className="portrait-disciplines">DATA SCIENCE<br/>AI &amp; SOFTWARE</strong></div>
          </div>
          <div className="portrait-stamp"><span>IDEAS</span><strong>→</strong><span>INTO<br/>REALITY</span></div>
          <div className="portrait-side-note">BUILDING WHAT&apos;S NEXT · PAKISTAN</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="section container">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="section-heading"><h2>Curiosity into <span className="gradient-text">creation.</span></h2><p>I enjoy solving real problems with thoughtful engineering and clean, usable interfaces.</p></div>
        <div className="about-grid"><div className="about-main"><p className="large-copy">I&apos;m a developer who enjoys working across the stack — from backend logic and data to polished frontend experiences and mobile applications.</p><p>My projects explore practical use cases in healthcare, productivity, travel, restaurant operations and AI-assisted experiences. I value learning by building, iterating and shipping working products.</p></div><div className="stat-grid"><div className="stat"><strong>07</strong><span>Portfolio projects</span></div><div className="stat"><strong>04</strong><span>Core focus areas</span></div><div className="stat"><strong>∞</strong><span>Ideas to explore</span></div><div className="stat"><strong>01</strong><span>Build mindset</span></div></div></div>
      </section>

      <section id="skills" className="section section-muted"><div className="container"><div className="section-kicker">02 / Skills</div><div className="section-heading"><h2>Tools for turning ideas<br/>into <span className="gradient-text">real products.</span></h2><p>A practical toolkit across software development and AI experimentation.</p></div><div className="skill-grid">{skills.map(({title,detail,icon:Icon})=><article className="skill-card" key={title}><div className="skill-icon"><Icon size={22}/></div><h3>{title}</h3><div className="skill-tags">{detail.split(" · ").map((skill)=><span className="skill-tag" key={skill}>{skill}</span>)}</div></article>)}</div></div></section>

      {/* Academic history is displayed below Skills in a responsive education timeline. */}
      <section id="education" className="section container">
        <div className="section-heading">
          <div>
            <h2>Academic <span className="gradient-text">foundation.</span></h2>
            <p className="education-subtitle">Education and learning milestones.</p>
          </div>
        </div>
        <div className="education-list">
          <article className="education-item">
            <div className="education-item-top"><span className="education-years">2022 – 2026</span><span className="education-level">BACHELOR&apos;S DEGREE</span></div>
            <h3>Bachelor of Science in Data Science</h3>
            <p className="education-institute">Khawaja Fareed University of Engineering and Information Technology (KFUEIT)</p>
            <span className="education-location">Rahim Yar Khan</span>
          </article>
          <article className="education-item">
            <div className="education-item-top"><span className="education-years">2020 – 2022</span><span className="education-level">INTERMEDIATE</span></div>
            <h3>Intermediate (ICS)</h3>
            <p className="education-institute">Alpine Group of Colleges</p>
            <span className="education-location">Khanpur</span>
          </article>
          <article className="education-item">
            <div className="education-item-top"><span className="education-years">2018 – 2020</span><span className="education-level">MATRICULATION</span></div>
            <h3>Matriculation (Computer Science)</h3>
            <p className="education-institute">Alpine Boys Secondary School</p>
            <span className="education-location">Khanpur</span>
          </article>
        </div>
      </section>

      <section id="projects" className="section container"><div className="section-kicker">03 / PROJECTS</div><div className="section-heading"><div><h2>Projects built with <span className="gradient-text">purpose.</span></h2><p className="selected-work-label">Selected Work</p></div></div><div className="filter-row">{categories.map((c)=><button key={c} onClick={()=>changeFilter(c)} className={`filter ${filter===c?'active':''}`}>{c}</button>)}</div>
      <div className="project-slider">
        <div className="project-slider-stage">
          <div className="project-card project-card-back project-card-back-two" aria-hidden="true"></div>
          <div className="project-card project-card-back project-card-back-one" aria-hidden="true"></div>
          <AnimatePresence mode="wait" initial={false} custom={projectDirection}>
            <motion.article key={activeProject?.name ?? 'empty'} custom={projectDirection} initial={{opacity:0,x:projectDirection*90,rotate:projectDirection*2}} animate={{opacity:1,x:0,rotate:0}} exit={{opacity:0,x:projectDirection*-90,rotate:projectDirection*-2}} transition={{duration:.35,ease:'easeInOut'}} drag="x" dragConstraints={{left:0,right:0}} onDragEnd={(_,info)=>{if(info.offset.x < -80) changeProject(1); else if(info.offset.x > 80) changeProject(-1)}} className="project-card project-card-active">
              <div className="project-top"><span className="project-icon">{activeProject?.icon}</span><span className="project-number">0{projects.findIndex((project)=>project.name===activeProject?.name)+1} / 0{projects.length}</span></div>
              <div className="project-type">{activeProject?.type}</div>
              <h3>{activeProject?.name}</h3>
              <p>{activeProject?.description}</p>
              <div className="stack">{activeProject?.stack}</div>
              <span className="project-note">Project details can be expanded with verified demo and repository links.</span>
            </motion.article>
          </AnimatePresence>
        </div>
        <div className="project-slider-controls">
          <button className="project-arrow" onClick={()=>changeProject(-1)} aria-label="Previous project"><ChevronLeft size={20}/></button>
          <div className="project-dots">{visibleProjects.map((p,i)=><button key={p.name} className={`project-dot ${i===projectIndex?'active':''}`} onClick={()=>{setProjectDirection(i>projectIndex?1:-1);setProjectIndex(i)}} aria-label={`Show ${p.name}`}/>)}</div>
          <button className="project-arrow" onClick={()=>changeProject(1)} aria-label="Next project"><ChevronRight size={20}/></button>
        </div>
        <p className="project-slide-count">{projectIndex+1} of {visibleProjects.length} projects</p>
      </div></section>

      <section id="experience" className="section section-muted"><div className="container"><div className="section-kicker">04 / EXPERIENCE</div><div className="section-heading"><h2>Experience<span className="gradient-text">.</span></h2><p>Hands-on experience gained by designing and building practical projects across AI, web, backend and mobile development.</p></div><div className="skill-grid experience-grid"><article className="skill-card"><div className="skill-icon"><BrainCircuit size={22}/></div><span className="project-type">AI & DATA SCIENCE</span><h3>AI and Machine Learning</h3><p>Explored machine learning through the <strong className="experience-project-name">ECG Analyzer</strong> research prototype and <strong className="experience-project-name">AI Projects</strong>, with an emphasis on data, model experimentation and practical use cases.</p></article><article className="skill-card"><div className="skill-icon"><Code2 size={22}/></div><span className="project-type">WEB & BACKEND</span><h3>Full-Stack Development</h3><p>Built backend and application workflows for <strong className="experience-project-name">DoctorLive</strong> and <strong className="experience-project-name">RouteWise AI</strong>, working with Python, Django, APIs, databases and connected frontend experiences.</p></article><article className="skill-card"><div className="skill-icon"><Smartphone size={22}/></div><span className="project-type">MOBILE & PRODUCTS</span><h3>Application Development</h3><p>Developed practical Flutter applications including <strong className="experience-project-name">LifeXP</strong> and <strong className="experience-project-name">A.D Bhai POS</strong>, focusing on user interfaces, local data, reminders, billing and day-to-day workflows.</p></article></div></div></section>

      <section id="certificates" className="section section-muted certificates-section">
        <div className="container">
          <div className="section-kicker">05 / CERTIFICATES</div>
          <div className="section-heading">
            <div><h2>Proof of <span className="gradient-text">learning.</span></h2><p>Verified internship credentials and supporting documents.</p></div>
          </div>
          <article className="internship-feature">
            <div className="internship-feature-top"><span className="certificate-icon"><Award size={25}/></span><span className="certificate-verified"><ShieldCheck size={14}/> COMPLETED INTERNSHIP</span></div>
            <div className="internship-feature-body">
              <div className="internship-overline">AI DEVELOPER INTERNSHIP</div>
              <h3>TechNexus Virtual University</h3>
              <p className="internship-summary">Successfully completed a two-month AI Developer Internship, gaining practical exposure to Python, Artificial Intelligence, AI applications, backend development, automation and collaborative project work.</p>
              <div className="internship-facts">
                <div><span>INTERNSHIP PERIOD</span><strong>May 01 – Jun 30, 2026</strong></div>
                <div><span>CERTIFICATE DATE</span><strong>July 15, 2026</strong></div>
                <div><span>CERTIFICATE REF</span><strong>0226-079</strong></div>
                <div><span>SUPERVISOR</span><strong>Mr. Maqssod-ul-Hassan</strong></div>
              </div>
              <a className="certificate-primary-link" href="/certificates/Faisal-Majeed-Internship-Certificate.pdf" target="_blank" rel="noreferrer">View internship certificate <ArrowUpRight size={17}/></a>
            </div>
            <div className="internship-feature-watermark" aria-hidden="true">AI</div>
          </article>
          <div className="certificate-documents-heading"><div><span className="internship-overline">DOCUMENTATION</span><h3>Internship records</h3></div><span>03 FILES</span></div>
          <div className="certificate-document-list">
            <a className="certificate-document" href="/certificates/Faisal-Majeed-Internship-Report.pdf" target="_blank" rel="noreferrer"><span className="certificate-document-icon"><FileText size={19}/></span><span className="certificate-document-copy"><strong>Internship Report</strong><small>Four-page report covering objectives, tools, activities, eight-week progress and learning outcomes.</small></span><span className="certificate-view">VIEW <ArrowUpRight size={15}/></span></a>
            <a className="certificate-document" href="/certificates/Faisal-Majeed-Supervisor-Evaluation.pdf" target="_blank" rel="noreferrer"><span className="certificate-document-icon"><ShieldCheck size={19}/></span><span className="certificate-document-copy"><strong>Supervisor Evaluation</strong><small>Completed evaluation with Excellent overall rating and supervisor comments.</small></span><span className="certificate-view">VIEW <ArrowUpRight size={15}/></span></a>
            <a className="certificate-document" href="/certificates/Faisal-Majeed-Internee-Feedback.pdf" target="_blank" rel="noreferrer"><span className="certificate-document-icon"><FileText size={19}/></span><span className="certificate-document-copy"><strong>Internee Feedback Form</strong><small>Completed feedback form documenting the internship learning experience.</small></span><span className="certificate-view">VIEW <ArrowUpRight size={15}/></span></a>
          </div>
        </div>
      </section>

      <section id="contact" className="section container contact-section">
        <div className="section-kicker">06 / CONTACT</div>
        <div className="contact-panel">
          <div>
            <div className="eyebrow"><span className="status-dot"/> OPEN TO COLLABORATION</div>
            <h2 className="contact-message"><span className="contact-message-main">You Bring The Ideas,</span><span className="contact-message-script">I&apos;ll Bring Them To Life Through Code.</span></h2>
            <p>Interested in a project, collaboration or opportunity? Reach out and let&apos;s talk.</p>
            <div className="contact-links">
              <a href="tel:03273298470"><Smartphone/> 03273298470 <ArrowUpRight size={16}/></a>
              <a className="whatsapp-contact" href="https://wa.me/923273298470" target="_blank" rel="noreferrer"><MessageCircle/> WhatsApp <ExternalLink size={15}/></a>
              <a href="mailto:faisalmajeed1361@gmail.com"><Mail/> faisalmajeed1361@gmail.com <ArrowUpRight size={16}/></a>
              <a href="https://github.com/faisalmajeed1361-lang" target="_blank" rel="noreferrer"><Github/> GitHub <ExternalLink size={15}/></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ExternalLink size={15}/></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={(event) => { event.preventDefault(); if (slideValue >= 100 && !sending) void sendContactMessage(); }}>
            <label htmlFor="contact-name">Your Name</label>
            <input id="contact-name" type="text" placeholder="Enter your name" value={contactName} onChange={(event) => setContactName(event.target.value)} required />
            <label htmlFor="contact-email">Your Email</label>
            <input id="contact-email" type="email" placeholder="Enter your email" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} required />
            <label htmlFor="contact-message">Your Message</label>
            <textarea id="contact-message" rows={5} placeholder="Write your message..." value={contactMessage} onChange={(event) => setContactMessage(event.target.value)} required />
            <motion.div className="slide-send" whileHover={{ y: -5, scale: 1.025 }} whileTap={{ scale: 0.99 }} transition={{ type: 'spring', stiffness: 280, damping: 18 }}>
              <div className="slide-label">{sending ? 'Sending message...' : 'Slide to send message'}</div>
              <input aria-label="Slide to send message" type="range" min="0" max="100" value={slideValue} disabled={sending} onChange={(event) => { const nextValue = Number(event.target.value); setSlideValue(nextValue); if (nextValue === 100) void sendContactMessage(); }} />
              <div className="slide-hint"><span>DRAG TO THE RIGHT</span><span>SEND <ArrowUpRight size={13}/></span></div>
            </motion.div>
            {sendStatus && <p className={sendStatus.startsWith('Message sent') ? 'form-status success' : 'form-status'} role="status">{sendStatus}</p>}
          </form>
        </div>
      </section>
      <section className="closing-signature" aria-label="Portfolio signature"><div className="closing-signature-top"><span>THANKS FOR SCROLLING</span><span>DATA SCIENCE · AI · SOFTWARE</span></div><a className="closing-signature-name" href="#home" aria-label="Faisal Majeed — back to top">FAISAL MAJEED<span>.</span></a><div className="closing-signature-bottom"><span>BUILDING IDEAS INTO REALITY</span><a href="#home">BACK TO TOP ↑</a></div></section>
      <footer className="footer container"><a className="brand" href="#home"><span className="brand-mark">FM</span><span>FAISAL<span className="accent">.</span></span></a><span className="footer-credit"><strong>Designed &amp; built with purpose</strong><span className="footer-credit-separator">·</span><span>© {new Date().getFullYear()} Faisal Majeed</span></span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
