import React, { useEffect, useState, useRef } from "react";

const SKILLS = [
  { label: "Languages", items: ["Python", "JavaScript", "HTML", "CSS", "Dart"] },
  { label: "Web & Mobile", items: ["React", "Node.js", "Express", "MongoDB", "Flutter", "Firebase"] },
  { label: "AI & Data Science", items: ["PyTorch", "TensorFlow", "OpenCV", "Scikit-learn", "Pandas", "NumPy"] },
];

const PROJECTS = [
  {
    title: "Parkify",
    tag: "Final Year Project · Mobile App",
    desc: "Cross-platform parking app built with Flutter and Firebase — live slot availability, QR-code entry/exit validation.",
    stack: ["Flutter", "Firebase", "Dart"],
    link: "https://github.com/3reymabbasi/Parkify-Mobile-App",
    video: "https://www.youtube.com/embed/vb1GfL1WUC8",
  },
  {
    title: "Satellite Object Detection & Road Segmentation",
    tag: "Computer Vision",
    desc: "Satellite-imagery pipeline using PyTorch and a pre-trained Mask R-CNN to detect, segment and count vehicles from aerial data.",
    stack: ["PyTorch", "Mask R-CNN", "OpenCV"],
    link: "https://github.com/3reymabbasi/Digital-Image-Processing",
  },
  {
    title: "Roman-Urdu Text Emotion Classifier",
    tag: "NLP · Deep Learning",
    desc: "Multi-class emotion classifier for Roman-Urdu text comparing XLM-R, DistilBERT and LSTM architectures with a RAG-based approach.",
    stack: ["TensorFlow", "Keras", "XLM-R", "DistilBERT"],
    link: "https://github.com/3reymabbasi/Deep-Learning-Proj",
  },
  {
    title: "Khaadi Web App",
    tag: "Web Development",
    desc: "Responsive e-commerce style front end built to practice component architecture, layout systems and clean UI implementation.",
    stack: ["JavaScript", "HTML", "CSS"],
    link: "https://github.com/3reymabbasi/Web-App-Khaadi",
  },
];

