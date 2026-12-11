import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './styles.css';
import ProjectArt from './ProjectArt';
import Modal from './Modal';
import Terminal from './Terminal';
import RequestFlow from './RequestFlow';
import CommandPalette from './CommandPalette';
import avatar from './assets/images/avatar.png';
import { useTheme, ThemePicker, ACCENTS, SCHEMES } from './theme';
import { useReveal, useScrollFx, useSpotlight, useAnimatedFavicon, Counter } from './effects';
import resumePdf from './assets/Resume.pdf';
import { openCalendly } from './calendly';
import { caseStudyFor, CASE_STUDIES } from './caseStudies';
import { navigate, linkTo } from './router';
import {
  profile,
  typedRoles,
  stats,
  about,
  experience,
  education,
  projects,
  photoCredits,
} from './data';
import { AiFillGithub, AiOutlineDownload, AiOutlineMail } from 'react-icons/ai';
import { BiLogoLinkedin } from 'react-icons/bi';
import { FiArrowRight, FiArrowUp, FiArrowUpRight, FiCalendar, FiCheck, FiCopy, FiInfo, FiMapPin, FiPhone, FiSearch } from 'react-icons/fi';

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
  { id: 'home', label: 'Home', file: 'home.tsx' },
  { id: 'about', label: 'About', file: 'about.md' },
  { id: 'experience', label: 'Experience', file: 'experience.log' },
  { id: 'skills', label: 'Skills', file: 'skills.map' },
  { id: 'projects', label: 'Projects', file: 'projects.json' },
  { id: 'contact', label: 'Contact', file: 'contact.sh' },
];

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');

