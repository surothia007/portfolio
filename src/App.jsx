import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal, Code2, Cloud, Users2, GitBranch, Award, Trophy,
  Send, Mail, ChevronDown, ChevronUp, CheckCircle2,
  ArrowRight, Layers, MapPin, Menu, X, Sparkles, Shield
} from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

/* ---------------------------------------------------------
   DATA — Core Engineering + DevSecOps & AI Focus
--------------------------------------------------------- */

const NAME = 'Ashutosh Surothia';
const LOCATION = 'Pune, India';

const ROLES = [
  'Software Engineer',
  'Cloud DevSecOps Advocate',
  'GenAI Integration Specialist',
  '2x Hackathon Winner',
];

const BOOT_LINES = [
  '$ whoami',
  `> ${NAME} — Software Engineer`,
  '$ cat current_role.log',
  '> Software Engineer @ Ernst & Young',
  '$ ./init_portfolio.sh --mode=core_engineering',
  '> Mounting Secure Microservices, Cloud Infrastructure, GenAI ... done',
  '> Status: READY',
];

const STATS = [
  { value: '3.5+', label: 'Years Experience' },
  { value: '15%', label: 'Processing Efficiency Gained' },
  { value: '5,000+', label: 'Users Supported' },
  { value: '2', label: 'Hackathons Won' },
];

const SKILL_CATEGORIES = [
  { id: 'all', label: 'All', icon: Layers },
  { id: 'languages', label: 'Languages', icon: Code2 },
  { id: 'backend', label: 'Backend & Architecture', icon: GitBranch },
  { id: 'cloud', label: 'Cloud & DevSecOps', icon: Cloud },
  { id: 'security', label: 'Cybersecurity', icon: Shield },
  { id: 'genai', label: 'Gen AI', icon: Sparkles },
];

const SKILLS = [
  // Languages
  { name: 'Java', cat: 'languages' },
  { name: 'JavaScript / TypeScript', cat: 'languages' },
  { name: 'SQL', cat: 'languages' },
  { name: 'HTML5 & CSS3', cat: 'languages' },
  // Backend & Architecture
  { name: 'Spring Boot', cat: 'backend' },
  { name: 'Microservices Architecture', cat: 'backend' },
  { name: 'REST APIs', cat: 'backend' },
  { name: 'Hibernate ORM', cat: 'backend' },
  { name: 'System Design', cat: 'backend' },
  { name: 'ReactJS & Angular', cat: 'backend' },
  // Cloud & DevSecOps
  { name: 'AWS', cat: 'cloud' },
  { name: 'GCP & Azure', cat: 'cloud' },
  { name: 'Docker & Kubernetes', cat: 'cloud' },
  { name: 'CI/CD Pipelines', cat: 'cloud' },
  { name: 'Jenkins & GitLab', cat: 'cloud' },
  { name: 'GitHub Actions', cat: 'cloud' },
  // Cybersecurity (Core Engineering Focus)
  { name: 'Secure Code Practices', cat: 'security' },
  { name: 'Spring Security', cat: 'security' },
  { name: 'JWT & OAuth Authentication', cat: 'security' },
  { name: 'SAST / DevSecOps Integration', cat: 'security' },
  { name: 'Enterprise Security Standards', cat: 'security' },
  // Gen AI
  { name: 'Generative AI', cat: 'genai' },
  { name: 'LLM Integration', cat: 'genai' },
  { name: 'Prompt Engineering', cat: 'genai' },
  { name: 'RAG Pipelines', cat: 'genai' },
  { name: 'AI Tools (Copilot, Claude)', cat: 'genai' },
];

