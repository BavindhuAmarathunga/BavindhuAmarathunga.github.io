import { useEffect, useMemo, useState } from "react";
import "./styles.css";
import { FaFilePdf, FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const profile = {
  name: "Bavindhu Amarathunga",
  title: "Senior QA Engineer | Automation (Java/Selenium) | ML & Algorithms",
  location: "Auburn, AL, USA",
  email: "amarathunga.sbsa@gmail.com",
  phone: "+1 334-870-6889",
  linkedin: "https://www.linkedin.com/in/bavindhu-amarathunga",
  github: "https://github.com/BavindhuAmarathunga",
  cvUrl: "/Bavindhu_Amarathunga_CV.pdf",
  summary:
    "Software QA & Automation Engineer with experience in ERP systems, test planning, and Java/Selenium automation. Interested in research-driven software quality, algorithms, and ML/DL.",
  skills: [
    "QA & Test Strategy",
    "Test Planning / Regression",
    "Automation: Java + Selenium",
    "CI/CD (Azure DevOps)",
    "Python | Java",
    "Algorithms & Data Structures",
    "ML / DL Fundamentals",
    "Jira | Git",
  ],
  experience: [
    {
      company: "Connect Resources (Dubai, UAE) — Remote",
      role: "Senior Quality Assurance Engineer",
      dates: "Dec 2022 – Jun 2025",
      bullets: [
        "QA for HR ERP modules: HR Ops, Payroll, Visa, Document Generation, ESS.",
        "Designed and executed test cases, regression suites, and release QA documentation.",
        "Built automation scripts using Java + Selenium to improve coverage and reduce manual effort.",
        "Mentored junior QA engineers and supported team delivery quality.",
      ],
    },
    {
      company: "Virtusa Pvt. Ltd. (Sri Lanka)",
      role: "Automation Associate — Quality Assurance",
      dates: "Nov 2020 – Jul 2022",
      bullets: [
        "Automation for Accello (Java OpenJDK testing) and EAG (Oracle ERP automation).",
        "Worked with Maven/JARs/JSON/XML, Jira; strengthened debugging and test lifecycle skills.",
        "Built/maintained CI/CD pipelines (Azure DevOps) for automation execution.",
        "Collaborated using Git and tooling across teams.",
      ],
    },
  ],
  projects: [
    {
      name: "Nail Disease Classification (Deep Learning)",
      desc: "Transfer learning with VGG16 & ResNet50; selected ResNet50 after benchmarking and fine-tuned for multi-class classification.",
      tags: ["Python", "DL", "Transfer Learning"],
    },
    {
      name: "Bank Loan Approval Prediction",
      desc: "ML pipeline with preprocessing, model training, and evaluation (accuracy / ROC–AUC).",
      tags: ["Python", "ML"],
    },
    {
      name: "Wedding & Event Budget Prediction",
      desc: "Regression model to predict budgets from user inputs with evaluation and feature work.",
      tags: ["Python", "Regression"],
    },
    {
      name: "Heart Disease Prediction System (ML + IoT)",
      desc: "Integrated IoT ECG monitoring with ML-based risk prediction; included frontend + ML module.",
      tags: ["Java", "Python", "IoT", "ML"],
    },
  ],
  publications: [
    {
      title:
        "Use of AI in research journal manuscript writing and its implications",
      venue: "SSRN preprint (2026)",
      link: "https://doi.org/10.2139/ssrn.6178360",
    },
  ],
};

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <div className="sectionHead">
        <h2>{title}</h2>
        <div className="divider" />
      </div>
      {children}
    </section>
  );
}

