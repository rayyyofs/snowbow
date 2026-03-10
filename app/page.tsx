'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Snowfall from '@/components/Snowfall';

type PlanningMode = 'explore' | 'compare' | 'powder';

const MODE_HINTS: Record<PlanningMode, string> = {
  explore: "We'll find where the snow lines up with your schedule.",
  compare: "I'm torn between a few resorts",
  powder: "Dates flexible, show me where it's snowing",
};

const EXPLORE_WINDOW_OPTS = [
  'This weekend',
  'Next weekend',
  'In 2 weeks',
  'In 4–6 weeks',
  'February',
  'March',
  'April',
];

const COMPARE_WINDOW_OPTS = [
  ...EXPLORE_WINDOW_OPTS,
  'Dates are flexible',
];

const POWDER_WINDOW_OPTS = [
  'This weekend',
  'Next weekend',
  'Within 2 weeks',
];

const PASS_OPTS = [
  'Ikon Pass',
  'Ikon Base Pass',
  'Epic Pass',
  'Epic Local Pass',
  "I don't have a pass yet",
];

const RESORT_CHIPS = [
  'Jackson Hole',
  'Snowbird',
  'Mammoth',
  'Steamboat',
  'Park City',
  'Deer Valley',
  'Alta',
  'Aspen',
  'Big Sky',
  'Taos',
  'Palisades Tahoe',
  'Winter Park',
  'Copper',
  'Sun Valley',
  'Vail',
  'Breckenridge',
  'Beaver Creek',
  'Heavenly',
  'Stowe',
  'Northstar',
];

const DEFAULT_SELECTED_CHIPS = ['Jackson Hole', 'Snowbird', 'Mammoth'];

