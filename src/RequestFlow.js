import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FiCheck, FiPlay, FiRotateCcw, FiSkipForward } from 'react-icons/fi';
import { FLOWS } from './flows';
import { projects } from './data';

const STEP_MS = 1500;

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const fmt = (ms) => (ms >= 1000 ? `${(ms / 1000).toFixed(2)}s` : `${ms}ms`);

/**
 * "Life of a request": pick a project, press play, and watch a request travel through that
 * project's real architecture with a live log of what happens at every hop.
 */
export default function RequestFlow({ only }) {
  // `only` limits the journey to one project (used on case study pages); otherwise every project is listed.
  const list = useMemo(() => (only ? FLOWS.filter((f) => f.project === only) : FLOWS), [only]);
  const [pid, setPid] = useState(0);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState([]);
  const [vertical, setVertical] = useState(false);
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const iconRefs = useRef([]);
  const logRef = useRef(null);
  const autoplayed = useRef(false);

  const flow = list[pid] || list[0];
  const last = flow.steps.length - 1;
  const project = projects.find((p) => p.title === flow.project);

  // cumulative time at each step
  const cumulative = useMemo(() => {
    let t = 0;
    return flow.steps.map((s) => {
      t += s.ms;
      return t;
    });
  }, [flow]);

  // ----- geometry (layout offsets, so scroll-reveal transforms cannot skew it) -----
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const next = flow.nodes.map((_, i) => {
      const el = iconRefs.current[i];
      if (!el) return { x: 0, y: 0 };
      let x = 0;
      let y = 0;
      let cur = el;
      while (cur && cur !== track) {
        x += cur.offsetLeft;
        y += cur.offsetTop;
        cur = cur.offsetParent;
      }
      return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
    });
    setVertical(next.length > 1 && Math.abs(next[0].x - next[1].x) < 6);
    setPos((p) => (JSON.stringify(p) === JSON.stringify(next) ? p : next));
  }, [flow]);

  useLayoutEffect(() => {
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    const t = setTimeout(measure, 500);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, [measure]);

  // ----- playback -----
  const play = useCallback(() => {
    setStep(0);
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    if (step >= last) {
      setPlaying(false);
      return undefined;
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step, last]);

  // auto-run once, the first time the section is on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !autoplayed.current) {
          autoplayed.current = true;
          if (reduced()) setStep(list[0].steps.length - 1);
          else setTimeout(play, 700);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play, list]);

  const selectProject = (i) => {
    if (i === pid) return;
    setPid(i);
    setPlaying(false);
    if (reduced()) {
      setStep(list[i].steps.length - 1);
    } else {
      setStep(-1);
      setTimeout(play, 450);
    }
  };

  const stepOnce = () => {
    setPlaying(false);
    setStep((s) => (s >= last ? 0 : s + 1));
  };

  const jumpToNode = (n) => {
    const idx = flow.steps.findIndex((s) => s.node === n);
    if (idx >= 0) {
      setPlaying(false);
      setStep(idx);
    }
  };

  // keep the log scrolled to the newest line (inside its own box only)
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [step, pid]);

  const current = step >= 0 ? flow.steps[step] : null;
  const activeNode = current ? current.node : null;
  const visited = useMemo(() => {
    const set = new Set();
    for (let i = 0; i <= step; i += 1) set.add(flow.steps[i].node);
    return set;
  }, [flow, step]);
  const maxVisited = step >= 0 ? Math.max(...flow.steps.slice(0, step + 1).map((s) => s.node)) : -1;

  const packet = pos[activeNode === null ? 0 : activeNode] || { x: 0, y: 0 };
  const packetLabel = !current ? 'request' : current.response ? '200 OK' : step === 0 ? 'request' : 'payload';
  const base = pos.map((p) => `${p.x},${p.y}`).join(' ');
  const done = pos
    .slice(0, Math.max(0, maxVisited) + 1)
    .map((p) => `${p.x},${p.y}`)
    .join(' ');

  const CurrentIcon = current ? flow.nodes[current.node].icon : null;

  return (
    <div className="flow" ref={rootRef}>
      {list.length > 1 && (
        <div className="flow-tabs" role="tablist" aria-label={only ? 'Choose a scenario' : 'Choose a project'}>
          {list.map((f, i) => (
            <button
              key={f.tab || f.project}
              type="button"
              role="tab"
              aria-selected={i === pid}
              className={`flow-tab ${i === pid ? 'on' : ''}`}
              onClick={() => selectProject(i)}
            >
              {f.tab || f.project}
            </button>
          ))}
        </div>
      )}

      <div className="flow-card">
        <div className="flow-head">
          <span className="c-dim">scenario</span> <span className="c-str">“{flow.scenario}”</span>
        </div>

        <div className={`flow-track ${vertical ? 'is-vertical' : ''}`} ref={trackRef} style={{ '--n': flow.nodes.length }}>
          <svg className="flow-wire" width="100%" height="100%" aria-hidden="true">
            <polyline points={base} className="wire-base" />
            <polyline points={done} className="wire-done" />
          </svg>
          {flow.nodes.map((n, i) => {
            const I = n.icon;
            const state = i === activeNode ? 'active' : visited.has(i) ? 'done' : '';
            return (
              <button type="button" key={`${flow.tab || flow.project}-${n.label}`} className={`flow-node ${state}`} onClick={() => jumpToNode(i)}>
                <span
                  className="flow-icon"
                  ref={(el) => {
                    iconRefs.current[i] = el;
                  }}
                >
                  <I aria-hidden="true" />
                </span>
                <span className="flow-text">
                  <strong>{n.label}</strong>
                  <em>{n.sub}</em>
                </span>
              </button>
            );
          })}
          <span
            className={`flow-packet ${current && current.response ? 'response' : ''}`}
            style={{ transform: `translate(${packet.x}px, ${packet.y}px)` }}
            aria-hidden="true"
          >
            <span className="flow-packet-label">{packetLabel}</span>
          </span>
        </div>

        <div className="flow-controls">
          <button type="button" className="btn primary flow-play" onClick={play} disabled={playing}>
            {step < 0 ? <FiPlay /> : <FiRotateCcw />} {playing ? 'Running…' : step < 0 ? 'Send request' : 'Replay'}
          </button>
          <button type="button" className="btn ghost flow-next" onClick={stepOnce}>
            <FiSkipForward /> Step
          </button>
          <span className="flow-progress" aria-live="polite">
            {step < 0 ? `${flow.steps.length} hops` : `hop ${step + 1} / ${flow.steps.length}`}
          </span>
        </div>

        <div className="flow-detail">
          <div className="flow-step" aria-live="polite">
            {current ? (
              <>
                <div className="flow-step-top">
                  <span className="flow-step-icon">
                    <CurrentIcon aria-hidden="true" />
                  </span>
                  <span className="flow-step-meta">
                    <span className="c-dim">
                      step {step + 1}/{flow.steps.length} · {flow.nodes[current.node].label}
                    </span>
                    <h3>{current.title}</h3>
                  </span>
                </div>
                <p>{current.caption}</p>
              </>
            ) : (
              <>
                <div className="flow-step-top">
                  <span className="flow-step-meta">
                    <span className="c-dim">ready</span>
                    <h3>Trace a real request through {flow.project}</h3>
                  </span>
                </div>
                <p>
                  Press <b>Send request</b> to watch it travel through each service, or click any node to jump to it. Pick another
                  project above to see a different architecture.
                </p>
              </>
            )}
          </div>

          <div className="win term flow-log">
            <div className="win-bar">
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="win-title">trace · {flow.project.toLowerCase()}</span>
            </div>
            <div className="flow-log-body" ref={logRef}>
              {step < 0 && <div className="t-dim">waiting for a request…</div>}
              {flow.steps.slice(0, step + 1).map((s, i) => (
                <div className="flow-log-line" key={`${flow.tab || flow.project}-${i}`}>
                  <span className="t-dim">+{fmt(cumulative[i])}</span>
                  <span className="t-key">{flow.nodes[s.node].label}</span>
                  <span>{s.log}</span>
                </div>
              ))}
              {step === last && !playing && (
                <div className="flow-log-line flow-done">
                  <FiCheck aria-hidden="true" /> <span>done · total {fmt(cumulative[last])}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {project && (
          <ul className="chips flow-stack" aria-label={`${flow.project} stack`}>
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
