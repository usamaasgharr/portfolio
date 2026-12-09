import React, { useEffect, useState } from 'react';
import './App.css';
import ProjectArt from './ProjectArt';
import Modal from './Modal';
import avatar from './assets/images/avatar.png';
import { useTheme, ThemePicker } from './theme';
import { useReveal, useScrollFx, useSpotlight, useAnimatedFavicon, Counter } from './effects';
import resumePdf from './assets/Resume.pdf';
import {
  profile,
  typedRoles,
  stats,
  about,
  experience,
  education,
  skills,
  projects,
  photoCredits,
} from './data';
import { AiFillGithub, AiOutlineDownload, AiOutlineMail } from 'react-icons/ai';
import { BiLogoLinkedin } from 'react-icons/bi';
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiInfo, FiMapPin, FiPhone } from 'react-icons/fi';

function useTyped(words) {
  const [text, setText] = useState('');
  useEffect(() => {
    let i = 0;
    let j = 0;
    let del = false;
    let t;
    const tick = () => {
      const word = words[i];
      j += del ? -1 : 1;
      setText(word.slice(0, j));
      let wait = del ? 35 : 75;
      if (!del && j === word.length) {
        del = true;
        wait = 1600;
      } else if (del && j === 0) {
        del = false;
        i = (i + 1) % words.length;
        wait = 300;
      }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}


const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return active;
}

const NAV_IDS = NAV.map((n) => n.id);

const MARQUEE = ['Next.js', 'React', 'NestJS', 'TypeScript', 'React Native', 'PostgreSQL', 'Supabase', 'AWS', 'Redis', 'GraphQL', 'ElevenLabs', 'Stripe', 'Tailwind CSS'];

function Header({ theme }) {
  const active = useActiveSection(NAV_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <header className={`site-header ${scrolled || open ? 'solid' : ''}`}>
      <div className="wrap header-inner">
        <a href="#home" className="brand" onClick={(e) => go(e, 'home')} aria-label="Back to top">
          <span className="brand-mark" aria-hidden="true">
            <img src={avatar} alt="" width="40" height="40" />
          </span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'active' : ''}
              aria-current={active === n.id ? 'true' : undefined}
              onClick={(e) => go(e, n.id)}
            >
              {n.label}
            </a>
          ))}
          <a className="btn primary nav-cta" href="#contact" onClick={(e) => go(e, 'contact')}>
            Hire me
          </a>
        </nav>
        <ThemePicker {...theme} />
        <button
          type="button"
          className={`burger ${open ? 'open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function SectionTitle({ index, title, kicker }) {
  return (
    <div className="section-title reveal">
      <span className="kicker">
        {index} — {kicker}
      </span>
      <h2>{title}</h2>
    </div>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <AiFillGithub />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <BiLogoLinkedin />
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Email">
        <AiOutlineMail />
      </a>
    </div>
  );
}

function ProjectMedia({ project }) {
  return project.image ? (
    <img src={project.image} alt="" loading="lazy" />
  ) : (
    <ProjectArt name={project.art} />
  );
}

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const titleId = `project-${project.title.replace(/\W+/g, '-').toLowerCase()}`;
  return (
    <>
      <article className="card project reveal" style={{ '--d': `${(index % 2) * 120}ms` }}>
        <button
          type="button"
          className="project-media"
          onClick={() => setOpen(true)}
          aria-label={`Open ${project.title} details`}
        >
          <ProjectMedia project={project} />
          <span className="media-hint">
            <FiInfo /> View details
          </span>
        </button>
        <div className="project-body">
          <div className="project-head">
            <h3>{project.title}</h3>
            <span className="tag">{project.tag}</span>
          </div>
          <p>{project.summary}</p>
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="project-actions">
            <button type="button" className="link-btn" onClick={() => setOpen(true)}>
              Details <FiArrowUpRight />
            </button>
            {project.link && (
              <a className="link-btn" href={project.link} target="_blank" rel="noopener noreferrer">
                Live site <FiArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </article>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy={titleId}>
        <div className="modal-media">
          <ProjectMedia project={project} />
        </div>
        <div className="modal-body">
          <div className="project-head">
            <h3 id={titleId}>{project.title}</h3>
            <span className="tag">{project.tag}</span>
          </div>
          <p className="modal-summary">{project.summary}</p>
          <div>
            <span className="kicker">Stack</span>
            <ul className="chips modal-chips">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          {project.highlights.length > 0 && (
            <div>
              <span className="kicker">Highlights</span>
              <ul className="bullets modal-bullets">
                {project.highlights.map((h, i) => (
                  <li key={h} style={{ '--i': i }}>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="modal-actions">
            {project.link && (
              <a className="btn primary" href={project.link} target="_blank" rel="noopener noreferrer">
                Visit live site <FiArrowUpRight />
              </a>
            )}
            <button type="button" className="btn ghost" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function Toast({ message }) {
  return (
    <div className={`toast ${message ? 'show' : ''}`} role="status" aria-live="polite">
      <FiCheck /> {message || ' '}
    </div>
  );
}

export default function App() {
  useReveal();
  useAnimatedFavicon(avatar);
  const theme = useTheme();
  useSpotlight();
  const showTop = useScrollFx();
  const typed = useTyped(typedRoles);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setToast(`${label} copied to clipboard`);
      return;
    } catch (err) {
      /* fall through to the legacy path */
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) {
        setToast(`${label} copied to clipboard`);
        return;
      }
    } catch (err) {
      /* ignore */
    }
    setToast(`${label}: ${value}`);
  };

  return (
    <div className="app">
      <div className="progress" aria-hidden="true" />
      <div className="bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="grid" />
        <span className="noise" />
      </div>

      <Header theme={theme} />

      <main>
        {/* Hero */}
        <header className="hero" id="home">
          <div className="wrap hero-inner">
            <span className="pill rise" style={{ '--d': '0ms' }}>
              <i className="dot" /> Available for new opportunities
            </span>
            <h1 className="rise" style={{ '--d': '120ms' }}>
              Hi, I'm <span className="grad">{profile.name}</span>
            </h1>
            <p className="typed rise" style={{ '--d': '240ms' }}>
              {typed}
              <b className="caret" />
            </p>
            <p className="lead rise" style={{ '--d': '360ms' }}>
              I design and ship scalable web and mobile products, from polished Next.js interfaces to
              NestJS services, AI integrations and everything in between.
            </p>
            <div className="hero-cta rise" style={{ '--d': '480ms' }}>
              <a className="btn primary" href={`mailto:${profile.email}`}>
                Get in touch <FiArrowUpRight />
              </a>
              <a className="btn ghost" href={resumePdf} target="_blank" rel="noopener noreferrer">
                <AiOutlineDownload /> Resume
              </a>
            </div>
            <div className="rise" style={{ '--d': '600ms' }}>
              <Socials />
            </div>
            <ul className="stats rise" style={{ '--d': '720ms' }}>
              {stats.map((s) => (
                <li key={s.label}>
                  <strong>
                    <Counter value={s.value} />
                  </strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <span className="scroll-hint" aria-hidden="true" />
        </header>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <ul key={k}>
                {MARQUEE.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* About */}
        <section className="section" id="about">
          <div className="wrap">
            <SectionTitle index="01" kicker="About" title="A bit about me" />
            <div className="about-grid">
              <div className="about-text reveal left">
                {about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <ul className="facts">
                  <li>
                    <FiMapPin /> {profile.location}
                  </li>
                  <li>
                    <AiOutlineMail /> {profile.email}
                  </li>
                  <li>
                    <FiPhone /> {profile.phone}
                  </li>
                </ul>
              </div>
              <div className="card edu reveal right">
                <span className="kicker">Education</span>
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <span className="period">{education.period}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience">
          <div className="wrap">
            <SectionTitle index="02" kicker="Experience" title="Where I've worked" />
            <ol className="timeline reveal-line">
              {experience.map((job) => (
                <li className="timeline-item reveal left" key={job.company}>
                  <span className="node" />
                  <div className="card">
                    <div className="job-head">
                      <div>
                        <h3>{job.role}</h3>
                        <span className="company">{job.company}</span>
                      </div>
                      <span className="period">{job.period}</span>
                    </div>
                    <ul className="bullets">
                      {job.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Skills */}
        <section className="section" id="skills">
          <div className="wrap">
            <SectionTitle index="03" kicker="Skills" title="Tools I work with" />
            <div className="skills-grid">
              {skills.map((g, gi) => (
                <div className="card skill reveal zoom" key={g.group} style={{ '--d': `${gi * 80}ms` }}>
                  <h3>{g.group}</h3>
                  <ul className="chips">
                    {g.items.map((it, ii) => (
                      <li key={it} style={{ '--i': ii }}>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <div className="wrap">
            <SectionTitle index="04" kicker="Projects" title="Selected work" />
            <div className="projects-grid">
              {projects.map((p, pi) => (
                <ProjectCard key={p.title} project={p} index={pi} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact" id="contact">
          <div className="wrap">
            <div className="card cta reveal zoom">
              <span className="kicker">05 — Contact</span>
              <h2>Let's build something great together.</h2>
              <p>
                Have a project in mind or want to talk about a role? My inbox is always open.
              </p>
              <div className="hero-cta center">
                <div className="copy-row">
                  <a className="btn primary" href={`mailto:${profile.email}`}>
                    <AiOutlineMail /> {profile.email}
                  </a>
                  <button
                    type="button"
                    className="icon-copy"
                    onClick={() => copyText(profile.email, 'Email')}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    <FiCopy />
                  </button>
                </div>
                <div className="copy-row">
                  <a className="btn ghost" href={profile.phoneHref}>
                    <FiPhone /> {profile.phone}
                  </a>
                  <button
                    type="button"
                    className="icon-copy"
                    onClick={() => copyText(profile.phone, 'Phone number')}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    <FiCopy />
                  </button>
                </div>
              </div>
              <Socials />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="credits">
            Photos via{' '}
            {photoCredits.map((c, i) => (
              <React.Fragment key={c.name}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
                {i < photoCredits.length - 1 ? ', ' : ' '}
              </React.Fragment>
            ))}
            on Unsplash
          </span>
        </div>
      </footer>

      <button
        type="button"
        className={`to-top ${showTop ? 'show' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <FiArrowUp />
      </button>
      <Toast message={toast} />
    </div>
  );
}