const NAV = ["About", "Skills", "Experience", "Projects", "Contact"];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "", as: Tag = "div", ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`${className} reveal ${visible ? "in" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navSolid, setNavSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="tp">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;800&family=JetBrains+Mono:wght@400;500;700&display=swap');

        html, body, #root { margin: 0; padding: 0; width: 100%; min-height: 100%; background: #0A0A12; }
        * { box-sizing: border-box; }

        .tp {
          --bg: #0A0A12;
          --surface: #13131F;
          --surface-2: #191927;
          --line: rgba(230,230,245,0.09);
          --text: #F2F2F8;
          --muted: #9393A8;
          --violet: #9C8CFF;
          --violet-deep: #7A65F0;
          --mint: #57E8B8;
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--text);
          width: 100%;
          min-height: 100vh;
          overflow-x: hidden;
        }
        .tp h1, .tp h2, .tp h3 { font-family: 'Space Grotesk', sans-serif; margin: 0; }
        .eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--violet);
        }

        /* reveal-on-scroll, applied uniformly */
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.in { opacity: 1; transform: translateY(0); }

        /* glow backdrop */
        .glow {
          position: fixed; top: -20%; right: -10%; width: 60vw; height: 60vw;
          background: radial-gradient(circle, rgba(156,140,255,0.16), transparent 70%);
          filter: blur(10px); pointer-events: none; z-index: 0;
        }
        .glow2 {
          position: fixed; bottom: -20%; left: -15%; width: 55vw; height: 55vw;
          background: radial-gradient(circle, rgba(87,232,184,0.09), transparent 70%);
          pointer-events: none; z-index: 0;
        }

        /* NAV */
        .nav {
          position: sticky; top: 0; z-index: 50;
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 6vw;
          transition: background 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease;
        }
        .nav.solid { background: rgba(10,10,18,0.82); backdrop-filter: blur(10px); box-shadow: 0 1px 0 var(--line); }
        .logo { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 19px; color: var(--text); }
        .logo span { color: var(--violet); }
        .nav-links { display: flex; gap: 34px; align-items: center; }
        .nav-links a {
          font-family: 'JetBrains Mono', monospace; font-size: 12.5px;
          text-transform: uppercase; letter-spacing: 0.08em;
          color: var(--muted); text-decoration: none; transition: color 0.2s ease;
        }
        .nav-links a:hover { color: var(--violet); }
        .resume-btn {
          font-family: 'JetBrains Mono', monospace; font-size: 12px;
          border: 1px solid var(--violet-deep); color: var(--violet);
          padding: 9px 16px; border-radius: 6px; text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .resume-btn:hover { background: var(--violet-deep); color: #0A0A12; }
        .burger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; z-index: 60; }
        .burger span { width: 24px; height: 2px; background: var(--text); display: block; }
        .mobile-menu {
          position: fixed; inset: 0; background: rgba(10,10,18,0.98); z-index: 55;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 30px;
        }
        .mobile-menu a { font-family: 'Space Grotesk', sans-serif; font-size: 26px; color: var(--text); text-decoration: none; }

        @media (max-width: 860px) {
          .nav-links { display: none; }
          .burger { display: flex; }
        }

        /* HERO */
        .hero { position: relative; z-index: 1; padding: 10vw 6vw 7vw; }
        .hero-name {
          font-size: clamp(42px, 8.4vw, 96px);
          font-weight: 700; line-height: 1.02; letter-spacing: -0.02em;
          margin-top: 18px;
        }
        .hero-name .grad {
          background: linear-gradient(120deg, var(--violet), var(--mint));
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .hero-sub {
          margin-top: 24px; max-width: 600px; font-size: clamp(15px, 1.7vw, 18px);
          color: var(--muted); line-height: 1.75;
        }
        .hero-cta { margin-top: 38px; display: flex; gap: 16px; flex-wrap: wrap; }
        .btn {
          font-family: 'JetBrains Mono', monospace; font-size: 12.5px;
          text-transform: uppercase; letter-spacing: 0.06em;
          padding: 15px 28px; border-radius: 7px; text-decoration: none;
          display: inline-flex; align-items: center; gap: 10px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease;
        }
        .btn-solid { background: linear-gradient(120deg, var(--violet-deep), var(--violet)); color: #0A0A12; font-weight: 700; }
        .btn-solid:hover { transform: translateY(-3px); box-shadow: 0 14px 30px rgba(122,101,240,0.35); }
        .btn-outline { border: 1px solid var(--line); color: var(--text); }
        .btn-outline:hover { border-color: var(--violet); color: var(--violet); transform: translateY(-3px); }

        /* SECTIONS */
        section { position: relative; z-index: 1; padding: 80px 6vw; }
        .head { margin-bottom: 42px; }
        .head h2 { font-size: clamp(28px, 3.6vw, 40px); font-weight: 700; }

        /* Shared hover-lift card style — used by skills, experience, projects */
        .lift-card {
          background: var(--surface); border: 1px solid var(--line); border-radius: 14px;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .lift-card:hover { transform: translateY(-6px); border-color: var(--violet-deep); box-shadow: 0 20px 40px rgba(0,0,0,0.35); }

        /* ABOUT */
        .about-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 60px; }
        @media (max-width: 860px) { .about-grid { grid-template-columns: 1fr; gap: 30px; } }
        .about-grid p { font-size: 16.5px; line-height: 1.9; color: var(--muted); margin: 0 0 18px; }
        .about-grid p strong { color: var(--text); }
        .facts { display: flex; flex-direction: column; gap: 20px; }
        .fact { border-left: 2px solid var(--violet); padding-left: 18px; }
        .fact-k { font-family: 'JetBrains Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
        .fact-v { font-size: 17px; margin-top: 5px; font-weight: 600; }

        /* SKILLS */
        .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        @media (max-width: 860px) { .skills-grid { grid-template-columns: 1fr; } }
        .skill-card { padding: 28px 26px; }
        .skill-card h3 { font-size: 18px; margin-bottom: 18px; }
        .chips { display: flex; flex-wrap: wrap; gap: 9px; }
        .chip {
          font-family: 'JetBrains Mono', monospace; font-size: 12px;
          padding: 7px 13px; border-radius: 999px; background: var(--surface-2);
          border: 1px solid var(--line); color: var(--text);
        }

        /* EXPERIENCE */
        .exp { display: grid; grid-template-columns: 210px 1fr; gap: 30px; padding: 28px; }
        @media (max-width: 700px) { .exp { grid-template-columns: 1fr; gap: 8px; } }
        .exp-time { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--muted); }
        .exp-role { font-size: 21px; font-weight: 700; margin-bottom: 4px; }
        .exp-co { color: var(--violet); font-size: 14px; margin-bottom: 12px; }
        .exp ul { margin: 0; padding-left: 18px; color: var(--muted); line-height: 1.8; font-size: 15px; }

        /* PROJECTS */
        .proj-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
        @media (max-width: 860px) { .proj-grid { grid-template-columns: 1fr; } }
        .proj-card {
          padding: 32px; position: relative; overflow: hidden; text-decoration: none;
          color: var(--text); display: block;
        }
        .proj-tag { font-family: 'JetBrains Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--mint); }
        .proj-title { font-size: 23px; font-weight: 700; margin: 10px 0 12px; }
        .proj-desc { font-size: 14.5px; line-height: 1.75; color: var(--muted); margin-bottom: 20px; }
        .proj-stack { display: flex; flex-wrap: wrap; gap: 8px; }
        .proj-stack span { font-family: 'JetBrains Mono', monospace; font-size: 11px; border: 1px solid var(--line); padding: 5px 11px; border-radius: 999px; color: var(--muted); }
        .proj-link { margin-top: 20px; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--violet); }
        a.proj-link { text-decoration: none; display: inline-block; }
        .proj-video { margin: 6px 0 20px; border-radius: 10px; overflow: hidden; background: #000; aspect-ratio: 9 / 16; max-width: 220px; }
        .proj-video iframe { width: 100%; height: 100%; border: 0; display: block; }

        /* CONTACT */
        .contact { text-align: center; padding-bottom: 110px; }
        .contact h2 { font-size: clamp(32px, 6vw, 60px); font-weight: 700; margin-bottom: 20px; }
        .contact p { color: var(--muted); max-width: 480px; margin: 0 auto 36px; line-height: 1.8; }
        .contact-row { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }

        footer {
          position: relative; z-index: 1;
          padding: 28px 6vw; display: flex; justify-content: space-between; align-items: center;
          font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--muted);
          border-top: 1px solid var(--line); flex-wrap: wrap; gap: 10px;
        }
      `}</style>

      <div className="glow" />
      <div className="glow2" />

      {/* NAV */}
      <nav className={`nav ${navSolid ? "solid" : ""}`}>
        <div className="logo">Tehreem<span>.</span>dev</div>
        <div className="nav-links">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
          ))}
          <a className="resume-btn" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Check My Resume</a>
        </div>
        <button className="burger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <span /><span /><span />
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <button className="burger" style={{ position: "absolute", top: 26, right: 26 }} onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <span style={{ transform: "rotate(45deg) translate(2px,2px)" }} />
            <span style={{ opacity: 0 }} />
            <span style={{ transform: "rotate(-45deg) translate(2px,-2px)" }} />
          </button>
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{n}</a>
          ))}
          <a className="resume-btn" href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Check My Resume</a>
        </div>
      )}

      {/* HERO */}
      <div className="hero">
        <Reveal className="eyebrow">Full-Stack Developer · AI/ML Engineer</Reveal>
        <Reveal as="h1" className="hero-name" delay={80}>
          Hi, I'm <span className="grad">Tehreem Abbasi</span>
        </Reveal>
        <Reveal as="p" className="hero-sub" delay={160}>
          Computer Science student building at the intersection of the web and applied AI —
          responsive full-stack apps on one side, trained ML models on the other.
          Based in Islamabad, Pakistan.
        </Reveal>
        <Reveal className="hero-cta" delay={240}>
          <a className="btn btn-solid" href="#projects">View Projects →</a>
          <a className="btn btn-outline" href="#contact">Get In Touch</a>
          <a className="btn btn-outline" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Check My Resume</a>
        </Reveal>
      </div>

      {/* ABOUT */}
      <section id="about">
        <Reveal className="head"><h2>About</h2></Reveal>
        <div className="about-grid">
          <Reveal delay={60}>
            <p>
              I'm a final-year <strong>Computer Science</strong> student at Quaid-e-Azam University,
              Islamabad, working across full-stack web development and applied machine learning.
              I like projects that combine both — an interface that's pleasant to use, backed
              by a model that actually works.
            </p>
            <p>
              Recent work spans a parking-management mobile app, a satellite-imagery vehicle
              detection pipeline, and an emotion classifier for Roman-Urdu text — alongside a
              front-end internship building real interfaces for an internal ERP system.
            </p>
          </Reveal>
          <Reveal delay={140} className="facts">
            <div className="fact"><div className="fact-k">Education</div><div className="fact-v">BS Computer Science, Quaid-e-Azam University</div></div>
            <div className="fact"><div className="fact-k">Based in</div><div className="fact-v">Islamabad, Pakistan</div></div>
            <div className="fact"><div className="fact-k">Currently</div><div className="fact-v">Open to Web Developer & AI/ML roles</div></div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <Reveal className="head"><h2>Skills</h2></Reveal>
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="lift-card skill-card">
              <h3>{s.label}</h3>
              <div className="chips">{s.items.map((it) => <span className="chip" key={it}>{it}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <Reveal className="head"><h2>Experience</h2></Reveal>
        <Reveal className="lift-card exp">
          <div className="exp-time">Jun 2025 — Aug 2025</div>
          <div>
            <div className="exp-role">Web Developer Intern</div>
            <div className="exp-co">Devzz Tech Solutions, Islamabad</div>
            <ul>
              <li>Contributed to an internal ERP system — back-end logic and module interfaces.</li>
              <li>Built and shipped several responsive web applications with optimized CSS.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <Reveal className="head"><h2>Selected Projects</h2></Reveal>
        <div className="proj-grid">
          {PROJECTS.map((p, i) =>
            p.video ? (
              <Reveal
                key={p.title}
                delay={i * 90}
                as="div"
                className="lift-card proj-card"
              >
                <div className="proj-tag">{p.tag}</div>
                <div className="proj-title">{p.title}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-video">
                  <iframe
                    src={p.video}
                    title={`${p.title} demo video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="proj-stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <a className="proj-link" href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub →</a>
              </Reveal>
            ) : (
              <Reveal
                key={p.title}
                delay={i * 90}
                as="a"
                className="lift-card proj-card"
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="proj-tag">{p.tag}</div>
                <div className="proj-title">{p.title}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <div className="proj-link">View on GitHub →</div>
              </Reveal>
            )
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <Reveal className="eyebrow" style={{ marginBottom: 14 }}>Let's talk</Reveal>
        <Reveal as="h2" delay={60}>Open to new opportunities.</Reveal>
        <Reveal as="p" delay={120}>
          Looking for Web Developer or AI/ML roles in Islamabad, remote-friendly. Feel free to reach out — I usually reply within a day.
        </Reveal>
        <Reveal className="contact-row" delay={180}>
          <a className="btn btn-solid" href="mailto:atehreem668@gmail.com">Email Me</a>
          <a className="btn btn-outline" href="https://github.com/3reymabbasi" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn btn-outline" href="https://www.linkedin.com/in/tehreem-abbasi-408096319" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </Reveal>
      </section>

      <footer>
        <span>© 2026 Tehreem Abbasi</span>
        <span>Islamabad, Pakistan</span>
      </footer>
    </div>
  );
}