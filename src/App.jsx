import React, { useState, useEffect, useRef } from 'react';
import {
  Code2, Cloud, GitBranch, Award, Trophy,
  Send, Mail, ChevronDown, ChevronUp, CheckCircle2,
  ArrowRight, MapPin, Menu, X, Shield, ShieldCheck,
  Lock, GraduationCap, ExternalLink
} from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

/* ---------------------------------------------------------
   DATA — Cybersecurity, AppSec, DevSecOps & Cloud Security
--------------------------------------------------------- */

const NAME = 'Ashutosh Surothia';
const LOCATION = 'Pune, India';
const EMAIL = 'surothia.ashutosh@gmail.com';
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/iamashu619@gmail.com';
const LINKEDIN_URL = 'https://linkedin.com/in/ashutosh-surothia';
const GITHUB_URL = 'https://github.com/surothia007';

const ROLES = [
  'Cybersecurity Engineer | AppSec | DevSecOps | Cloud Security',
  'Cloud Security Professional',
  'Cybersecurity Consultant',
  'Software Engineer',
];

const BOOT_LINES = [
  '$ whoami',
  `> ${NAME} — Cybersecurity Engineer`,
  '$ cat current_role.log',
  '> Cybersecurity Engineer @ Ernst & Young (EY)',
  '$ ./init_portfolio.sh --mode=appsec_devsecops',
  '> Mounting API Security, Cloud Hardening, SIEM/XDR, GenAI Isolation ... done',
  '> Status: READY',
];

const SUMMARY =
  'Cybersecurity Engineer with 3+ years of experience securing financial services and insurance systems. Secured 130+ REST APIs with JWT, IAM policies and encryption, and built SIEM/XDR detection and threat-hunting workflows in Splunk, ArcSight and Cisco XDR. Applies network-aware security controls, cloud hardening with Terraform and Ansible, and identity-based data isolation for generative AI pipelines under GDPR and PCI DSS.';

const STATS = [
  { value: '3+', label: 'Years Experience' },
  { value: '130+', label: 'REST APIs Secured' },
  { value: '$300K/yr', label: 'Est. Cloud Savings' },
  { value: '95%', label: 'Automated Test Coverage' },
];

const COMPLIANCE_STANDARDS = ['PCI DSS', 'GDPR', 'HIPAA'];