const EXPERIENCE = [
  {
    id: 'ey',
    role: 'Software Engineer',
    company: 'Ernst & Young (EY)',
    location: 'Pune',
    period: 'Jan 2026 — Present',
    branch: 'main',
    bullets: [
      'Spearheaded the design and implementation of secure Java financial solutions, improving processing efficiency by 15% and supporting critical client-facing systems.',
      'Streamlined development and deployment cycles by integrating Cloud DevSecOps practices, Docker, and secure CI/CD pipelines into the enterprise architecture.',
      'Leveraged GenAI integration and intelligent orchestration tools to optimize backend workflows and accelerate feature delivery.',
      'Optimized codebases through rigorous security testing and refactoring, reducing system latency by 10% and enhancing performance for 5,000+ users.',
      'Ensured strict adherence to enterprise architecture, data privacy, and security standards through active participation in technical design reviews.',
    ],
  },
  {
    id: 'tcs',
    role: 'Java Developer',
    company: 'Tata Consultancy Services (TCS)',
    location: 'Pune',
    period: 'May 2023 — Jan 2026',
    branch: 'release/tcs',
    bullets: [
      'Engineered robust Java-based backend solutions, driving a 15% increase in application performance for enterprise clients while maintaining strict security protocols.',
      'Orchestrated seamless, secure third-party API integrations for enterprise platforms, boosting functionality and data accuracy by 20%.',
      'Optimized critical backend processes, reducing system latency by 20% and significantly enhancing user experience under high concurrency.',
      'Supported application modernization by integrating new technologies, improving architectures, and proactively reducing technical debt.',
      'Refactored existing codebases and implemented best practices, improving code maintainability by 10% and decreasing bug resolution time.',
      'Collaborated with a 5-engineer cross-functional team to deliver scalable software modules, consistently meeting project deadlines and budgets.',
    ],
  },
];

const PROJECTS = [
  {
    title: 'NPCI Hackathon 2026',
    tag: 'Winner',
    icon: Trophy,
    desc: 'Won the 2026 NPCI Hackathon, building a solution aimed at real-world challenges in India’s digital payments and financial infrastructure. The project involved designing a secure, scalable, and user-friendly application that leveraged cutting-edge technologies to enhance transaction efficiency and accessibility.',
  },
  {
    title: 'Pune Verse Hackathon',
    tag: 'Third Place',
    icon: Trophy,
    desc: 'Developed and deployed a scalable AI-driven enterprise solution integrated with AWS cloud services to solve real-world urban data challenges translating complex business needs into a technical roadmap under tight deadlines. The project showcased innovative use of microservices architecture, ensuring high availability and performance under concurrent user loads.',
  },
  {
    title: 'High-Concurrency Systems',
    tag: 'Hackathon Build',
    icon: GitBranch,
    desc: 'Built microservices-based applications during competitive hackathons capable of handling heavy enterprise workloads and concurrent data processing designed for scalability and resilience. Implemented robust error handling, logging, and monitoring to ensure system reliability and maintainability under high traffic conditions.',
  },
];

const CERTIFICATIONS = [
  { title: 'AWS Certified Developer', issuer: 'Amazon Web Services' },
  { title: 'CI/CD using AWS & GCP', issuer: 'Microsoft GitHub' },
  { title: 'Agile & Jira Fundamentals', issuer: 'Atlassian' },
  { title: 'MySQL & BFSI Domain Certification', issuer: '' },
  { title: 'GitHub Copilot Professional GH-300', issuer: 'Microsoft' },
  { title: 'AI Engineering Badge', issuer: 'EY' },
  { title: 'Cybersecurity Badge', issuer: 'EY' },
];

const NAV_ITEMS = [
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

/* ---------------------------------------------------------
   HOOKS
--------------------------------------------------------- */

function useBootSequence(lines, speed = 26, lineDelay = 320) {
  const [renderedLines, setRenderedLines] = useState([]);
  const [typingIndex, setTypingIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typingIndex >= lines.length) {
      setDone(true);
      return;
    }
    const currentLine = lines[typingIndex];
    if (charIndex < currentLine.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setRenderedLines((prev) => [...prev, currentLine]);
      setTypingIndex((i) => i + 1);
      setCharIndex(0);
    }, lineDelay);
    return () => clearTimeout(t);
  }, [charIndex, typingIndex, lines, speed, lineDelay]);

  const currentPartial = typingIndex < lines.length ? lines[typingIndex].slice(0, charIndex) : '';
  return { renderedLines, currentPartial, done };
}

function useTypewriterLoop(words, { typeSpeed = 65, deleteSpeed = 35, pause = 1500 } = {}) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;
    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
    } else {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, words, typeSpeed, deleteSpeed, pause, wordIndex]);

  return text;
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/* ---------------------------------------------------------
   ISOLATED HERO COMPONENT 
--------------------------------------------------------- */