const projectId = (title) => `proj-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

function goToProject(title) {
  const el = document.getElementById(projectId(title));
  if (!el) {
    goTo('projects');
    return;
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.remove('flash');
  // restart the highlight animation even when the same project is picked twice
  void el.offsetWidth;
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 2200);
}

function goTo(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  }
}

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


function Header({ theme, onPalette }) {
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
    goTo(id);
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
              <span className="tab-dot" aria-hidden="true" />
              {n.file.replace(/\.[^.]+$/, '')}
            </a>
          ))}
          <a className="btn primary nav-cta" href="#contact" onClick={(e) => go(e, 'contact')}>
            Hire me
          </a>
        </nav>
        <button type="button" className="kbd-btn" onClick={onPalette} aria-label="Open command palette">
          <FiSearch /> <span>Search</span> <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
        </button>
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
    <div className="section-title reveal" data-index={index}>
      <span className="kicker">
        <span className="c-dim">{'//'}</span> {index} <span className="c-dim">—</span> {kicker}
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

const CHIP_LIMIT = 6;

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const titleId = `project-${project.title.replace(/\W+/g, '-').toLowerCase()}`;
  const study = caseStudyFor(project.title);
  const studyPath = study ? `/projects/${study.slug}` : null;
  const openStudy = (e) => {
    try {
      window.sessionStorage.setItem('cs-from', projectId(project.title));
    } catch (err) {
      /* storage unavailable */
    }
    linkTo(studyPath)(e);
  };
  return (
    <>
      <article id={projectId(project.title)} className="card project reveal" style={{ '--d': `${(index % 2) * 120}ms` }}>
        <div className="win-bar" aria-hidden="true">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="win-title">{project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json</span>
        </div>
        <button
          type="button"
          className="project-media"
          onClick={study ? openStudy : () => setOpen(true)}
          aria-label={study ? `Read the ${project.title} case study` : `Open ${project.title} details`}
        >
          <ProjectMedia project={project} />
          {!study && (
            <span className="media-hint">
              <FiInfo /> View details
            </span>
          )}
        </button>
        <div className="project-body">
          <div className="project-head">
            <h3>{project.title}</h3>
            <span className="tag">{project.tag}</span>
          </div>
          <p>{project.summary}</p>
          <ul className="chips">
            {project.stack.slice(0, CHIP_LIMIT).map((s) => (
              <li key={s}>{s}</li>
            ))}
            {project.stack.length > CHIP_LIMIT && (
              <li className="more" title={project.stack.slice(CHIP_LIMIT).join(', ')}>
                +{project.stack.length - CHIP_LIMIT}
              </li>
            )}
          </ul>
          <div className="project-actions">
            {study ? (
              <a className="btn primary btn-sm" href={studyPath} onClick={openStudy}>
                Read case study <FiArrowRight />
              </a>
            ) : (
              <button type="button" className="link-btn" onClick={() => setOpen(true)}>
                Details <FiArrowUpRight />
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

      {!study && (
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
      )}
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
  const [palette, setPalette] = useState(false);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((o) => !o);
      } else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Opens the Calendly popup when a link is configured; otherwise (or if it can't load) the link's own href is used.
  const bookCall = useCallback(
    (e) => {
      if (!profile.calendly || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      openCalendly(profile.calendly).catch(() => window.open(profile.calendly, '_blank', 'noopener'));
    },
    []
  );

  const copyText = useCallback(async (value, label) => {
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
  }, []);

  const paletteItems = useMemo(
    () => [
      ...NAV.map((n) => ({ id: `go-${n.id}`, group: 'Go to', label: n.file, hint: n.label, run: () => goTo(n.id) })),
      ...CASE_STUDIES.map((c) => ({ id: `cs-${c.slug}`, group: 'Projects', label: `Case study: ${c.project}`, hint: c.eyebrow, run: () => navigate(`/projects/${c.slug}`) })),
      ...projects.map((p) => ({ id: `p-${p.title}`, group: 'Projects', label: p.title, hint: p.tag, run: () => goToProject(p.title) })),
      { id: 'a-email', group: 'Actions', label: 'Copy email address', hint: profile.email, run: () => copyText(profile.email, 'Email') },
      { id: 'a-phone', group: 'Actions', label: 'Copy phone number', hint: profile.phone, run: () => copyText(profile.phone, 'Phone number') },
      { id: 'a-resume', group: 'Actions', label: 'Open resume (PDF)', run: () => window.open(resumePdf, '_blank', 'noopener') },
      { id: 'a-book', group: 'Actions', label: 'Book a call', run: () => (profile.calendly ? openCalendly(profile.calendly).catch(() => window.open(profile.calendly, '_blank', 'noopener')) : (window.location.href = `mailto:${profile.email}?subject=Intro%20call`)) },
      { id: 'a-gh', group: 'Actions', label: 'Open GitHub', run: () => window.open(profile.github, '_blank', 'noopener') },
      { id: 'a-li', group: 'Actions', label: 'Open LinkedIn', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { id: 't-mode', group: 'Theme', label: theme.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode', run: () => theme.setMode(theme.mode === 'dark' ? 'light' : 'dark') },
      ...ACCENTS.map((x) => ({ id: `t-${x.id}`, group: 'Theme', label: `Accent: ${x.label}`, hint: theme.accent === x.id ? 'current' : '', run: () => theme.setAccent(x.id) })),
      ...SCHEMES.map((x) => ({ id: `s-${x.id}`, group: 'Theme', label: `Editor theme: ${x.label}`, hint: theme.scheme === x.id ? 'current' : '', run: () => theme.setScheme(x.id) })),
    ],
    [theme, copyText]
  );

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

      <Header theme={theme} onPalette={() => setPalette(true)} />

      <main>
        {/* Hero */}
        <header className="hero" id="home">
          <div className="wrap hero-inner hero-grid">
            <div className="hero-copy">
              <span className="pill rise" style={{ '--d': '0ms' }}>
                <i className="dot" /> Available for new opportunities
              </span>
              <h1 className="rise" style={{ '--d': '120ms' }}>
                <span className="h1-pre">Hi, I'm</span> <span className="grad">{profile.name}</span>
              </h1>
              <p className="typed rise" style={{ '--d': '240ms' }}>
                <span className="c-dim">&gt;</span> {typed}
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
            <div className="hero-term rise" style={{ '--d': '300ms' }}>
              <Terminal onNavigate={goTo} theme={theme} onCopy={copyText} />
            </div>
          </div>
        </header>

        {/* About */}
        <section className="section" id="about">
          <div className="wrap">
            <SectionTitle index="01" kicker="about.md" title="A bit about me" />
            <div className="about-grid">
              <div className="win reveal left">
                <div className="win-bar">
                  <span className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="win-title">about.md</span>
                </div>
                <div className="win-body about-text">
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
              </div>
              <div className="win reveal right">
                <div className="win-bar">
                  <span className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="win-title">education.json</span>
                </div>
                <pre className="win-body code">
                  <span className="c-dim">{'{'}</span>
                  {'\n  '}
                  <span className="c-key">"degree"</span>: <span className="c-str">"{education.degree}"</span>,{'\n  '}
                  <span className="c-key">"school"</span>: <span className="c-str">"{education.school}"</span>,{'\n  '}
                  <span className="c-key">"period"</span>: <span className="c-str">"{education.period}"</span>,{'\n  '}
                  <span className="c-key">"graduated"</span>: <span className="c-kw">true</span>
                  {'\n'}
                  <span className="c-dim">{'}'}</span>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience">
          <div className="wrap">
            <SectionTitle index="02" kicker="experience.log" title="Where I've worked" />
            <ol className="timeline reveal-line">
              {experience.map((job, ji) => (
                <li className="timeline-item reveal left" key={job.company}>
                  <span className="node" />
                  <div className="card git">
                    <div className="git-meta">
                      <span className="t-hash">{['a3f9c21', '7be41d0'][ji] || 'c0ffee1'}</span>
                      {ji === 0 && <span className="t-ref">(HEAD → main)</span>}
                      <span className="period">{job.period}</span>
                    </div>
                    <div className="job-head">
                      <div>
                        <h3>{job.role}</h3>
                        <span className="company">{job.company}</span>
                      </div>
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
            <SectionTitle index="03" kicker="skills.map" title="How my systems work" />
            <p className="map-lead reveal">
              Pick a project and send a request through its real architecture. Watch it hop from the client through the API, data
              stores and third-party services, with a live trace of every step.
            </p>
            <div className="reveal zoom">
              <RequestFlow />
            </div>
            <p className="also reveal">
              <span className="c-dim">also →</span> TypeScript · JavaScript · Python · TypeORM · Redux Toolkit · RTK Query · Tailwind CSS ·
              ShadCN · REST · RBAC
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <div className="wrap">
            <SectionTitle index="04" kicker="projects.json" title="Selected work" />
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
            <span className="kicker cta-kicker reveal">
              <span className="c-dim">{'//'}</span> 05 <span className="c-dim">—</span> contact.sh
            </span>
            <div className="card cta reveal zoom">
              <div className="cta-copy">
                <h2>Have a product to build?</h2>
                <p>
                  I'm open to software engineering roles and product builds. Book a call and we'll talk through what you need, or send
                  me an email.
                </p>
              </div>
              <div className="cta-actions">
                <div className="cta-row">
                  <div className="email-field">
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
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
                  <a
                    className="btn primary"
                    href={profile.calendly || `mailto:${profile.email}?subject=${encodeURIComponent('Intro call')}`}
                    onClick={bookCall}
                  >
                    <FiCalendar /> Book a call
                  </a>
                </div>
                <div className="socials">
                  <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
                    <AiOutlineMail />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                    <BiLogoLinkedin />
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                    <AiFillGithub />
                  </a>
                  <a href={profile.phoneHref} aria-label={`Call ${profile.phone}`} title={profile.phone}>
                    <FiPhone />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>
            <span className="t-ps1">❯</span> © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="credits">
            {photoCredits.length === 1 ? 'Photo' : 'Photos'} via{' '}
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
      <CommandPalette open={palette} onClose={() => setPalette(false)} items={paletteItems} />
    </div>
  );
}