const SKILL_DOMAINS = [
  {
    id: 'siem',
    label: 'SIEM, Detection & IR',
    icon: Shield,
    skills: [
      'Vulnerability management',
      'Alert triage',
      'SIEM',
      'Splunk',
      'ArcSight',
      'Cisco XDR',
      'QRadar',
      'EDR/XDR',
      'IDS/IPS',
      'Qualys',
    ],
  },
  {
    id: 'appsec',
    label: 'AppSec & Identity',
    icon: Lock,
    skills: [
      'Secure design reviews',
      'Secure SDLC',
      'Secure code review',
      'API security',
      'Spring Security',
      'Role-based access control (RBAC)',
      'JWT',
      'IAM',
      'SAST',
      'DAST',
      'SCA',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud, IaC & Hardening',
    icon: Cloud,
    skills: [
      'Infrastructure as code (IaC)',
      'Terraform',
      'Ansible',
      'Linux hardening',
      'AWS',
      'Azure',
      'GCP',
      'CI/CD',
    ],
  },
  {
    id: 'eng',
    label: 'Engineering & AI Security',
    icon: Code2,
    skills: [
      'Python',
      'SQL',
      'Automated testing',
      'Java',
      'Spring Boot',
      'RAG & Vector DB Isolation',
      'PCI DSS',
      'GDPR',
      'HIPAA',
    ],
  },
];

const EXPERIENCE = [
  {
    id: 'ey',
    role: 'Cybersecurity Engineer',
    company: 'Ernst & Young (EY)',
    location: 'Pune',
    period: 'January 2026 - Present',
    branch: 'main',
    impact: [
      '+15% RAG Efficiency · -10% Latency',
      '-20% Cloud Deployment Cycles',
      '$300,000/yr Est. Cloud Savings',
    ],
    bullets: [
      'Designed identity-based retrieval and vector database isolation for generative AI pipelines under PCI DSS and GDPR, protecting sensitive data accessed by AI retrieval-augmented generation (RAG) workflows; improved processing efficiency by 15% and reduced latency by 10%.',
      'Hardened microservices across AWS, Azure and Google Cloud (GCP) with Terraform and Ansible, enforcing encryption of service-to-service traffic and reducing deployment cycles by 20%.',
      'Hunted for threats and investigated alerts across SIEM, EDR/XDR and network intrusion detection and prevention systems (IDS/IPS), supporting incident response from detection through containment.',
      'Built Python playbooks in Cisco XDR to automate containment steps during incident response, validating outputs before acting on them.',
      'Redesigned legacy modules to reduce cloud usage by 12%, saving an estimated $300,000 per year.',
    ],
  },
  {
    id: 'tcs',
    role: 'Systems Engineer',
    company: 'Tata Consultancy Services (TCS)',
    location: 'Pune',
    period: 'May 2023 - January 2026',
    branch: 'release/tcs',
    impact: [
      '130+ REST APIs Secured',
      '+25% Release Efficiency (Zero Downtime)',
      '95% Automated Test Coverage',
    ],
    bullets: [
      'Secured 130+ REST APIs handling insurance data with JWT authentication, identity and access management (IAM) policies, and encryption in transit and at rest.',
      'Integrated static and dynamic application security testing (SAST and DAST) and software composition analysis (SCA) into CI/CD pipelines as part of a secure SDLC, improving release efficiency by 25% while maintaining zero downtime.',
      'Remediated vulnerabilities identified by Qualys vulnerability scans, prioritizing by risk, and cut application save and load times by 30%.',
      'Centralized application logging, audit trails and exception handling in Splunk and ArcSight so teams could trace failures and gather evidence for compliance reviews.',
      'Defined security requirements for 20+ microservices to protect customer data under HIPAA and GDPR, including secure design reviews.',
      'Mentored junior engineers on secure code review and test design, helping the team reach 95% automated test coverage.',
      'Implemented role-based access controls for Linux production environments, standardizing privileged account provisioning and reducing unauthorized access risk across insurance application teams.',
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
  {
    title: 'Microsoft Certified: Cloud and AI Security Engineer Associate (SC-500, AZ-500)',
    issuer: 'Microsoft · 2026',
    url: 'https://learn.microsoft.com/api/credentials/share/en-in/ASHUTOSHSUROTHIA-7063/A622E97CB626B918?sharingId=9F73E5313B0D5AB7',
  },
  {
    title: 'Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)',
    issuer: 'Microsoft · 2026',
    url: 'https://learn.microsoft.com/api/credentials/share/en-in/ASHUTOSHSUROTHIA-7063/61374E36A73392A4?sharingId=9F73E5313B0D5AB7',
  },
  {
    title: 'GitHub Copilot (GH-300)',
    issuer: 'GitHub · 2026',
    url: 'https://learn.microsoft.com/api/credentials/share/en-in/ASHUTOSHSUROTHIA-7063/D4DE485728D701D8?sharingId=9F73E5313B0D5AB7',
  },
  { title: 'AWS Certified Developer', issuer: 'Amazon Web Services' },
  { title: 'CI/CD using AWS & GCP', issuer: 'Microsoft GitHub' },
  { title: 'Agile & Jira Fundamentals', issuer: 'Atlassian' },
  { title: 'MySQL & BFSI Domain Certification', issuer: '' },
  { title: 'AI Engineering Badge', issuer: 'EY' },
  { title: 'Cybersecurity Badge', issuer: 'EY' },
];

const AWARDS = [
  { tag: 'First Place', title: 'First place, TCS Secure Coding Challenge', meta: 'TCS · 2025', icon: Trophy },
  { tag: 'Third Place', title: 'Third place, Agent to Model Tuning and Training', meta: '', icon: Award },
];

const EDUCATION = {
  degree: 'Bachelor of Engineering',
  school: 'Padmashree Dr. D. Y. Patil Institute of Technology',
  meta: 'Pune, India · 2022',
  score: 'CGPA: 7.97 / 10',
};

const NAV_ITEMS = [
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

/* ---------------------------------------------------------
   HOOKS
--------------------------------------------------------- */

function useBootSequence(lines, speed = 22, lineDelay = 260) {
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

function useTypewriterLoop(words, { typeSpeed = 55, deleteSpeed = 30, pause = 1800 } = {}) {
  const [text, setText] = useState(words[0] || '');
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
      { threshold: 0.08 }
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
  const roleText = useTypewriterLoop(ROLES);

  return (
    <header className="hero">
      <div className="container">
        <div className="hero-split">
          <div>
            <div className="eyebrow"><span className="pulse-dot" />System Online</div>
            <h1 className="hero-name">{NAME}</h1>
            <div className="hero-role" aria-live="polite">
              <span>{roleText}</span>
              <span className="cursor" aria-hidden="true" />
            </div>
            <p className="hero-sub">{SUMMARY}</p>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={() => scrollTo('experience')}>
                Inspect Deploy Log <ArrowRight size={14} />
              </button>
              <button className="btn btn-ghost" onClick={() => scrollTo('contact')}>
                Get in Touch
              </button>
            </div>
          </div>

          <div className="terminal">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot red" />
                <span className="terminal-dot amber" />
                <span className="terminal-dot green" />
                <span className="terminal-title">portfolio.sh</span>
              </div>
              <span className="terminal-badge">appsec_devsecops</span>
            </div>
            <div className="terminal-body">
              {renderedLines.map((line, i) => (
                <div key={i} className={`term-line ${line.startsWith('$') ? 'cmd' : 'out'}`}>
                  {line}
                </div>
              ))}
              {!done && (
                <div className={`term-line ${currentPartial.startsWith('$') ? 'cmd' : 'out'}`}>
                  {currentPartial}
                  <span className="cursor" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="telemetry-strip">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="telemetry-reveal">
              <div className="kpi-tile">
                <div className="kpi-value">{s.value}</div>
                <div className="kpi-label">{s.label}</div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={280} className="telemetry-reveal compliance-reveal">
            <div className="compliance-tile">
              <div className="compliance-heading">Regulatory &amp; Standards</div>
              <div className="compliance-tags">
                {COMPLIANCE_STANDARDS.map((std) => (
                  <span key={std} className="compliance-tag">{std}</span>
                ))}
              </div>
            </div>
          </Reveal>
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
  const [collapsed, setCollapsed] = useState(new Set());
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

  const toggleCollapse = (id) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollTo(id);
  };

  const filteredDomains =
    activeFilter === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((d) => d.id === activeFilter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitState('deploying');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New Portfolio Message from ${form.name}`,
          _template: 'box',
        }),
      });
      if (response.ok) {
        setSubmitState('done');
        setForm({ name: '', email: '', message: '' });
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <div className="portfolio-root">
      <style>{`
        .portfolio-root {
          --bg: #10132A;
          --bg-panel: #171B3A;
          --bg-panel-alt: #1E2347;
          --border: #2B3160;
          --text-primary: #F1F0EC;
          --text-secondary: #A6ACD6;
          --text-muted: #8E95C2;
          --accent-amber: #F5A623;
          --accent-amber-hover: #FFB946;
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
          min-height: 100vh;
          -webkit-font-smoothing: antialiased;
        }

        .portfolio-root *, .portfolio-root *::before, .portfolio-root *::after { box-sizing: border-box; }
        .portfolio-root a { color: inherit; text-decoration: none; }
        .portfolio-root button { font-family: inherit; cursor: pointer; }

        .bg-glow {
          position: absolute;
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 1320px;
          height: 540px;
          background: radial-gradient(circle, rgba(245,166,35,0.10) 0%, rgba(78,205,196,0.06) 45%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 clamp(16px, 4vw, 36px);
        }

        /* NAV */
        .navbar {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(16,19,42,0.86);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        .nav-logo {
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 15px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--text-primary);
          background: none;
          border: none;
          padding: 0;
        }
        .nav-logo .prompt { color: var(--accent-amber); }
        .nav-logo .dot { color: var(--accent-mint); }
        .nav-links { display: flex; gap: 26px; align-items: center; }
        .nav-link {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-secondary);
          transition: color 0.18s ease;
          background: none;
          border: none;
          padding: 4px 0;
        }
        .nav-link:hover { color: var(--accent-mint); }
        .mobile-toggle { display: none; background: none; border: none; color: var(--text-primary); padding: 4px; }
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 4px;
          padding: 8px clamp(16px, 4vw, 36px) 18px;
          border-bottom: 1px solid var(--border);
          background: rgba(16,19,42,0.97);
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu .nav-link { text-align: left; padding: 10px 0; }

        /* HERO */
        .hero { position: relative; padding: 56px 0 48px; z-index: 1; }
        .hero-split {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 40px;
          align-items: center;
        }
        .eyebrow {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent-mint);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }
        .pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-mint);
          box-shadow: 0 0 0 0 rgba(78,205,196,0.55);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(78,205,196,0.5); }
          70% { box-shadow: 0 0 0 8px rgba(78,205,196,0); }
          100% { box-shadow: 0 0 0 0 rgba(78,205,196,0); }
        }
        .hero-name {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(34px, 4.6vw, 48px);
          line-height: 1.08;
          margin: 0 0 12px;
          letter-spacing: -0.02em;
        }
        .hero-role {
          font-family: var(--font-mono);
          font-size: clamp(13px, 1.4vw, 14.5px);
          color: var(--accent-amber);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 18px;
          min-height: 1.4em;
        }
        .cursor {
          display: inline-block;
          width: 8px;
          height: 16px;
          background: var(--accent-amber);
          animation: blink 1s steps(1) infinite;
          flex-shrink: 0;
        }
        @keyframes blink { 50% { opacity: 0; } }
        .hero-sub {
          color: var(--text-secondary);
          font-size: 15.5px;
          line-height: 1.65;
          margin: 0 0 26px;
        }
        .hero-cta { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; }
        .btn {
          font-family: var(--font-mono);
          font-size: 13px;
          padding: 12px 22px;
          border-radius: 7px;
          border: 1px solid var(--border);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
        }
        .btn-primary {
          background: var(--accent-amber);
          color: #1A1200;
          border-color: var(--accent-amber);
          font-weight: 600;
        }
        .btn-primary:hover {
          background: var(--accent-amber-hover);
          border-color: var(--accent-amber-hover);
        }
        .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
        .btn-ghost { color: var(--text-primary); background: rgba(23,27,58,0.6); }
        .btn-ghost:hover { border-color: var(--accent-mint); color: var(--accent-mint); }

        /* TERMINAL */
        .terminal {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 28px 56px -26px rgba(0,0,0,0.65);
        }
        .terminal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 16px;
          background: var(--bg-panel-alt);
          border-bottom: 1px solid var(--border);
        }
        .terminal-dots { display: flex; align-items: center; gap: 8px; min-width: 0; }
        .terminal-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .terminal-dot.red { background: #FF6B6B; }
        .terminal-dot.amber { background: #F5A623; }
        .terminal-dot.green { background: #4ECDC4; }
        .terminal-title {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          margin-left: 6px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .terminal-badge {
          font-family: var(--font-mono);
          font-size: 10.5px;
          color: var(--accent-mint);
          background: rgba(78,205,196,0.1);
          border: 1px solid rgba(78,205,196,0.28);
          padding: 2px 8px;
          border-radius: 4px;
          flex-shrink: 0;
        }
        .terminal-body {
          padding: 20px 22px;
          font-family: var(--font-mono);
          font-size: 13px;
          line-height: 1.7;
          min-height: 230px;
        }
        .term-line { margin-bottom: 6px; white-space: pre-wrap; word-break: break-word; }
        .term-line:last-child { margin-bottom: 0; }
        .term-line.cmd { color: var(--text-secondary); }
        .term-line.out { color: var(--accent-mint); }

        /* BENTO KPI TELEMETRY STRIP */
        .telemetry-strip {
          margin-top: 36px;
          display: grid;
          grid-template-columns: repeat(4, 1fr) 1.25fr;
          gap: 14px;
          align-items: stretch;
        }
        .telemetry-reveal { display: flex; }
        .kpi-tile {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          width: 100%;
        }
        .kpi-value {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 700;
          color: var(--accent-mint);
          font-variant-numeric: tabular-nums;
          line-height: 1.1;
        }
        .kpi-label {
          font-family: var(--font-mono);
          font-size: 11.5px;
          color: var(--text-muted);
          margin-top: 6px;
        }
        .compliance-tile {
          background: var(--bg-panel-alt);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 100%;
        }
        .compliance-heading {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-amber);
        }
        .compliance-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
        .compliance-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 4px 9px;
          border-radius: 5px;
          background: var(--bg-panel);
          border: 1px solid var(--border);
          color: var(--text-primary);
        }

        /* SECTIONS */
        .section {
          padding: 64px 0;
          position: relative;
          z-index: 1;
          border-top: 1px solid rgba(43,49,96,0.45);
        }
        .section-head-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 28px;
          flex-wrap: wrap;
        }
        .section-eyebrow {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent-amber);
          margin-bottom: 6px;
        }
        .section-title {
          font-family: var(--font-display);
          font-size: clamp(24px, 3.2vw, 30px);
          font-weight: 700;
          margin: 0;
        }

        .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.55s ease, transform 0.55s ease; }
        .reveal-visible { opacity: 1; transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) {
          .reveal { transition: none; opacity: 1; transform: none; }
          .pulse-dot, .cursor { animation: none; }
        }

        /* SKILLS 2x2 MATRIX */
        .skills-filters { display: flex; flex-wrap: wrap; gap: 8px; }
        .filter-chip {
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 7px 13px;
          border-radius: 20px;
          border: 1px solid var(--border);
          background: var(--bg-panel);
          color: var(--text-secondary);
          transition: all 0.16s ease;
        }
        .filter-chip:hover:not(.active) { border-color: var(--accent-mint); color: var(--text-primary); }
        .filter-chip.active {
          background: var(--accent-mint);
          color: #08211F;
          border-color: var(--accent-mint);
          font-weight: 600;
        }
        .matrix-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
          align-items: stretch;
        }
        .matrix-grid.single { grid-template-columns: 1fr; }
        .matrix-reveal { display: flex; }
        .matrix-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          width: 100%;
        }
        .matrix-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border);
        }
        .matrix-title-group { display: flex; align-items: center; gap: 10px; }
        .matrix-icon {
          width: 30px;
          height: 30px;
          border-radius: 7px;
          background: rgba(245,166,35,0.1);
          border: 1px solid rgba(245,166,35,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-amber);
          flex-shrink: 0;
        }
        .matrix-title { font-family: var(--font-display); font-size: 17px; font-weight: 600; }
        .matrix-badge {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent-mint);
          background: rgba(78,205,196,0.08);
          border: 1px solid rgba(78,205,196,0.25);
          padding: 2px 8px;
          border-radius: 4px;
          white-space: nowrap;
        }
        .skills-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-tag {
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 6px 11px;
          border-radius: 6px;
          background: var(--bg-panel-alt);
          border: 1px solid var(--border);
          color: var(--text-primary);
        }

        /* SPLIT-COLUMN EXPERIENCE */
        .exp-stack { display: flex; flex-direction: column; gap: 22px; }
        .exp-split-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 12px;
          display: grid;
          grid-template-columns: 320px 1fr;
          overflow: hidden;
        }
        .exp-sidebar {
          background: var(--bg-panel-alt);
          border-right: 1px solid var(--border);
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 18px;
        }
        .exp-role {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 700;
          line-height: 1.25;
        }
        .exp-company { color: var(--accent-amber); font-size: 15px; font-weight: 500; margin-top: 4px; }
        .exp-meta {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 8px;
          display: flex;
          align-items: center;
          gap: 5px;
          flex-wrap: wrap;
        }
        .branch-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent-mint);
          background: rgba(78,205,196,0.08);
          border: 1px solid rgba(78,205,196,0.3);
          border-radius: 5px;
          padding: 4px 9px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 12px;
          width: fit-content;
        }
        .pinned-metrics { display: flex; flex-direction: column; gap: 8px; }
        .pinned-label {
          font-family: var(--font-mono);
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }
        .impact-pill {
          font-family: var(--font-mono);
          font-size: 11.5px;
          color: var(--accent-amber);
          background: rgba(245,166,35,0.08);
          border: 1px solid rgba(245,166,35,0.25);
          border-radius: 5px;
          padding: 5px 10px;
        }
        .exp-main { padding: 24px 28px; }
        .exp-bullets {
          margin: 0;
          padding: 0;
          list-style: none;
          color: var(--text-secondary);
          font-size: 14.5px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .exp-bullet-item { position: relative; padding-left: 20px; line-height: 1.55; }
        .bullet-dot {
          position: absolute;
          left: 0;
          top: 9px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-mint);
          box-shadow: 0 0 8px rgba(78,205,196,0.45);
        }
        .exp-toggle {
          margin-top: 16px;
          background: none;
          border: none;
          color: var(--accent-mint);
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 0;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .exp-toggle:hover { color: var(--accent-amber); }

        /* PROJECTS & HACKATHONS */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          align-items: stretch;
        }
        .stretch-reveal { display: flex; }
        .project-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }
        .project-icon-wrap {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: rgba(245,166,35,0.1);
          border: 1px solid rgba(245,166,35,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-amber);
        }
        .project-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent-coral);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .project-title { font-family: var(--font-display); font-weight: 700; font-size: 17px; }
        .project-desc { color: var(--text-secondary); font-size: 13.5px; line-height: 1.6; }

        /* CREDENTIALS: CERTS 3x3 + AWARDS & EDUCATION 2-COL */
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          align-items: stretch;
          margin-bottom: 24px;
        }
        .cert-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 16px 18px;
          display: flex;
          gap: 12px;
          align-items: flex-start;
          width: 100%;
          transition: border-color 0.18s ease, transform 0.18s ease;
        }
        a.cert-card:hover { border-color: var(--accent-mint); transform: translateY(-2px); }
        .cert-body { display: flex; flex-direction: column; flex: 1; height: 100%; }
        .cert-link-cue {
          margin-top: auto;
          padding-top: 10px;
          font-family: var(--font-mono);
          font-size: 11.5px;
          color: var(--accent-mint);
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        a.cert-card:hover .cert-link-cue { color: var(--accent-amber); }
        .item-icon {
          width: 32px;
          height: 32px;
          border-radius: 7px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .item-icon.amber { background: rgba(245,166,35,0.12); color: var(--accent-amber); }
        .item-icon.mint { background: rgba(78,205,196,0.12); color: var(--accent-mint); }
        .item-tag {
          font-family: var(--font-mono);
          font-size: 10.5px;
          color: var(--accent-coral);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 3px;
        }
        .item-title { font-size: 14px; font-weight: 600; line-height: 1.4; color: var(--text-primary); }
        .item-meta { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-muted); margin-top: 4px; }

        .credentials-pair {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 18px;
          align-items: stretch;
        }
        .showcase-col {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          width: 100%;
        }
        .showcase-col-head { padding-bottom: 12px; border-bottom: 1px solid var(--border); }
        .showcase-col-title { font-family: var(--font-display); font-size: 20px; font-weight: 700; margin: 4px 0 0; }
        .showcase-item {
          background: var(--bg-panel-alt);
          border: 1px solid var(--border);
          border-radius: 9px;
          padding: 14px 16px;
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }
        .edu-card-inner {
          flex-direction: column;
          justify-content: space-between;
          flex: 1;
          gap: 14px;
        }
        .edu-top { display: flex; gap: 12px; align-items: flex-start; }
        .edu-degree { font-family: var(--font-display); font-size: 17px; }
        .edu-school { color: var(--text-secondary); margin-top: 6px; }
        .edu-gpa {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 5px;
          background: rgba(78,205,196,0.1);
          border: 1px solid rgba(78,205,196,0.28);
          color: var(--accent-mint);
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
        }

        /* CONTACT CONSOLE */
        .contact-console {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
        }
        .console-body {
          padding: 28px;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 36px;
          align-items: start;
        }
        .contact-intro { color: var(--text-secondary); font-size: 15px; margin: 0 0 22px; line-height: 1.6; }
        .contact-list { display: flex; flex-direction: column; gap: 14px; }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-secondary);
          font-size: 13.5px;
          font-family: var(--font-mono);
          word-break: normal;
          overflow-wrap: anywhere;
          transition: color 0.18s ease;
        }
        a.contact-item:hover { color: var(--accent-amber); }
        .icon-wrap {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          flex-shrink: 0;
          background: var(--bg-panel-alt);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-amber);
        }
        .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .form-group { margin-bottom: 14px; }
        .form-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .form-input, .form-textarea {
          width: 100%;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 11px 14px;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 14px;
          outline: none;
          transition: border-color 0.18s ease;
        }
        .form-input::placeholder, .form-textarea::placeholder { color: var(--text-muted); }
        .form-input:focus, .form-textarea:focus { border-color: var(--accent-mint); }
        .form-textarea { min-height: 110px; resize: vertical; }
        .submit-btn { width: 100%; justify-content: center; }
        .submit-note {
          font-family: var(--font-mono);
          font-size: 12.5px;
          color: var(--accent-mint);
          margin-top: 12px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* FOOTER */
        .footer { border-top: 1px solid var(--border); padding: 28px 0; position: relative; z-index: 1; }
        .footer-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
        .footer-text { font-family: var(--font-mono); font-size: 12.5px; color: var(--text-muted); }
        .footer-social { display: flex; gap: 18px; color: var(--text-secondary); }
        .footer-social a { transition: color 0.18s ease; display: inline-flex; }
        .footer-social a:hover { color: var(--accent-mint); }

        :focus-visible { outline: 2px solid var(--accent-mint); outline-offset: 2px; }

        /* RESPONSIVE */
        @media (max-width: 1080px) {
          .telemetry-strip { grid-template-columns: repeat(2, 1fr); }
          .compliance-reveal { grid-column: 1 / -1; }
          .projects-grid, .certs-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 920px) {
          .hero-split { grid-template-columns: 1fr; gap: 28px; }
          .exp-split-card { grid-template-columns: 1fr; }
          .exp-sidebar { border-right: none; border-bottom: 1px solid var(--border); }
          .credentials-pair { grid-template-columns: 1fr; }
          .console-body { grid-template-columns: 1fr; gap: 28px; padding: 22px; }
        }
        @media (max-width: 720px) {
          .nav-links { display: none; }
          .mobile-toggle { display: block; }
          .matrix-grid, .projects-grid, .certs-grid, .form-row-2 { grid-template-columns: 1fr; }
          .section { padding: 48px 0; }
          .hero { padding: 36px 0 32px; }
          .exp-main, .exp-sidebar { padding: 20px; }
          .terminal-body { min-height: 200px; font-size: 12px; }
          .contact-item { font-size: 12px; }
        }
        @media (max-width: 480px) {
          .telemetry-strip { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="bg-glow" />

      {/* NAV */}
      <nav className="navbar">
        <div className="container nav-inner">
          <button className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="prompt">&gt;_</span> AS<span className="dot">.</span>folio
          </button>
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

      {/* SPLIT EDITORIAL HERO + TELEMETRY */}
      <HeroSection />

      {/* SECURITY DOMAIN MATRIX */}
      <section className="section" id="skills">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div>
                <div className="section-eyebrow">// stack.json</div>
                <h2 className="section-title">Security Domain Matrix</h2>
              </div>
              <div className="skills-filters" role="tablist" aria-label="Filter security domains">
                <button
                  role="tab"
                  aria-selected={activeFilter === 'all'}
                  className={`filter-chip ${activeFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  All ({SKILL_DOMAINS.length})
                </button>
                {SKILL_DOMAINS.map((domain) => (
                  <button
                    key={domain.id}
                    role="tab"
                    aria-selected={activeFilter === domain.id}
                    className={`filter-chip ${activeFilter === domain.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(domain.id)}
                  >
                    {domain.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className={`matrix-grid ${filteredDomains.length === 1 ? 'single' : ''}`}>
            {filteredDomains.map((domain, i) => {
              const Icon = domain.icon;
              return (
                <Reveal key={domain.id} delay={i * 60} className="matrix-reveal">
                  <div className="matrix-card">
                    <div className="matrix-header">
                      <div className="matrix-title-group">
                        <div className="matrix-icon"><Icon size={16} /></div>
                        <div className="matrix-title">{domain.label}</div>
                      </div>
                      <span className="matrix-badge">{domain.skills.length} tools</span>
                    </div>
                    <div className="skills-tags">
                      {domain.skills.map((skill) => (
                        <span key={skill} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div>
                <div className="section-eyebrow">// deploy.log</div>
                <h2 className="section-title">Experience</h2>
              </div>
            </div>
          </Reveal>

          <div className="exp-stack">
            {EXPERIENCE.map((job, i) => {
              const isCollapsed = collapsed.has(job.id);
              const visibleBullets = isCollapsed ? job.bullets.slice(0, 2) : job.bullets;
              return (
                <Reveal key={job.id} delay={i * 90}>
                  <article className="exp-split-card">
                    <div className="exp-sidebar">
                      <div>
                        <div className="exp-role">{job.role}</div>
                        <div className="exp-company">{job.company}</div>
                        <div className="exp-meta">
                          <MapPin size={12} /> {job.period}, {job.location}
                        </div>
                        <div className="branch-tag">
                          <GitBranch size={11} /> {job.branch}
                        </div>
                      </div>
                      <div className="pinned-metrics">
                        <span className="pinned-label">Pinned Impact</span>
                        {job.impact.map((m) => (
                          <span key={m} className="impact-pill">{m}</span>
                        ))}
                      </div>
                    </div>
                    <div className="exp-main">
                      <ul className="exp-bullets">
                        {visibleBullets.map((b, bi) => (
                          <li key={bi} className="exp-bullet-item">
                            <span className="bullet-dot" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      {job.bullets.length > 2 && (
                        <button className="exp-toggle" onClick={() => toggleCollapse(job.id)}>
                          {isCollapsed ? (
                            <>Show full log ({job.bullets.length - 2} more) <ChevronDown size={14} /></>
                          ) : (
                            <>Collapse log ({job.bullets.length} entries) <ChevronUp size={14} /></>
                          )}
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS & HACKATHONS */}
      <section className="section" id="projects">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div>
                <div className="section-eyebrow">// builds</div>
                <h2 className="section-title">Projects &amp; Hackathons</h2>
              </div>
            </div>
          </Reveal>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 70} className="stretch-reveal">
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

      {/* CREDENTIALS: CERTIFICATIONS, AWARDS & EDUCATION */}
      <section className="section" id="credentials">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div>
                <div className="section-eyebrow">// badges</div>
                <h2 className="section-title">Certifications</h2>
              </div>
            </div>
          </Reveal>
          <div className="certs-grid">
            {CERTIFICATIONS.map((c, i) => {
              const content = (
                <>
                  <div className="item-icon mint"><ShieldCheck size={16} /></div>
                  <div className="cert-body">
                    <div className="item-title">{c.title}</div>
                    {c.issuer && <div className="item-meta">{c.issuer}</div>}
                    {c.url && (
                      <span className="cert-link-cue">
                        View credential <ExternalLink size={11} />
                      </span>
                    )}
                  </div>
                </>
              );
              return (
                <Reveal key={c.title} delay={(i % 3) * 60} className="stretch-reveal">
                  {c.url ? (
                    <a
                      className="cert-card"
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${c.title} credential`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="cert-card">{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>

          <div className="credentials-pair">
            <Reveal delay={60} className="stretch-reveal">
              <div className="showcase-col">
                <div className="showcase-col-head">
                  <div className="section-eyebrow">// awards</div>
                  <h2 className="showcase-col-title">Awards &amp; Honors</h2>
                </div>
                {AWARDS.map((a) => {
                  const Icon = a.icon;
                  return (
                    <div key={a.title} className="showcase-item">
                      <div className="item-icon amber"><Icon size={16} /></div>
                      <div>
                        <div className="item-tag">{a.tag}</div>
                        <div className="item-title">{a.title}</div>
                        {a.meta && <div className="item-meta">{a.meta}</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={120} className="stretch-reveal">
              <div className="showcase-col">
                <div className="showcase-col-head">
                  <div className="section-eyebrow">// education</div>
                  <h2 className="showcase-col-title">Education</h2>
                </div>
                <div className="showcase-item edu-card-inner">
                  <div className="edu-top">
                    <div className="item-icon mint"><GraduationCap size={16} /></div>
                    <div>
                      <div className="item-title edu-degree">{EDUCATION.degree}</div>
                      <div className="item-meta edu-school">{EDUCATION.school}</div>
                      <div className="item-meta">{EDUCATION.meta}</div>
                    </div>
                  </div>
                  <div>
                    <span className="edu-gpa">{EDUCATION.score}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONTACT CONSOLE */}
      <section className="section" id="contact">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div>
                <div className="section-eyebrow">// send_message.sh</div>
                <h2 className="section-title">Let's Talk</h2>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="contact-console">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="terminal-dot red" />
                  <span className="terminal-dot amber" />
                  <span className="terminal-dot green" />
                  <span className="terminal-title">send_message.sh — bash</span>
                </div>
                <span className="terminal-badge">HTTPS</span>
              </div>
              <div className="console-body">
                <div>
                  <p className="contact-intro">
                    Open to AppSec, Cloud Security, and DevSecOps engineering roles. Connect directly through any channel below or dispatch a message from the console.
                  </p>
                  <div className="contact-list">
                    <a className="contact-item" href={`mailto:${EMAIL}`}>
                      <span className="icon-wrap"><Mail size={16} /></span>
                      {EMAIL}
                    </a>
                    <a className="contact-item" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                      <span className="icon-wrap"><Linkedin size={16} /></span>
                      linkedin.com/in/ashutosh-surothia
                    </a>
                    <a className="contact-item" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                      <span className="icon-wrap"><Github size={16} /></span>
                      github.com/surothia007
                    </a>
                    <div className="contact-item">
                      <span className="icon-wrap"><MapPin size={16} /></span>
                      {LOCATION}
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        className="form-input"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Morgan"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        className="form-input"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      className="form-textarea"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Let's talk about AppSec, Cloud Security, or DevSecOps..."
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
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-text">© 2026 {NAME}</span>
          <div className="footer-social">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={16} /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