function Chip({ children }) {
  return <span className="chip">{children}</span>;
}

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const closeOnScroll = () => setMenuOpen(false);
    window.addEventListener("scroll", closeOnScroll);
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [menuOpen]);

  const nav = useMemo(
    () => [
      { href: "#about", label: "About" },
      { href: "#skills", label: "Skills" },
      { href: "#experience", label: "Experience" },
      { href: "#projects", label: "Projects" },
      { href: "#publications", label: "Publications" },
      { href: "#contact", label: "Contact" },
    ],
    [],
  );

  return (
    <div className="page">
      <div className="bgFloat" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="blob b4" />
      </div>
      <header className="header">
        <div className="container headerInner">
          <a className="brand" href="#top">
            <span className="brandDot" />
            <span>{profile.name}</span>
          </a>

          <nav className="nav">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="navLink">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="headerActions">
            <button
              className="hamburger"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
            >
              ☰
            </button>

            <button
              className="themeBtn"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☾" : "☀"}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="menuBackdrop"
          onClick={() => setMenuOpen(false)}
          role="button"
          tabIndex={0}
        >
          <div className="mobileMenu" onClick={(e) => e.stopPropagation()}>
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="mobileLink"
                onClick={() => setMenuOpen(false)}
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <main className="container main">
        <section id="top" className="hero">
          <div className="heroLeft">
            <h1>{profile.name}</h1>
            <p className="subtitle">{profile.title}</p>
            <p className="muted">{profile.summary}</p>

            <div className="heroButtons">
              <a
                className="btn primary"
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FaFilePdf size={16} />
                Download CV
              </a>

              <a
                className="btn secondary"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={16} />
                GitHub
              </a>
              <a
                className="btn secondary"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin /> LinkedIn
              </a>
            </div>

            <div className="meta">
              <span>{profile.location}</span>
              <span className="dot">•</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span className="dot">•</span>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </div>
          </div>

          <div className="heroRight">
            <img
              src="/profile.webp"
              width="160"
              height="160"
              loading="lazy"
              decoding="async"
              alt="Bavindhu Amarathunga"
              className="profilePic"
            />

            <div className="heroCard">
              <h3>Quick Highlights</h3>
              <ul>
                <li>⚙️ Automation: Java + Selenium</li>
                <li>🏢 ERP QA: HR, Payroll, Visa, Docs</li>
                <li>📊 Algorithms + ML/DL interest</li>
                <li>🤝 Team mentoring experience</li>
              </ul>
            </div>
          </div>
        </section>

        <Section id="about" title="About">
          <p className="muted">
            I build reliable software through strong QA engineering, automation,
            and a research-oriented mindset—especially where software quality
            meets algorithms and ML.
          </p>
        </Section>

        <Section id="skills" title="Skills">
          <div className="chips">
            {profile.skills.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="grid">
            {profile.experience.map((e) => (
              <article key={e.company} className="card">
                <div className="cardTop">
                  <div>
                    <h3>{e.role}</h3>
                    <p className="muted">{e.company}</p>
                  </div>
                  <span className="pill">{e.dates}</span>
                </div>
                <ul className="list">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid">
            {profile.projects.map((p) => (
              <article key={p.name} className="card">
                <h3>{p.name}</h3>
                <p className="muted">{p.desc}</p>
                <div className="chips">
                  {p.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="publications" title="Publications">
          <div className="grid">
            {profile.publications.map((pub) => (
              <article key={pub.title} className="card">
                <h3>{pub.title}</h3>
                <p className="muted">{pub.venue}</p>
                <a
                  className="link"
                  href={pub.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View publication
                </a>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="card">
            <p className="muted">
              Best way to reach me is email. I’m also active on GitHub and
              LinkedIn.
            </p>
            <div className="contactRow">
              <a className="btn primary" href={`mailto:${profile.email}`}>
                <FiMail /> Email
              </a>
              <a
                className="btn secondary"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin /> LinkedIn
              </a>

              <a
                className="btn secondary"
                href={profile.github}
                target="_blank"
              >
                <FaGithub /> GitHub
              </a>
            </div>
          </div>
        </Section>

        <footer className="footer">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="dot">•</span>
          <a className="link" href="#top">
            Back to top
          </a>
        </footer>
      </main>
    </div>
  );
}