function HeroSection() {
  const { renderedLines, currentPartial, done } = useBootSequence(BOOT_LINES);
  const roleText = useTypewriterLoop(done ? ROLES : ['']);

  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="eyebrow"><span className="pulse-dot" />System Online</div>

        <div className="terminal">
          <div className="terminal-header">
            <span className="terminal-dot red" />
            <span className="terminal-dot amber" />
            <span className="terminal-dot green" />
            <span className="terminal-title">portfolio.sh</span>
          </div>
          <div className="terminal-body">
            {renderedLines.map((line, i) => (
              <div key={i} className={`term-line ${line.startsWith('$') ? 'cmd' : 'out'}`}>{line}</div>
            ))}
            {!done && (
              <div className={`term-line ${currentPartial.startsWith('$') ? 'cmd' : 'out'}`}>
                {currentPartial}<span className="cursor" />
              </div>
            )}
          </div>
        </div>

        <h1 className="hero-headline">
          Building secure, highly-concurrent enterprise systems.
        </h1>
        <div className="hero-role">{done ? roleText : ''}<span className="cursor" /></div>
        <p className="hero-sub" style={{ marginTop: 18 }}>
          Software Engineer specializing in robust Java microservices, Cloud DevSecOps, and GenAI integration — ensuring scale without compromising security.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => scrollTo('experience')}>
            View Experience <ArrowRight size={14} />
          </button>
          <button className="btn btn-ghost" onClick={() => scrollTo('contact')}>
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------
   MAIN COMPONENT
