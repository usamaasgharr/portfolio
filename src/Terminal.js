import React, { useCallback, useEffect, useRef, useState } from 'react';
import resumePdf from './assets/Resume.pdf';
import { profile, about, skills, projects, experience, education } from './data';
import { ACCENTS, SCHEMES } from './theme';

const COMMIT = ['a3f9c21', '7be41d0'];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SECTIONS = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
const THEMES = ['light', 'dark', ...ACCENTS.map((a) => a.id)];
const EDITOR_THEMES = SCHEMES.map((x) => x.id);

/** Boot script typed out automatically on load. */
const BOOT = ['whoami', 'ls stack/', 'status'];

export default function Terminal({ onNavigate, theme, onCopy }) {
  const [lines, setLines] = useState([]); // {kind:'cmd'|'out', node}
  const [typing, setTyping] = useState(null); // string being typed, or null
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState('');
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const history = useRef([]);
  const histIdx = useRef(-1);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const push = useCallback((...items) => setLines((l) => [...l, ...items]), []);
  const out = (node) => ({ kind: 'out', node });
  const jump = (id, label) => (
    <button type="button" className="t-cmd t-jump" onClick={() => onNavigate(id)}>
      → jump to {label}
    </button>
  );

  const Cmd = ({ c, children }) => (
    <button type="button" className="t-cmd" onClick={() => run(c)}>
      {children || c}
    </button>
  );

  const outputFor = useCallback(
    (raw) => {
      const [cmd, ...args] = raw.trim().split(/\s+/);
      const arg = args.join(' ');
      switch ((cmd || '').toLowerCase()) {
        case '':
          return [];
        case 'help':
        case '?':
          return [
            out(
              <div className="t-block">
                <div className="t-dim">Available commands</div>
                {[
                  ['about', 'who I am'],
                  ['skills', 'the architecture map'],
                  ['projects', 'things I have built'],
                  ['experience', 'git log of my career'],
                  ['contact', 'get in touch'],
                  ['resume', 'open my CV (PDF)'],
                  ['theme <name>', 'try: dracula · nord · tokyo-night (or `theme list`)'],
                  ['clear', 'wipe the screen'],
                ].map(([c, d]) => (
                  <div className="t-row" key={c}>
                    <span className="t-key">{c.startsWith('theme') ? c : <Cmd c={c} />}</span>
                    <span className="t-dim">{d}</span>
                  </div>
                ))}
              </div>
            ),
          ];
        case 'whoami':
          return [
            out(
              <div className="t-block">
                <div>
                  <span className="t-str">{profile.name.toLowerCase().replace(' ', '-')}</span> <span className="t-dim">·</span> {profile.role}{' '}
                  <span className="t-dim">·</span> {profile.location}
                </div>
                <div className="t-dim">NestJS · Next.js · React Native · PostgreSQL · AI integrations</div>
              </div>
            ),
          ];
        case 'about':
        case 'cat':
          if (cmd === 'cat' && arg && !/^about/.test(arg)) {
            return [out(<span className="t-err">cat: {arg}: no such file. try `ls`</span>)];
          }
          return [out(<div className="t-block">{about[0]}{jump('about', 'about.md')}</div>)];
        case 'ls':
          return [
            out(
              <div className="t-files">
                {SECTIONS.map((s) => (
                  <button type="button" key={s} className="t-cmd" onClick={() => onNavigate(s)}>
                    {s}/
                  </button>
                ))}
              </div>
            ),
          ];
        case 'skills':
          return [
            out(
              <div className="t-block">
                {skills.map((g) => (
                  <div className="t-row" key={g.group}>
                    <span className="t-key">{g.group.toLowerCase()}</span>
                    <span className="t-dim">{g.items.slice(0, 5).join(', ')}</span>
                  </div>
                ))}
                {jump('skills', 'skills.map')}
              </div>
            ),
          ];
        case 'projects':
          return [
            out(
              <div className="t-block">
                {projects.map((p, i) => (
                  <div className="t-row" key={p.title}>
                    <span className="t-key">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      {p.title} <span className="t-dim">— {p.tag}</span>
                    </span>
                  </div>
                ))}
                {jump('projects', 'projects.json')}
              </div>
            ),
          ];
        case 'experience':
        case 'log':
        case 'git':
          return [
            out(
              <div className="t-block">
                {experience.map((j, i) => (
                  <div key={j.company} className="t-commit">
                    <span className="t-hash">{COMMIT[i]}</span>
                    {i === 0 && <span className="t-ref"> (HEAD → main)</span>} {j.role} <span className="t-dim">@ {j.company}</span>
                    <div className="t-dim t-indent">{j.period}</div>
                  </div>
                ))}
                <div className="t-commit">
                  <span className="t-hash">1c05e9a</span> {education.degree} <span className="t-dim">@ {education.school}</span>
                  <div className="t-dim t-indent">{education.period}</div>
                </div>
                {jump('experience', 'experience.log')}
              </div>
            ),
          ];
        case 'education':
          return [out(<div>{education.degree} <span className="t-dim">· {education.school} · {education.period}</span></div>)];
        case 'contact':
        case 'hire':
          return [
            out(
              <div className="t-block">
                <div className="t-row">
                  <span className="t-key">email</span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <div className="t-row">
                  <span className="t-key">phone</span>
                  <a href={profile.phoneHref}>{profile.phone}</a>
                </div>
                <div className="t-row">
                  <span className="t-key">github</span>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">usamaasgharr</a>
                </div>
                <div className="t-row">
                  <span className="t-key">linkedin</span>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">usamaasgharr</a>
                </div>
                {cmd === 'hire' && <div className="t-ok">great choice. let's talk.</div>}
                {jump('contact', 'contact.sh')}
              </div>
            ),
          ];
        case 'resume':
        case 'cv':
          window.open(resumePdf, '_blank', 'noopener');
          return [out(<span className="t-ok">→ opening resume.pdf in a new tab</span>)];
        case 'github':
          window.open(profile.github, '_blank', 'noopener');
          return [out(<span className="t-ok">→ opening github.com/usamaasgharr</span>)];
        case 'linkedin':
          window.open(profile.linkedin, '_blank', 'noopener');
          return [out(<span className="t-ok">→ opening linkedin.com/in/usamaasgharr</span>)];
        case 'status':
          return [
            out(
              <div>
                <span className="t-dot" /> <span className="t-ok">available for new opportunities</span>
              </div>
            ),
          ];
        case 'theme': {
          const name = arg.toLowerCase();
          if (!name || name === 'list')
            return [
              out(
                <div>
                  <div className="t-dim">modes + accents: {THEMES.join(' | ')}</div>
                  <div className="t-dim">editor themes: {EDITOR_THEMES.join(' | ')}</div>
                </div>
              ),
            ];
          if (name === 'light' || name === 'dark') themeRef.current.setMode(name);
          else if (THEMES.includes(name)) themeRef.current.setAccent(name);
          else if (EDITOR_THEMES.includes(name)) themeRef.current.setScheme(name);
          else return [out(<span className="t-err">theme: unknown "{arg}". try `theme list`</span>)];
          return [out(<span className="t-ok">→ theme set to {name}</span>)];
        }
        case 'copy':
          onCopy(profile.email, 'Email');
          return [out(<span className="t-ok">→ email copied</span>)];
        case 'sudo':
          return [out(<span className="t-err">nice try. this portfolio is read-only (but I am open to offers).</span>)];
        case 'exit':
          return [out(<span className="t-dim">there is no escape. type `help`.</span>)];
        default:
          return [
            out(
              <span className="t-err">
                command not found: {cmd}. type <Cmd c="help" />
              </span>
            ),
          ];
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onNavigate, onCopy]
  );

  const run = useCallback(
    (raw) => {
      const text = raw.trim();
      if (!text) {
        push({ kind: 'cmd', node: '' });
        return;
      }
      if (text === 'clear') {
        setLines([]);
        return;
      }
      history.current.push(text);
      histIdx.current = history.current.length;
      push({ kind: 'cmd', node: text }, ...outputFor(text));
    },
    [outputFor, push]
  );

  // Auto-typed boot sequence.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (reduced()) {
        BOOT.forEach((c) => {
          setLines((l) => [...l, { kind: 'cmd', node: c }, ...outputFor(c)]);
        });
        setReady(true);
        return;
      }
      await wait(500);
      for (const c of BOOT) {
        if (cancelled) return;
        for (let i = 1; i <= c.length; i += 1) {
          if (cancelled) return;
          setTyping(c.slice(0, i));
          await wait(45 + Math.random() * 40);
        }
        await wait(220);
        if (cancelled) return;
        setTyping(null);
        setLines((l) => [...l, { kind: 'cmd', node: c }, ...outputFor(c)]);
        await wait(420);
      }
      if (!cancelled) {
        setLines((l) => [...l, out(<span className="t-dim">type `help` for commands, or tap one below.</span>)]);
        setReady(true);
      }
    })();
    return () => {
      cancelled = true;
      setTyping(null);
      setLines([]);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typing]);

  const submit = (e) => {
    e.preventDefault();
    run(value);
    setValue('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx.current > 0) histIdx.current -= 1;
      setValue(history.current[histIdx.current] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx.current < history.current.length) histIdx.current += 1;
      setValue(history.current[histIdx.current] || '');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="win term" onClick={() => ready && inputRef.current && inputRef.current.focus({ preventScroll: true })}>
      <div className="win-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="win-title">usama@portfolio: ~</span>
      </div>
      <div className="term-body" ref={bodyRef} role="log" aria-live="polite">
        {lines.map((l, i) =>
          l.kind === 'cmd' ? (
            <div className="t-line" key={i}>
              <span className="t-ps1">❯</span> <span>{l.node}</span>
            </div>
          ) : (
            <div className="t-out" key={i}>
              {l.node}
            </div>
          )
        )}
        {typing !== null && (
          <div className="t-line">
            <span className="t-ps1">❯</span> <span>{typing}</span>
            <b className="caret" />
          </div>
        )}
        {ready && (
          <form className="t-line t-form" onSubmit={submit}>
            <span className="t-ps1">❯</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              aria-label="Terminal command"
              placeholder="type a command…"
            />
          </form>
        )}
      </div>
      <div className="term-chips" aria-label="Quick commands">
        {['help', 'skills', 'projects', 'experience', 'contact'].map((c) => (
          <button type="button" key={c} onClick={() => ready && run(c)} disabled={!ready}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
