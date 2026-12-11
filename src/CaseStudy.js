import React, { useEffect } from 'react';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCalendar } from 'react-icons/fi';
import avatar from './assets/images/avatar.png';
import RequestFlow from './RequestFlow';
import { ThemePicker, useTheme } from './theme';
import { useReveal } from './effects';
import { openCalendly } from './calendly';
import { linkTo } from './router';
import { CASE_STUDIES, caseStudyBySlug } from './caseStudies';
import { photoCredits, profile, projects } from './data';

const jump = (id) => (e) => {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

function book(e) {
  if (!profile.calendly) return;
  e.preventDefault();
  openCalendly(profile.calendly).catch(() => window.open(profile.calendly, '_blank', 'noopener'));
}

const bookHref = profile.calendly || `mailto:${profile.email}?subject=${encodeURIComponent('Intro call')}`;

function CaseHeader({ theme }) {
  return (
    <header className="site-header solid cs-header">
      <div className="wrap header-inner">
        <a href="/" className="brand" onClick={linkTo('/')} aria-label="Home">
          <span className="brand-mark" aria-hidden="true">
            <img src={avatar} alt="" width="40" height="40" />
          </span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <a href="/#projects" className="cs-back" onClick={linkTo('/#projects')}>
          <FiArrowLeft /> All projects
        </a>
        <span className="cs-header-actions">
          <ThemePicker {...theme} />
          <a className="btn primary cs-header-cta" href={bookHref} onClick={book}>
            <FiCalendar /> Book a call
          </a>
        </span>
      </div>
    </header>
  );
}

export default function CaseStudy({ slug }) {
  const theme = useTheme();
  useReveal();
  const cs = caseStudyBySlug(slug);
  const project = cs && projects.find((p) => p.title === cs.project);

  useEffect(() => {
    window.scrollTo(0, 0);
    const before = document.title;
    if (cs) document.title = `${cs.project} case study | ${profile.name}`;
    return () => {
      document.title = before;
    };
  }, [cs]);

  const shell = (children) => (
    <div className="app">
      <div className="bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="grid" />
        <span className="noise" />
      </div>
      <CaseHeader theme={theme} />
      {children}
    </div>
  );

  if (!cs || !project) {
    return shell(
      <main className="cs">
        <div className="wrap cs-missing">
          <h1>Case study not found</h1>
          <p>That project doesn't have a case study yet.</p>
          <a className="btn primary" href="/#projects" onClick={linkTo('/#projects')}>
            <FiArrowLeft /> Back to projects
          </a>
        </div>
      </main>
    );
  }

  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(cs) + 1) % CASE_STUDIES.length];
  const nextProject = projects.find((p) => p.title === next.project);
  const sections = [
    ['overview', 'Overview'],
    ['decisions', 'Key decisions'],
    ['journey', 'How it works'],
    ['features', 'Features'],
    ['stack', 'Stack'],
  ].filter(([id]) => id !== 'features' || project.highlights.length > 0);

  return shell(
    <>
      <nav className="cs-subnav" aria-label={`${cs.project} sections`}>
        <div className="wrap cs-subnav-inner">
          <strong>{cs.project}</strong>
          <ul>
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={jump(id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="cs">
        <section className="cs-hero">
          <div className="wrap">
            <span className="kicker cs-eyebrow">
              <span className="c-dim">{'//'}</span> case study <span className="c-dim">—</span> {cs.eyebrow}
            </span>
            <h1>{cs.project}</h1>
            <p className="cs-tagline">{cs.tagline}</p>
            <div className="cs-links">
              {cs.links.map((l, i) => (
                <a
                  key={l.url}
                  className={`btn ${i === 0 ? 'primary' : 'ghost'}`}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label} <FiArrowUpRight />
                </a>
              ))}
              <a className="btn ghost" href={bookHref} onClick={book}>
                Discuss a similar project <FiArrowRight />
              </a>
            </div>
            {project.image && (
              <div className="win cs-shot">
                <div className="win-bar" aria-hidden="true">
                  <span className="dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="win-title">{cs.slug}.json</span>
                </div>
                <img src={project.image} alt={`${cs.project}`} />
              </div>
            )}
          </div>
        </section>

        <section className="cs-section" id="overview">
          <div className="wrap">
            <ul className="cs-tiles reveal" style={{ '--tiles': cs.tiles.length }}>
              {cs.tiles.map((t) => (
                <li key={t.label}>
                  <strong>{t.value}</strong>
                  <span>{t.label}</span>
                </li>
              ))}
            </ul>

            <p className="cs-role reveal">
              <span className="kicker">My role</span> {cs.role}
            </p>

            <div className="cs-cols">
              <div className="reveal">
                <h2>The problem</h2>
                {cs.problem.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <div className="reveal">
                <h2>What I built</h2>
                {cs.built.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="cs-section" id="decisions">
          <div className="wrap">
            <h2 className="cs-h reveal">Key decisions</h2>
            <ol className="cs-decisions">
              {cs.decisions.map((d, i) => (
                <li key={d.title} className="card reveal" style={{ '--d': `${i * 80}ms` }}>
                  <span className="cs-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="cs-section" id="journey">
          <div className="wrap">
            <h2 className="cs-h reveal">How it works</h2>
            <p className="cs-sub reveal">
              Send a request through the real architecture and watch it hop through each service, with a live trace of every step.
            </p>
            {cs.note && <p className="cs-note reveal">{cs.note}</p>}
            <div className="reveal zoom">
              <RequestFlow only={cs.project} />
            </div>
          </div>
        </section>

        {project.highlights.length > 0 && (
          <section className="cs-section" id="features">
            <div className="wrap">
              <h2 className="cs-h reveal">Everything it does</h2>
              <ol className="cs-features">
                {project.highlights.map((h, i) => (
                  <li key={h} className="reveal" style={{ '--d': `${(i % 3) * 70}ms` }}>
                    <span className="cs-num">{String(i + 1).padStart(2, '0')}</span>
                    <p>{h}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <section className="cs-section" id="stack">
          <div className="wrap">
            <h2 className="cs-h reveal">Built with</h2>
            <ul className="chips reveal">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cs-section">
          <div className="wrap">
            <div className="card cta reveal zoom">
              <div className="cta-copy">
                <h2>Need something similar?</h2>
                <p>I build web, mobile and backend products on my own, from schema to deployment. Book a call and tell me what you are planning.</p>
              </div>
              <div className="cta-actions">
                <div className="cta-row">
                  <a className="btn primary" href={bookHref} onClick={book}>
                    <FiCalendar /> Book a call
                  </a>
                  <a className="btn ghost" href={`mailto:${profile.email}`}>
                    Email me
                  </a>
                </div>
              </div>
            </div>

            <a
              className="card cs-next reveal"
              href={`/projects/${next.slug}`}
              onClick={linkTo(`/projects/${next.slug}`)}
            >
              <span className="kicker">Next case study</span>
              <strong>{next.project}</strong>
              <span>{nextProject && nextProject.tag}</span>
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>
            <span className="t-ps1">❯</span> © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="credits">
            Photos via{' '}
            {photoCredits.map((c, i) => (
              <React.Fragment key={c.name}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  {c.name}
                </a>
                {i < photoCredits.length - 1 ? ', ' : ' '}
              </React.Fragment>
            ))}
            on Unsplash
          </span>
        </div>
      </footer>
    </>
  );
}

