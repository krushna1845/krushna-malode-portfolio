import { useEffect, useRef, useState } from "react";
import {
  Menu, X, ArrowRight, Mail, Phone, Linkedin, Github, ExternalLink,
  CheckCircle2, MapPin, GraduationCap, Trophy, Server, Database,
  Cloud, Globe, Layers, Wrench, Sparkles, Code2, ChevronRight
} from "lucide-react";
import "./index.css";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["About", "#about"],
    ["Stack", "#stack"],
    ["Projects", "#projects"],
    ["Education", "#education"],
  ];

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">KM</span>
          Krushna Malode
        </a>
        <nav className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a href="#contact" className="nav-cta">Let's talk</a>
        </nav>
        <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div className="wrap">
        <div className={`mobile-panel${open ? " open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      </div>
    </header>
  );
}

function Hero({ photo }) {
  return (
    <section className="hero" id="top">
      <div className="hero-bg-grid" />
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy" data-reveal>
            <span className="eyebrow-pill"><span className="dot" />Open to work &middot; Mumbai, India</span>
            <h1>Krushna Malode</h1>
            <div className="role">Backend Developer &mdash; Java &amp; Spring Boot</div>
            <p className="lede">
               I build scalable backend applications using Java, Spring Boot, MySQL, and REST APIs.
              I enjoy designing clean architectures, solving complex backend problems, and 
              deploying production-ready applications with Docker, Kubernetes, and AWS. 
              Currently pursuing a B.E. in Information Technology while continuously improving my 
              skills through real-world projects and Data Structures & Algorithms.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">View my work <ArrowRight size={16} /></a>
              <a href="#contact" className="btn btn-outline">Get in touch</a>
            </div>
            <div className="hero-stats">
              <div className="stat"><b>100+</b><span>LeetCode solved</span></div>
              <div className="stat"><b>4</b><span>Solo projects shipped</span></div>
              <div className="stat"><b>3</b><span>Hackathon builds</span></div>
              <div className="stat"><b>AWS</b><span>EC2 in production</span></div>
            </div>
          </div>

          <div data-reveal style={{ position: "relative" }}>
            <div className="photo-card">
              <div className="img-wrap">
                <img src={photo} alt="Krushna Malode" />
              </div>
            </div>
            <div className="floating-badge">
              <span className="ic"><CheckCircle2 size={17} /></span>
              Available for hire
            </div>
            <div className="floating-chip">B.E. IT &middot; 2028</div>
          </div>
        </div>

        <div className="pipeline" data-reveal>
          <div className="pipe-node">
            <span className="ic"><Globe size={19} /></span>
            <span className="tx"><b>Client</b><span>React</span></span>
          </div>
          <ChevronRight className="pipe-arrow" size={20} />
          <div className="pipe-node">
            <span className="ic"><Server size={19} /></span>
            <span className="tx"><b>API</b><span>Spring Boot</span></span>
          </div>
          <ChevronRight className="pipe-arrow" size={20} />
          <div className="pipe-node">
            <span className="ic"><Database size={19} /></span>
            <span className="tx"><b>Database</b><span>MySQL</span></span>
          </div>
          <ChevronRight className="pipe-arrow" size={20} />
          <div className="pipe-node">
            <span className="ic"><Cloud size={19} /></span>
            <span className="tx"><b>Deployed on</b><span>AWS EC2 + Nginx</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const facts = [
    [MapPin, "Based in", "Mumbai, Maharashtra, India"],
    [GraduationCap, "Education", "B.E. Information Technology, 2028"],
    [Code2, "Focus", "Java, Spring Boot, REST APIs"],
    [Layers, "DevOps & Cloud", "Docker, Kubernetes, AWS, Git & GitHub"],
    [Cloud, "Currently Learning", "System Design, Microservices, Redis & Kafka"],
    [Trophy, "Looking for", "Backend Developer Internship / Entry-Level Java Backend Developer"],
  ];
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div data-reveal>
          <div className="section-head" style={{ marginBottom: 24 }}>
            <div className="kicker"><span className="num">01</span>About</div>
            <h2>Backend-first, full-stack capable.</h2>
          </div>
          <p>
            I'm Krushna Malode, a Java Backend Developer and Information Technology 
            student passionate about building reliable, scalable applications. 
            I enjoy solving backend challenges, designing RESTful APIs, and writing 
            clean, maintainable code using Java and Spring Boot.
          </p>
          <p>
            My primary project is CommerceCore, a full-stack e-commerce application 
            where I built the backend with Spring Boot, Spring Security, 
            JWT Authentication, Hibernate, and MySQL. Through this project, 
            I gained practical experience in designing layered architectures, 
            implementing secure authentication, managing databases, containerizing 
            applications with Docker, and deploying them on AWS.
          </p>
          <p>
            Apart from web development, I enjoy exploring different areas of software engineering. 
            I've developed desktop applications in Java, experimented with OpenCV for 
            computer vision, and participated in hackathons where I collaborated with 
            teams to build real-world solutions under tight deadlines.
          </p>
          <p>
            I'm continuously improving my skills in Data Structures & Algorithms, 
            System Design, Docker, Kubernetes, Cloud, and modern backend development. 
            My goal is to become a backend engineer who builds secure, high-performance, 
            and production-ready software that solves real-world problems.
          </p>
        </div>
        <div className="fact-card" data-reveal>
          {facts.map(([Icon, label, value]) => (
            <div className="fact-row" key={label}>
              <span className="ic"><Icon size={17} /></span>
              <span className="tx">
                <span>{label}</span>
                <b>{value}</b>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stack() {
  const groups = [
    [Globe, "Client", ["React.js", "HTML5", "CSS3", "Tailwind CSS"]],
    [Server, "API & Logic", ["Spring Boot", "Spring MVC", "Spring Security", "JPA/Hibernate", "REST APIs", "Microservices"]],
    [Database, "Data", ["MySQL", "JDBC", "Schema Design"]],
    [Wrench, "Infra & Tools", ["AWS EC2", "Docker", "Nginx", "Linux", "Git", "Postman"]],
  ];
  return (
    <section id="stack" style={{ background: "var(--surface-alt)" }}>
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div className="kicker"><span className="num">02</span>Stack</div>
          <h2>The stack, by layer.</h2>
          <p>Grouped the way I actually think about a request moving through a system.</p>
        </div>
        <div className="stack-grid">
          {groups.map(([Icon, title, chips]) => (
            <div className="stack-card" key={title} data-reveal>
              <span className="ic"><Icon size={20} /></span>
              <h4>{title}</h4>
              <div className="chips">
                {chips.map((c) => <span className="chip" key={c}>{c}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, role, status, statusBuild, desc, highlights, tech, links }) {
  return (
    <div className="project-card" data-reveal>
      <div className="project-top" />
      <div className="project-inner">
        <div className="project-head-row">
          <h3>{title}</h3>
          <span className={`status-tag${statusBuild ? " build" : ""}`}><span className="d" />{status}</span>
        </div>
        <div className="project-role">{role}</div>
        <p className="desc">{desc}</p>
        <ul className="hl-list">
          {highlights.map((h) => (
            <li key={h}><CheckCircle2 size={16} />{h}</li>
          ))}
        </ul>
        <div className="tech-row">
          {tech.map((t) => <span className="tech-pill" key={t}>{t}</span>)}
        </div>
        <div className="link-row">
          {links.map(([label, href]) => (
            <a className="link-btn" href={href} target="_blank" rel="noopener noreferrer" key={label}>
              <ExternalLink size={14} />{label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div className="kicker"><span className="num">03</span>Projects</div>
          <h2>Solo-built &amp; deployed.</h2>
          <p>Three projects, built and shipped independently &mdash; from schema design to a live server.</p>
        </div>

        <ProjectCard
          title="CommerceCore"
          role="Full-stack e-commerce platform · Spring Boot + React + MySQL + AWS EC2"
          status="Deployed on AWS EC2"
          desc="A production-style, multi-vendor e-commerce platform built end to end, with clean controller, service, and repository layers and role-based access for customers, sellers, and admins."
          highlights={[
            "REST APIs for authentication, catalog, cart, and orders, backed by a normalized MySQL schema.",
            "Separate seller and admin dashboards for inventory, orders, and platform management.",
            "JWT-based authentication with role-secured endpoints via Spring Security.",
            "Deployed on AWS EC2 behind an Nginx reverse proxy, managed through Git/GitHub.",
          ]}
          tech={["Java 17", "Spring Boot", "Spring Security", "JWT", "React", "MySQL", "AWS EC2", "Nginx"]}
          links={[
            ["Source on GitHub", "https://github.com/krushna1845/commercecore"],
            ["Live demo", "http://16.16.79.193/"],
          ]}
        />

        <ProjectCard
          title="FaceDetection"
          role="Java image-processing application · OpenCV + Haar Cascade"
          status="Desktop application"
          statusBuild
          desc="A real-time face detection system that identifies human faces in static images and live webcam feeds using OpenCV's Haar Cascade classifier."
          highlights={[
            "Two modes — detection from a static image and from a live webcam stream.",
            "Draws bounding boxes around detected faces and shows a live face count.",
            "Structured with OOP into separate, maintainable classes for each mode.",
          ]}
          tech={["Java", "OpenCV", "Haar Cascade", "OOP"]}
          links={[["Source on GitHub", "https://github.com/krushna1845/FaceDetection"]]}
        />

        <ProjectCard
          title="SnakeGamePro"
          role="Java Swing desktop game · Event-driven programming + OOP"
          status="Desktop application"
          statusBuild
          desc="An animated take on the classic Snake game, built to practice real-time game loops, file I/O, and event-driven design in plain Java."
          highlights={[
            "Easy and Hard modes, with speed scaling dynamically as the score grows.",
            "Sound effects for start, food, and game over via the Java Sound API.",
            "Persistent high scores via file storage, driven by a Swing Timer game loop.",
            "Modular design split across GameFrame, GamePanel, and SoundManager.",
          ]}
          tech={["Java", "Java Swing", "Sound API", "File I/O", "OOP"]}
          links={[["Source on GitHub", "https://github.com/krushna1845/SnakeGamePro"]]}
        />
      </div>
    </section>
  );
}

function Team() {
  const cards = [
    {
      role: "Backend & API integration",
      title: "SkillBridge AI",
      desc: "A hackathon platform turning learning into job-readiness — AI career prediction, roadmaps, resume scoring, and mock interviews on a Node/Express + React stack.",
      tech: ["Node.js", "Express", "React"],
      href: "https://github.com/krushna1845/algorithmx",
      label: "github.com/krushna1845/algorithmx",
    },
    {
      role: "Backend modules",
      title: "OpsPulse",
      desc: "A real-time business-health SaaS concept for SMBs — a weighted 'Business Stress Score' from sales, inventory, and support metrics, with a crisis War Room mode.",
      tech: ["Node.js", "TypeScript", "PostgreSQL"],
      href: "https://github.com/krushna1845/RunTimeErrors_webdev_horizon26",
      label: "github.com/krushna1845/RunTimeErrors...",
    },
    {
      role: "Backend (FastAPI)",
      title: "Market Buddy",
      desc: "Backend services for a market-tracking app — JWT auth, watchlist, and market-data endpoints — built in FastAPI, outside the Java/Spring ecosystem.",
      tech: ["Python", "FastAPI", "PostgreSQL"],
      href: "https://github.com/krushna1845/FairPrice_tracker",
      label: "github.com/krushna1845/FairPrice_tracker",
    },
  ];
  return (
    <section id="team" style={{ background: "var(--surface-alt)" }}>
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div className="kicker"><span className="num">04</span>Team builds</div>
          <h2>Built under a clock, with a team.</h2>
          <p>Three hackathon projects where I worked on backend modules and API integration.</p>
        </div>
        <div className="team-grid">
          {cards.map((c) => (
            <div className="team-card" key={c.title} data-reveal>
              <div className="team-role">{c.role}</div>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
              <div className="tech-row">
                {c.tech.map((t) => <span className="tech-pill" key={t}>{t}</span>)}
              </div>
              <a className="team-gh" href={c.href} target="_blank" rel="noopener noreferrer">
                <Github size={14} />{c.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationAchievements() {
  return (
    <section id="education">
      <div className="wrap split">
        <div data-reveal>
          <div className="section-head" style={{ marginBottom: 26 }}>
            <div className="kicker"><span className="num">05</span>Education</div>
            <h2>Education &amp; languages</h2>
          </div>
          <div className="edu-card">
            <div className="deg">Bachelor of Engineering — Information Technology</div>
            <div className="school">Vidyavardhini College of Engineering and Technology, Mumbai University</div>
            <div className="meta">
              <span>Expected 2028</span>
              <span>CGPA: 6+</span>
            </div>
          </div>
          <div className="lang-row">
            <div className="lang-chip"><b>English</b><span>Professional</span></div>
            <div className="lang-chip"><b>Hindi</b><span>Native</span></div>
            <div className="lang-chip"><b>Marathi</b><span>Native</span></div>
          </div>
        </div>
        <div data-reveal>
          <div className="section-head" style={{ marginBottom: 26 }}>
            <div className="kicker"><span className="num">06</span>Achievements</div>
            <h2>Outside the classroom</h2>
          </div>
          <ul className="ach-list">
            <li><span className="ic"><Trophy size={16} /></span>Solved 100+ problems on LeetCode across arrays, strings, DP, and graphs.</li>
            <li><span className="ic"><Cloud size={16} /></span>Independently deployed multiple full-stack apps on AWS EC2 — dev to production.</li>
            <li><span className="ic"><Sparkles size={16} /></span>Learning Docker, Kubernetes, CI/CD, Redis, and Kafka toward distributed systems.</li>
            <li><span className="ic"><Layers size={16} /></span>Competed in hackathons — AlgorithmX, Horizon 2.0, and NxtWave.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact-section" data-reveal>
          <h2>Let's build something that runs in production.</h2>
          <p>Open to entry-level backend developer roles. Happy to walk through the architecture of any project above, or take on a quick technical conversation.</p>
          <div className="contact-links">
            <a href="mailto:krushnamalode1000@gmail.com"><Mail size={16} />krushnamalode1000@gmail.com</a>
            <a href="tel:+917028328635"><Phone size={16} />+91 70283 28635</a>
            <a href="https://www.linkedin.com/in/krushna-malode-614471374/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} />LinkedIn</a>
            <a href="https://github.com/krushna1845" target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <footer>
          <div className="foot-bottom">
            <span>© 2026 Krushna Malode. Mumbai, India.</span>
            <span>Built with React.</span>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  const photo = "/photo.jpg";
  return (
    <div>
      <Nav />
      <Hero photo={photo} />
      <About />
      <Stack />
      <Projects />
      <Team />
      <EducationAchievements />
      <Contact />
    </div>
  );
}