function scrollToGate() {
  document.getElementById('gate-section')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Home() {
  const [currentMode, setCurrentMode] = useState<PlanningMode>('explore');
  const [city, setCity] = useState('');
  const [windowVal, setWindowVal] = useState('Next weekend');
  const [pass, setPass] = useState('Ikon Pass');
  const [compareWindow, setCompareWindow] = useState('Next weekend');
  const [selectedChips, setSelectedChips] = useState<string[]>(DEFAULT_SELECTED_CHIPS);
  const [chipShake, setChipShake] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [gateSuccess, setGateSuccess] = useState(false);
  const [surveyVisible, setSurveyVisible] = useState(false);
  const [q1Answer, setQ1Answer] = useState<string | null>(null);
  const [q2Answer, setQ2Answer] = useState<string | null>(null);
  const gateSectionRef = useRef<HTMLElement>(null);
  const surveySectionRef = useRef<HTMLElement>(null);

  const windowLabel =
    currentMode === 'explore'
      ? 'When'
      : currentMode === 'powder'
        ? 'Earliest I can go'
        : '';

  const windowOpts =
    currentMode === 'explore'
      ? EXPLORE_WINDOW_OPTS
      : currentMode === 'compare'
        ? COMPARE_WINDOW_OPTS
        : POWDER_WINDOW_OPTS;

  const safeWindowVal = windowOpts.includes(windowVal) ? windowVal : windowOpts[0];

  useEffect(() => {
    if (!windowOpts.includes(windowVal)) setWindowVal(windowOpts[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only sync when mode changes
  }, [currentMode]);

  const submitLabel =
    currentMode === 'explore'
      ? 'Show me where to go'
      : currentMode === 'compare'
        ? 'Compare these resorts'
        : 'Show me where the powder is';

  const showWindowField = currentMode !== 'compare';
  const showChipArea = currentMode === 'compare';
  const showCompareDateRow = currentMode === 'compare';

  const toggleChip = useCallback((resort: string) => {
    setSelectedChips((prev) => {
      const isSelected = prev.includes(resort);
      if (!isSelected && prev.length >= 4) {
        setChipShake(resort);
        setTimeout(() => setChipShake(null), 400);
        return prev;
      }
      if (isSelected) return prev.filter((r) => r !== resort);
      return [...prev, resort];
    });
  }, []);

  const handleHeroSubmit = useCallback(() => {
    scrollToGate();
  }, []);

  const handleSubmitEmail = useCallback(() => {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setEmailError(true);
      return;
    }
    setEmailError(false);
    setGateSuccess(true);
    setSurveyVisible(true);
    setTimeout(() => {
      surveySectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  }, [email]);

  const pickQ = useCallback((answer: string, qId: 'q1' | 'q2') => {
    if (qId === 'q1') setQ1Answer(answer);
    else setQ2Answer(answer);
  }, []);

  const answeredCount = (q1Answer ? 1 : 0) + (q2Answer ? 1 : 0);
  const showSurveyDone = answeredCount >= 2;

  const skipSurvey = useCallback(() => setSurveyVisible(false), []);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <div className="app-content">
      <nav className="nav">
        <div className="logo">Sno<b>bow</b></div>
        <button type="button" className="nav-btn" onClick={scrollToGate}>
          Get early access
        </button>
      </nav>

      <section className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">For Ikon &amp; Epic pass holders who fly to ski</p>

          <h1 className="hero-h1">
            Which <span className="accent">ski resort</span>
            <br />
            deserves your flights
            <br />
            this season.
          </h1>

          <p className="hero-sub">
            Snow forecast, historical reliability, and rough travel cost — compared across every
            resort on your pass, tuned to where you&apos;re flying from.
          </p>

          <div className="form-wrap">
          <div className="mode-seg">
            {(['explore', 'compare', 'powder'] as const).map((mode) => {
              const isOn = currentMode === mode;
              const labels = {
                explore: 'Find me the right mountain',
                compare: 'Help me compare',
                powder: 'I need powder now',
              };
              return (
                <button
                  key={mode}
                  type="button"
                  className={`mseg ${isOn ? 'on' : ''}`}
                  onClick={() => setCurrentMode(mode)}
                >
                  <span className="mseg-icon" aria-hidden>
                    {mode === 'explore' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    )}
                    {mode === 'powder' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                        <path d="M12 6v2M12 10v2M12 14v2M9 8v2M9 12v2M15 8v2M15 12v2" />
                      </svg>
                    )}
                    {mode === 'compare' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2v4" />
                        <path d="M6 6l6 4 6-4" />
                        <path d="M6 6v12" />
                        <path d="M18 6v12" />
                        <path d="M6 18h12" />
                      </svg>
                    )}
                  </span>
                  <span className="mseg-title">{labels[mode]}</span>
                  <span className="mseg-sub">{MODE_HINTS[mode]}</span>
                </button>
              );
            })}
          </div>

          <div className="fields-card">
            <div className="fields-row">
              <div className="fld">
                <span className="fld-lbl">Flying from</span>
                <input
                  type="text"
                  placeholder="Austin, TX"
                  autoComplete="off"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className="fld-divider" />
              {showWindowField && (
                <>
                  <div className="fld">
                    <span className="fld-lbl">{windowLabel}</span>
                    <select
                      value={safeWindowVal}
                      onChange={(e) => setWindowVal(e.target.value)}
                    >
                      {windowOpts.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="fld-divider" />
                </>
              )}
              <div className="fld">
                <span className="fld-lbl">Your pass</span>
                <select value={pass} onChange={(e) => setPass(e.target.value)}>
                  {PASS_OPTS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {showCompareDateRow && (
              <div style={{ borderTop: '1px solid var(--border)' }}>
                <div className="fields-row">
                  <div className="fld">
                    <span className="fld-lbl">When are you thinking?</span>
                    <select
                      value={compareWindow}
                      onChange={(e) => setCompareWindow(e.target.value)}
                    >
                      {COMPARE_WINDOW_OPTS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {showChipArea && (
              <div className="chip-area show">
                <p className="chip-lbl">Pick 2–4 resorts to compare</p>
                <div className="chips">
                  {RESORT_CHIPS.map((resort) => (
                    <button
                      key={resort}
                      type="button"
                      className={`chip ${selectedChips.includes(resort) ? 'sel' : ''} ${chipShake === resort ? 'shake' : ''}`}
                      onClick={() => toggleChip(resort)}
                    >
                      {resort}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              className="form-submit"
              onClick={handleHeroSubmit}
            >
              {submitLabel}
            </button>
          </div>

          <p className="form-note">
            Not selling flights or hotels — just the comparison you&apos;ve been doing manually.
          </p>
        </div>

        <div className="proof">
          <div className="avs">
            <div className="av" style={{ background: '#2A7DBF' }}>J</div>
            <div className="av" style={{ background: '#0ABFCC' }}>M</div>
            <div className="av" style={{ background: '#5B6EBF' }}>S</div>
          </div>
          <span className="proof-text">Used by 200+ pass holders this season</span>
        </div>

        <div className="scroll-cue">
          <span className="scroll-lbl">Scroll</span>
          <div className="scroll-line" />
        </div>
        </div>
      </section>

      <section className="reddit-section">
        <div className="sw">
          <p className="sec-label">From r/ikon and r/skiing, every week</p>
          <h2 className="sec-h2">The research spiral every fly-to skier knows.</h2>

          <div className="rc-grid">
            <article className="rc">
              <div className="rc-top">
                <div className="rc-vote">
                  <span className="up-arr">▲</span>
                  <span className="rc-num">214</span>
                  <span className="dn-arr">▼</span>
                </div>
                <div>
                  <div className="rc-sub">r/ikon</div>
                  <div className="rc-user">u/flyer_skier_dfw · 2 days ago</div>
                </div>
              </div>
              <p className="rc-body">
                Flying from Dallas, have Ikon Pass. Trying to pick between Steamboat, Winter Park,
                or Snowbird for mid-Feb.{' '}
                <strong>
                  Is there a good way to compare these without just guessing based on whatever
                  OpenSnow says the day I look?
                </strong>{' '}
                Flights are like $100 cheaper to Denver so leaning that way but not sure if
                it&apos;s worth it snow-wise.
              </p>
              <div className="rc-foot">
                <span>58 comments</span>
                <span>share</span>
              </div>
            </article>

            <article className="rc">
              <div className="rc-top">
                <div className="rc-vote">
                  <span className="up-arr">▲</span>
                  <span className="rc-num">312</span>
                  <span className="dn-arr">▼</span>
                </div>
                <div>
                  <div className="rc-sub">r/skiing</div>
                  <div className="rc-user">u/ikon_or_bust · 1 day ago</div>
                </div>
              </div>
              <p className="rc-body">
                Every year same story. I wait for the storm.{' '}
                <strong>Storm hits Mammoth — flights jump to $580 each way.</strong> Hotels gone
                or $600/night. By the time you know it&apos;s good it&apos;s already too expensive
                to actually go.
              </p>
              <div className="rc-foot">
                <span>67 comments</span>
                <span>share</span>
              </div>
            </article>

            <article className="rc">
              <div className="rc-top">
                <div className="rc-vote">
                  <span className="up-arr">▲</span>
                  <span className="rc-num">89</span>
                  <span className="dn-arr">▼</span>
                </div>
                <div>
                  <div className="rc-sub">r/ikon</div>
                  <div className="rc-user">u/texan_on_skis · 3 days ago</div>
                </div>
              </div>
              <p className="rc-body">
                Flying from Austin. Jackson looks incredible but $700 RT. Mammoth cheaper but
                snow?{' '}
                <strong>
                  Spent 2 hours on OpenSnow + Google Flights. Still no idea what the right call
                  is.
                </strong>{' '}
                Someone just tell me where to go lol
              </p>
              <div className="rc-foot">
                <span>203 comments</span>
                <span>share</span>
              </div>
            </article>

            <article className="rc rc-cancel">
              <div className="rc-top">
                <div className="rc-vote">
                  <span className="up-arr">▲</span>
                  <span className="rc-num">441</span>
                  <span className="dn-arr">▼</span>
                </div>
                <div>
                  <div className="rc-sub">r/skiing</div>
                  <div className="rc-user">u/booked_and_nervous · 5 hrs ago</div>
                </div>
              </div>
              <p className="rc-body">
                Booked Copper for next weekend, flights and hotel already paid. 10-day forecast
                looks rough — maybe 2&quot; in the next week.{' '}
                <strong>
                  Should I try to cancel or just go? How do you decide when conditions look
                  borderline?
                </strong>{' '}
                Refundable hotel but flights are not.
              </p>
              <div className="rc-foot">
                <span>97 comments</span>
                <span>share</span>
                <span className="rc-badge">Should I cancel?</span>
              </div>
            </article>
          </div>

          <p className="bridge">
            <strong>Snobow answers these questions in 30 seconds.</strong> Snow reliability,
            travel effort, and pass access — compared, from your city, on your pass.
          </p>
        </div>
      </section>

      <section
        id="gate-section"
        ref={gateSectionRef}
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100vh',
          background: '#0E2038',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 24px',
          overflow: 'hidden',
        }}
      >
        {/* BACKGROUND ROWS */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            opacity: 0.5,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          {/* top vignette */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '32%',
              background: 'linear-gradient(to bottom, #0E2038, transparent)',
              zIndex: 2,
            }}
          />
          {/* bottom vignette */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '32%',
              background: 'linear-gradient(to top, #0E2038, transparent)',
              zIndex: 2,
            }}
          />

          <div style={{ width: '100%', maxWidth: 1000, margin: '0 auto' }}>
            {/* ROW 1: Snowbird */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                background: 'rgba(255,255,255,0.015)',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 5 }}>Snowbird</div>
                <div style={{ display: 'flex', gap: 5 }}>
                  <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, color: 'rgba(10,191,204,0.7)', background: 'rgba(10,191,204,0.08)', border: '1px solid rgba(10,191,204,0.15)' }}>Ikon Pass</span>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.07)' }}>Salt Lake City</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginRight: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Recent</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>34&quot;</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>10-Day</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>18&quot;</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52, filter: 'blur(5px)', opacity: 0.7 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Flight</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>~$310</span>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1, padding: '6px 10px', borderRadius: 7, filter: 'blur(5px)', opacity: 0.7, background: 'rgba(34,197,94,0.15)', color: 'rgba(34,197,94,0.7)', border: '1px solid rgba(34,197,94,0.2)' }}>GO</div>
            </div>

            {/* ROW 2: Jackson Hole */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: 'rgba(255,255,255,0.015)',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 5 }}>Jackson Hole</div>
                <div style={{ display: 'flex', gap: 5 }}>
                  <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, color: 'rgba(10,191,204,0.7)', background: 'rgba(10,191,204,0.08)', border: '1px solid rgba(10,191,204,0.15)' }}>Ikon Pass</span>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.07)' }}>Jackson, WY</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginRight: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Recent</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>28&quot;</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>10-Day</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>12&quot;</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52, filter: 'blur(5px)', opacity: 0.7 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Flight</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>~$490</span>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1, padding: '6px 10px', borderRadius: 7, filter: 'blur(5px)', opacity: 0.7, background: 'rgba(34,197,94,0.15)', color: 'rgba(34,197,94,0.7)', border: '1px solid rgba(34,197,94,0.2)' }}>GO</div>
            </div>

            {/* ROW 3: Mammoth */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: 'rgba(255,255,255,0.015)',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 5 }}>Mammoth Mountain</div>
                <div style={{ display: 'flex', gap: 5 }}>
                  <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, color: 'rgba(10,191,204,0.7)', background: 'rgba(10,191,204,0.08)', border: '1px solid rgba(10,191,204,0.15)' }}>Ikon Pass</span>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.07)' }}>Mammoth Lakes</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginRight: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Recent</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>11&quot;</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>10-Day</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>6&quot;</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52, filter: 'blur(5px)', opacity: 0.7 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Flight</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>~$380</span>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1, padding: '6px 10px', borderRadius: 7, filter: 'blur(5px)', opacity: 0.7, background: 'rgba(245,158,11,0.12)', color: 'rgba(245,158,11,0.65)', border: '1px solid rgba(245,158,11,0.2)' }}>WATCH</div>
            </div>

            {/* ROW 4: Breckenridge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: 'rgba(255,255,255,0.015)',
                filter: 'blur(3px)',
                opacity: 0.3,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 5 }}>Breckenridge</div>
                <div style={{ display: 'flex', gap: 5 }}>
                  <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, color: 'rgba(99,160,255,0.7)', background: 'rgba(99,160,255,0.08)', border: '1px solid rgba(99,160,255,0.15)' }}>Epic Pass</span>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.07)' }}>Denver, CO</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginRight: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>Recent</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>9&quot;</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>10-Day</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>4&quot;</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>Flight</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>~$210</span></div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 800, padding: '6px 10px', borderRadius: 7, background: 'rgba(245,158,11,0.12)', color: 'rgba(245,158,11,0.65)', border: '1px solid rgba(245,158,11,0.2)' }}>WATCH</div>
            </div>

            {/* ROW 5: Steamboat */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: 'rgba(255,255,255,0.015)',
                filter: 'blur(5px)',
                opacity: 0.2,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 5 }}>Steamboat</div>
                <div style={{ display: 'flex', gap: 5 }}>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(10,191,204,0.7)', background: 'rgba(10,191,204,0.08)', border: '1px solid rgba(10,191,204,0.15)' }}>Ikon Pass</span>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.07)' }}>Steamboat, CO</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginRight: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>Recent</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>4&quot;</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>10-Day</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>2&quot;</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>Flight</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>~$240</span></div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 800, padding: '6px 10px', borderRadius: 7, background: 'rgba(239,68,68,0.1)', color: 'rgba(239,68,68,0.5)', border: '1px solid rgba(239,68,68,0.15)' }}>WAIT</div>
            </div>

            {/* ROW 6: Palisades Tahoe */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 24px',
                background: 'rgba(255,255,255,0.015)',
                filter: 'blur(7px)',
                opacity: 0.1,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 5 }}>Palisades Tahoe</div>
                <div style={{ display: 'flex', gap: 5 }}>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(10,191,204,0.7)', background: 'rgba(10,191,204,0.08)', border: '1px solid rgba(10,191,204,0.15)' }}>Ikon Pass</span>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, color: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.07)' }}>Reno, NV</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginRight: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>Recent</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>3&quot;</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>10-Day</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>1&quot;</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 52 }}><span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>Flight</span><span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>~$320</span></div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 800, padding: '6px 10px', borderRadius: 7, background: 'rgba(239,68,68,0.1)', color: 'rgba(239,68,68,0.5)', border: '1px solid rgba(239,68,68,0.15)' }}>WAIT</div>
            </div>
          </div>
        </div>

        {/* FOREGROUND CARD */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            maxWidth: 460,
            background: 'rgba(11,25,41,0.85)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(10,191,204,0.25)',
            borderRadius: 20,
            padding: '40px 36px',
            textAlign: 'center',
            boxShadow: '0 0 0 1px rgba(10,191,204,0.05), 0 24px 60px rgba(0,0,0,0.5), 0 0 80px rgba(10,191,204,0.06)',
          }}
        >
          {!gateSuccess ? (
            <>
              <h2 className="gate-h2">
                Your mountain is in here somewhere.
                <br />
                <span className="gate-h2-accent">We&apos;ll find it.</span>
              </h2>
              <p className="gate-sub">
                Snow, cost, and your pass — we make the call so you don&apos;t have to.
              </p>

              <div className="gate-email-wrap">
                <label htmlFor="gate-email" className="gate-email-label">YOUR EMAIL</label>
                <input
                  id="gate-email"
                  type="email"
                  className={`email-big ${emailError ? 'error' : ''}`}
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError(false);
                  }}
                />
                <button
                  type="button"
                  className="email-submit-big"
                  onClick={handleSubmitEmail}
                >
                  Show me where to go →
                </button>
              </div>
              <p className="gate-note">
                No spam. No flight deals. Unsubscribe any time.
              </p>
              <div className="gate-pills">
                <span className="gate-pill">Snow by week</span>
                <span className="gate-pill">Total cost estimate</span>
                <span className="gate-pill">GO / WATCH / WAIT</span>
                <span className="gate-pill">Side-by-side compare</span>
              </div>
            </>
          ) : (
            <div style={{ marginTop: 14, textAlign: 'center' }}>
              <p className="success-h">You&apos;re on the list.</p>
              <p className="success-sub">
                We&apos;ll reach out when we launch. Two optional questions below if you have 30
                seconds — helps us build the right features first.
              </p>
            </div>
          )}
        </div>
      </section>

      <section
        className={`survey-section ${surveyVisible ? 'show' : ''}`}
        id="survey-section"
        ref={surveySectionRef}
      >
        <div className="survey-inner">
          <div className="survey-header">
            <div className="survey-title">Two quick questions</div>
            <button type="button" className="survey-skip" onClick={skipSurvey}>
              Skip — I&apos;m good
            </button>
          </div>

          <div className="q">
            <p className="q-text">What&apos;s your biggest ski trip fear?</p>
            <div className="q-opts">
              {[
                'Showing up to icy conditions after $1,200+ in flights',
                'Missing the powder window because I waited too long to book',
                'Burning one of my limited Jackson or Aspen days on a mediocre weekend',
                'Paying for flights to a resort that ends up being average',
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`qo ${q1Answer === opt ? 'sel' : ''}`}
                  onClick={() => pickQ(opt, 'q1')}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="q">
            <p className="q-text">Which would change how you plan ski trips most?</p>
            <div className="q-opts">
              {[
                '"Snowbird in February is reliable 8 out of 10 seasons" — historical data by resort and week',
                '"Storm hitting Mammoth this weekend — book now" — real-time storm alerts',
                '"Cheapest Ikon option this weekend from Austin: Winter Park, ~$620 total" — total cost by city',
                '"Jackson vs Snowbird vs Mammoth, side by side, from your city" — compare mode',
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`qo ${q2Answer === opt ? 'sel' : ''}`}
                  onClick={() => pickQ(opt, 'q2')}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className={`survey-done ${showSurveyDone ? 'show' : ''}`}>
            <p>Noted — genuinely helpful. We&apos;ll factor this into what we build first.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="f-logo">Sno<b>bow</b></div>
        <div className="f-note">
          Built by a frustrated pass holder from Austin. Not affiliated with Ikon Pass, Alterra
          Mountain Company, Epic Pass, or Vail Resorts.
        </div>
      </footer>
      </div>
      {mounted && <Snowfall />}
    </>
  );
}