--------------------------------------------------------- */

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expanded, setExpanded] = useState(new Set());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitState, setSubmitState] = useState('idle');

  useEffect(() => {
    // Check if we are NOT on localhost
    const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';

    if (isProduction) {
      // 1. Disable Right-Click
      const handleContextMenu = (e) => e.preventDefault();
      document.addEventListener('contextmenu', handleContextMenu);

      // 2. Disable Keyboard Shortcuts
      const handleKeyDown = (e) => {
        // Prevent F12
        if (e.key === 'F12') {
          e.preventDefault();
        }
        // Prevent Ctrl+Shift+I (Inspect) / Cmd+Opt+I (Mac)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
          e.preventDefault();
        }
        // Prevent Ctrl+Shift+J (Console) / Cmd+Opt+J (Mac)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
          e.preventDefault();
        }
        // Prevent Ctrl+Shift+C (Element Selector) / Cmd+Opt+C (Mac)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
          e.preventDefault();
        }
        // Prevent Ctrl+U (View Source) / Cmd+Opt+U (Mac)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'U' || e.key === 'u')) {
          e.preventDefault();
        }
      };
      document.addEventListener('keydown', handleKeyDown);

      // Cleanup function
      return () => {
        document.removeEventListener('contextmenu', handleContextMenu);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, []);

  const toggleExpand = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollTo(id);
  };

  const filteredSkills = activeFilter === 'all' ? SKILLS : SKILLS.filter((s) => s.cat === activeFilter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitState('deploying');
    try {
      const response = await fetch('https://formsubmit.co/ajax/iamashu619@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New Portfolio Message from ${form.name}`,
          _template: 'box' 
        })
      });
      if (response.ok) {
        setSubmitState('done');
        setForm({ name: '', email: '', message: '' });
      } else {
        setSubmitState('error');
      }
    } catch (err) {
      setSubmitState('error');
    }
  };

  return (
    <div className="portfolio-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        
        body, html {
          margin: 0;
          padding: 0;
          width: 100%;
          overflow-x: hidden; 
        }
          
        .portfolio-root {
          --bg: #10132A;
          --bg-panel: #171B3A;
          --bg-panel-alt: #1E2347;
          --border: #2B3160;
          --text-primary: #F1F0EC;
          --text-secondary: #A6ACD6;
          --text-muted: #6C72A0;
          --accent-amber: #F5A623;
          --accent-mint: #4ECDC4;
          --accent-coral: #FF6B6B;

          --font-display: 'Space Grotesk', sans-serif;
          --font-body: 'IBM Plex Sans', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;

          background: var(--bg);
          color: var(--text-primary);
          font-family: var(--font-body);
          line-height: 1.55;
          position: relative;
          overflow-x: hidden;
          width: 100%; 
        }

        .portfolio-root * { box-sizing: border-box; }
        .portfolio-root a { color: inherit; text-decoration: none; }
        .portfolio-root button { font-family: inherit; cursor: pointer; }

        .bg-glow {
          position: absolute;
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          height: 500px;
          background: radial-gradient(circle, rgba(245,166,35,0.10) 0%, rgba(78,205,196,0.06) 45%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .nav-inner, .stats-bar, .section-inner, .footer-inner {
          width: 100%;
          max-width: 100%; 
          padding-left: clamp(16px, 5vw, 60px);
          padding-right: clamp(16px, 5vw, 60px);
          margin: 0 auto;
        }

        /* NAV */
        .navbar {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(16,19,42,0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          padding-bottom: 16px;
        }
        .nav-logo { font-family: var(--font-mono); font-weight: 500; font-size: 15px; display: flex; align-items: center; gap: 8px; color: var(--text-primary); }
        .nav-logo .dot { color: var(--accent-mint); }
        .nav-links { display: flex; gap: 28px; align-items: center; }
        .nav-link { font-family: var(--font-mono); font-size: 13px; color: var(--text-secondary); transition: color 0.2s ease; background: none; border: none; }
        .nav-link:hover { color: var(--accent-amber); }
        .mobile-toggle { display: none; background: none; border: none; color: var(--text-primary); }
        .mobile-menu { display: none; flex-direction: column; gap: 4px; padding: 8px 24px 18px; border-bottom: 1px solid var(--border); background: rgba(16,19,42,0.97); }
        .mobile-menu.open { display: flex; }
        .mobile-menu .nav-link { text-align: left; padding: 10px 0; }

        @media (max-width: 720px) {
          .nav-links { display: none; }
          .mobile-toggle { display: block; }
        }

        /* HERO */
        .hero { position: relative; padding: 88px 0 64px; z-index: 1; }
        .hero-inner { 
          width: 100%; 
          max-width: 1400px; 
          margin: 0 auto; 
          text-align: center; 
          padding-left: clamp(16px, 5vw, 60px);
          padding-right: clamp(16px, 5vw, 60px);
        }
        .eyebrow { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent-mint); display: inline-flex; align-items: center; gap: 8px; margin-bottom: 28px; }
        .eyebrow .pulse-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent-mint); box-shadow: 0 0 0 0 rgba(78,205,196,0.6); animation: pulse 2s infinite; }
        @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(78,205,196,0.5); } 70% { box-shadow: 0 0 0 8px rgba(78,205,196,0); } 100% { box-shadow: 0 0 0 0 rgba(78,205,196,0); } }

        .terminal { text-align: left; background: var(--bg-panel); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; box-shadow: 0 30px 60px -30px rgba(0,0,0,0.6); margin-bottom: 32px; width: 100%; }
        .terminal-header { display: flex; align-items: center; gap: 8px; padding: 12px 16px; background: var(--bg-panel-alt); border-bottom: 1px solid var(--border); }
        .terminal-dot { width: 10px; height: 10px; border-radius: 50%; }
        .terminal-dot.red { background: #FF6B6B; }
        .terminal-dot.amber { background: #F5A623; }
        .terminal-dot.green { background: #4ECDC4; }
        .terminal-title { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); margin-left: 6px; }
        .terminal-body { padding: 20px 22px 24px; font-family: var(--font-mono); font-size: 13.5px; min-height: 190px; }
        .term-line { margin-bottom: 7px; white-space: pre-wrap; word-break: break-word; }
        .term-line.cmd { color: var(--text-secondary); }
        .term-line.out { color: var(--accent-mint); }
        .cursor { display: inline-block; width: 7px; height: 15px; background: var(--accent-amber); margin-left: 3px; animation: blink 1s steps(1) infinite; vertical-align: text-bottom; }
        @keyframes blink { 50% { opacity: 0; } }

        .hero-headline { font-family: var(--font-display); font-weight: 700; font-size: clamp(28px, 5vw, 42px); line-height: 1.15; margin: 0 0 14px; }
        .hero-role { font-family: var(--font-mono); color: var(--accent-amber); display: inline-block; min-height: 1.2em; }
        .hero-sub { color: var(--text-secondary); font-size: 16px; max-width: 600px; margin: 0 auto 32px; }
        .hero-cta { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
        .btn { font-family: var(--font-mono); font-size: 13.5px; padding: 12px 22px; border-radius: 7px; border: 1px solid var(--border); display: inline-flex; align-items: center; gap: 8px; transition: all 0.2s ease; }
        .btn-primary { background: var(--accent-amber); color: #1A1200; border-color: var(--accent-amber); font-weight: 600; }
        .btn-primary:hover { background: #ffb946; }
        .btn-ghost { color: var(--text-primary); background: transparent; }
        .btn-ghost:hover { border-color: var(--accent-mint); color: var(--accent-mint); }

        /* STATS */
        .stats-bar {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
          gap: 16px;
          padding-bottom: 72px;
        }
        .stat-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 10px; padding: 20px 16px; text-align: center; }
        .stat-value { font-family: var(--font-display); font-size: 26px; font-weight: 700; color: var(--accent-mint); }
        .stat-label { font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); margin-top: 6px; letter-spacing: 0.03em; }

        /* SECTION SHELL */
        .section { padding: 84px 0; position: relative; z-index: 1; }
        .section-eyebrow { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent-amber); margin-bottom: 10px; }
        .section-title { font-family: var(--font-display); font-size: clamp(24px, 3.4vw, 32px); font-weight: 700; margin: 0 0 40px; }

        .reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .reveal-visible { opacity: 1; transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) { .reveal { transition: none; opacity: 1; transform: none; } }

        /* SKILLS */
        .skills-filters { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 28px; }
        .filter-chip { font-family: var(--font-mono); font-size: 12.5px; padding: 8px 14px; border-radius: 20px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s ease; }
        .filter-chip.active { background: var(--accent-mint); color: #08211F; border-color: var(--accent-mint); font-weight: 600; }
        .filter-chip:hover:not(.active) { border-color: var(--accent-mint); color: var(--accent-mint); }
        .skills-grid { display: flex; flex-wrap: wrap; gap: 10px; }
        .skill-tag { font-family: var(--font-mono); font-size: 12.5px; padding: 9px 14px; border-radius: 7px; background: var(--bg-panel); border: 1px solid var(--border); color: var(--text-primary); }

        /* EXPERIENCE */
        .exp-list { display: flex; flex-direction: column; gap: 20px; width: 100%; }
        .exp-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 24px 26px; width: 100%; }
        .exp-header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; align-items: flex-start; margin-bottom: 6px; }
        .exp-role { font-family: var(--font-display); font-size: 19px; font-weight: 700; }
        .exp-company { color: var(--accent-amber); font-size: 14.5px; margin-top: 2px; }
        .exp-meta { display: flex; align-items: center; gap: 6px; color: var(--text-muted); font-size: 12.5px; font-family: var(--font-mono); white-space: nowrap; }
        .branch-tag { font-family: var(--font-mono); font-size: 11px; color: var(--accent-mint); background: rgba(78,205,196,0.08); border: 1px solid rgba(78,205,196,0.3); border-radius: 5px; padding: 3px 8px; display: inline-flex; align-items: center; gap: 5px; margin-top: 8px; }
        .exp-bullets { margin: 16px 0 0; padding: 0; color: var(--text-secondary); font-size: 14.5px; display: flex; flex-direction: column; gap: 10px; }
        .exp-bullet-item { position: relative; padding-left: 22px; line-height: 1.5; }
        .bullet-dot { position: absolute; left: 0; top: 8px; width: 7px; height: 7px; border-radius: 50%; background: var(--accent-mint); box-shadow: 0 0 8px rgba(78, 205, 196, 0.5); }
        .exp-toggle { margin-top: 14px; background: none; border: none; color: var(--accent-mint); font-family: var(--font-mono); font-size: 12.5px; display: inline-flex; align-items: center; gap: 5px; padding: 0; }
        .exp-toggle:hover { color: var(--accent-amber); }

        /* PROJECTS */
        .projects-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); 
          gap: 18px; 
        }
        .project-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 24px; display: flex; flex-direction: column; gap: 12px; }
        .project-icon-wrap { width: 38px; height: 38px; border-radius: 8px; background: rgba(245,166,35,0.1); display: flex; align-items: center; justify-content: center; color: var(--accent-amber); }
        .project-tag { font-family: var(--font-mono); font-size: 11px; color: var(--accent-coral); text-transform: uppercase; letter-spacing: 0.05em; }
        .project-title { font-family: var(--font-display); font-weight: 700; font-size: 17px; }
        .project-desc { color: var(--text-secondary); font-size: 13.5px; }

        /* CERTIFICATIONS */
        .certs-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); 
          gap: 14px; 
        }
        .cert-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 10px; padding: 18px; display: flex; gap: 12px; align-items: flex-start; }
        .cert-icon { color: var(--accent-mint); flex-shrink: 0; margin-top: 2px; }
        .cert-title { font-size: 14px; font-weight: 600; }
        .cert-issuer { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-muted); margin-top: 3px; }

        /* CONTACT */
        .contact-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 350px), 1fr)); 
          gap: 40px; 
        }
        .contact-item { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; color: var(--text-secondary); font-size: 14.5px; word-break: break-all; }
        a.contact-item { text-decoration: none; color: var(--text-secondary); transition: color 0.2s; }
        a.contact-item:hover { color: var(--accent-amber); }
        .contact-item .icon-wrap { width: 36px; height: 36px; border-radius: 8px; background: var(--bg-panel); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--accent-amber); flex-shrink: 0; }
        .form-group { margin-bottom: 16px; }
        .form-label { display: block; font-family: var(--font-mono); font-size: 11.5px; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em; }
        .form-input, .form-textarea { width: 100%; background: var(--bg-panel); border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; color: var(--text-primary); font-family: var(--font-body); font-size: 14px; outline: none; transition: border-color 0.2s ease; }
        .form-input:focus, .form-textarea:focus { border-color: var(--accent-mint); }
        .form-textarea { resize: vertical; min-height: 110px; }
        .submit-btn { width: 100%; justify-content: center; margin-top: 4px; }
        .submit-note { font-family: var(--font-mono); font-size: 12.5px; color: var(--accent-mint); margin-top: 12px; display: flex; align-items: center; gap: 6px; }

        /* FOOTER */
        .footer { border-top: 1px solid var(--border); padding: 30px 0; position: relative; z-index: 1; }
        .footer-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
        .footer-text { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); }
        .footer-social { display: flex; gap: 14px; }
        .footer-social a { color: var(--text-muted); transition: color 0.2s ease; }
        .footer-social a:hover { color: var(--accent-mint); }

        :focus-visible { outline: 2px solid var(--accent-mint); outline-offset: 2px; }
      `}</style>

      <div className="bg-glow" />

      {/* NAV */}
      <nav className="navbar">
        <div className="nav-inner">
          <div className="nav-logo">
            <Terminal size={16} />
            {NAME.split(' ').map((n) => n[0]).join('')}<span className="dot">.</span>folio
          </div>
          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <button key={item.id} className="nav-link" onClick={() => handleNavClick(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <button className="mobile-toggle" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} className="nav-link" onClick={() => handleNavClick(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO SECTION ISOLATED */}
      <HeroSection />

      {/* STATS */}
      <div className="stats-bar">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* SKILLS */}
      <section className="section" id="skills">
        <div className="section-inner">
          <Reveal>
            <div className="section-eyebrow">// stack.json</div>
            <h2 className="section-title">Skills &amp; Tooling</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="skills-filters">
              {SKILL_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    className={`filter-chip ${activeFilter === cat.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(cat.id)}
                  >
                    <Icon size={13} /> {cat.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="skills-grid">
              {filteredSkills.map((s) => (
                <span key={s.name} className="skill-tag">{s.name}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <div className="section-inner">
          <Reveal>
            <div className="section-eyebrow">// deploy.log</div>
            <h2 className="section-title">Experience</h2>
          </Reveal>
          <div className="exp-list">
            {EXPERIENCE.map((job, i) => {
              const isOpen = expanded.has(job.id);
              const visibleBullets = isOpen ? job.bullets : job.bullets.slice(0, 2);
              return (
                <Reveal key={job.id} delay={i * 100}>
                  <div className="exp-card">
                    <div className="exp-header">
                      <div>
                        <div className="exp-role">{job.role}</div>
                        <div className="exp-company">{job.company}</div>
                      </div>
                      <div className="exp-meta">
                        <MapPin size={12} /> {job.location} &nbsp;·&nbsp; {job.period}
                      </div>
                    </div>
                    <div className="branch-tag"><GitBranch size={11} /> {job.branch}</div>
                    <div className="exp-bullets">
                      {visibleBullets.map((b, bi) => (
                        <Reveal key={bi} delay={bi * 100}>
                          <div className="exp-bullet-item">
                            <span className="bullet-dot" />
                            <span>{b}</span>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                    {job.bullets.length > 2 && (
                      <button className="exp-toggle" onClick={() => toggleExpand(job.id)}>
                        {isOpen ? <>Collapse log <ChevronUp size={14} /></> : <>Show full log ({job.bullets.length - 2} more) <ChevronDown size={14} /></>}
                      </button>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="section-inner">
          <Reveal>
            <div className="section-eyebrow">// builds</div>
            <h2 className="section-title">Projects &amp; Hackathons</h2>
          </Reveal>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 90}>
                  <div className="project-card">
                    <div className="project-icon-wrap"><Icon size={18} /></div>
                    <div className="project-tag">{p.tag}</div>
                    <div className="project-title">{p.title}</div>
                    <div className="project-desc">{p.desc}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section" id="certifications">
        <div className="section-inner">
          <Reveal>
            <div className="section-eyebrow">// badges</div>
            <h2 className="section-title">Certifications</h2>
          </Reveal>
          <div className="certs-grid">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <div className="cert-card">
                  <Award size={18} className="cert-icon" />
                  <div>
                    <div className="cert-title">{c.title}</div>
                    {c.issuer && <div className="cert-issuer">{c.issuer}</div>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="section-inner">
          <Reveal>
            <div className="section-eyebrow">// send_message.sh</div>
            <h2 className="section-title">Let's Talk</h2>
          </Reveal>
          <div className="contact-grid">
            <Reveal delay={60}>
              <div>
                <p className="hero-sub" style={{ margin: '0 0 24px', textAlign: 'left' }}>
                  Open to full-time opportunities where I can apply my expertise in Core Backend Engineering, secure Cloud DevSecOps, and AI integration. Reach out directly or drop a message.
                </p>
                <a className="contact-item" href="mailto:iamashu619@gmail.com">
                  <span className="icon-wrap"><Mail size={16} /></span>
                  iamashu619@gmail.com
                </a>
                <a className="contact-item" href="https://linkedin.com/in/ashutosh-surothia/" target="_blank" rel="noopener noreferrer">
                  <span className="icon-wrap"><Linkedin size={16} /></span>
                  linkedin.com/in/ashutosh-surothia/
                </a>
                <a className="contact-item" href="https://github.com/surothia007" target="_blank" rel="noopener noreferrer">
                  <span className="icon-wrap"><Github size={16} /></span>
                  github.com/surothia007
                </a>
                <div className="contact-item">
                  <span className="icon-wrap"><MapPin size={16} /></span>
                  {LOCATION}
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    className="form-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-input"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@company.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-textarea"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Let's talk about..."
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary submit-btn" disabled={submitState === 'deploying'}>
                  {submitState === 'idle' && <>Deploy Message <Send size={14} /></>}
                  {submitState === 'deploying' && <>Deploying...</>}
                  {submitState === 'done' && <>Deployed <CheckCircle2 size={14} /></>}
                  {submitState === 'error' && <>Failed — Try Again</>}
                </button>
                {submitState === 'done' && (
                  <div className="submit-note"><CheckCircle2 size={13} /> Message sent — I'll get back to you shortly.</div>
                )}
                {submitState === 'error' && (
                  <div className="submit-note" style={{ color: 'var(--accent-coral)' }}>Something went wrong. Please email me directly.</div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-text">© 2026 {NAME} — built with React</span>
          <div className="footer-social">
            <a href="https://github.com/surothia007" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={16} /></a>
            <a href="https://linkedin.com/in/ashutosh-surothia/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            <a href="mailto:iamashu619@gmail.com" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}