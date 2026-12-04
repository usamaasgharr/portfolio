import React, { useEffect, useState } from 'react';
import './App.css';
import ProjectArt from './ProjectArt';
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
import { FiArrowUpRight, FiChevronDown, FiMapPin, FiPhone } from 'react-icons/fi';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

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

function Header() {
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
          <span className="brand-mark">UA</span>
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

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const hasMore = project.highlights.length > 0;
  return (
    <article className="card project reveal">
      <div className="project-media">
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" />
        ) : (
          <ProjectArt name={project.art} />
        )}
      </div>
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
        {hasMore && (
          <div className={`more ${open ? 'open' : ''}`}>
            <div className="more-inner">
              <ul className="bullets">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
        <div className="project-actions">
          {hasMore && (
            <button type="button" className="link-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
              {open ? 'Hide details' : 'Details'}
              <FiChevronDown className={open ? 'flip' : ''} />
            </button>
          )}
          {project.link && (
            <a className="link-btn" href={project.link} target="_blank" rel="noopener noreferrer">
              Live site <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function App() {
  useReveal();
  const typed = useTyped(typedRoles);

  return (
    <div className="app">
      <div className="bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="grid" />
        <span className="noise" />
      </div>

      <Header />

      <main>
        {/* Hero */}
        <header className="hero" id="home">
          <div className="wrap hero-inner">
            <span className="pill reveal in">
              <i className="dot" /> Available for new opportunities
            </span>
            <h1 className="reveal in">
              Hi, I'm <span className="grad">{profile.name}</span>
            </h1>
            <p className="typed reveal in">
              {typed}
              <b className="caret" />
            </p>
            <p className="lead reveal in">
              I design and ship scalable web and mobile products, from polished Next.js interfaces to
              NestJS services, AI integrations and everything in between.
            </p>
            <div className="hero-cta reveal in">
              <a className="btn primary" href={`mailto:${profile.email}`}>
                Get in touch <FiArrowUpRight />
              </a>
              <a className="btn ghost" href={resumePdf} target="_blank" rel="noopener noreferrer">
                <AiOutlineDownload /> Resume
              </a>
            </div>
            <div className="reveal in">
              <Socials />
            </div>
            <ul className="stats reveal in">
              {stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <span className="scroll-hint" aria-hidden="true" />
        </header>

        {/* About */}
        <section className="section" id="about">
          <div className="wrap">
            <SectionTitle index="01" kicker="About" title="A bit about me" />
            <div className="about-grid">
              <div className="about-text reveal">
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
              <div className="card edu reveal">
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
            <ol className="timeline">
              {experience.map((job) => (
                <li className="timeline-item reveal" key={job.company}>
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
              {skills.map((g) => (
                <div className="card skill reveal" key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="chips">
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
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
              {projects.map((p) => (
                <ProjectCard key={p.title} project={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact" id="contact">
          <div className="wrap">
            <div className="card cta reveal">
              <span className="kicker">05 — Contact</span>
              <h2>Let's build something great together.</h2>
              <p>
                Have a project in mind or want to talk about a role? My inbox is always open.
              </p>
              <div className="hero-cta center">
                <a className="btn primary" href={`mailto:${profile.email}`}>
                  <AiOutlineMail /> {profile.email}
                </a>
                <a className="btn ghost" href={profile.phoneHref}>
                  <FiPhone /> {profile.phone}
                </a>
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
    </div>
  );
}
