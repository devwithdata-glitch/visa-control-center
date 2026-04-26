import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { countries, evaluateVisaPaths } from '../engine/recommendation';
import { useVisaFlow } from '../context/VisaFlowContext';
import {
  ArrowRight, ArrowLeft, GraduationCap, Briefcase, Globe,
  ShieldAlert, CheckCircle2, Zap, Eye, Check, BarChart2,
  MapPin, TrendingUp
} from 'lucide-react';
import './VisaWiki.css';

/* ── Constants ────────────────────────────────────────────── */

const STEPS = [
  { id: 1, label: 'Country' },
  { id: 2, label: 'Pathways' },
  { id: 3, label: 'Reality' },
  { id: 4, label: 'Profile' },
  { id: 5, label: 'Results' },
];

const STEP_META = [
  { title: 'Where do you want to go?',     sub: 'Select a destination country to begin' },
  { title: 'Visa pathways explained',       sub: 'Study, work, and PR routes side by side' },
  { title: 'The reality check',             sub: "Facts most agencies won't tell you upfront" },
  { title: 'Personalise your analysis',     sub: 'Unlock accurate scores — takes 30 seconds' },
  { title: 'Your intelligence report',      sub: 'Visa viability scored against your profile' },
];

const PATH_META = {
  study: { label: 'Study',  Icon: GraduationCap, color: '#2563eb', bg: '#eff6ff' },
  work:  { label: 'Work',   Icon: Briefcase,     color: '#7c3aed', bg: '#faf5ff' },
  pr:    { label: 'PR',     Icon: Globe,         color: '#0891b2', bg: '#ecfeff' },
};

const PATH_DESCS = {
  study: 'Academic route to top universities with structured student visa pathways.',
  work:  'Employer-sponsored employment with skilled worker recognition.',
  pr:    'Long-term settlement through points-based or sponsored systems.',
};

const COUNTRY_TAGLINES = {
  Canada:    'Points-based · Immigrant-friendly',
  Germany:   'Low tuition · EU Blue Card pathway',
  USA:       'World-class universities · Complex H-1B',
  UK:        '1-year Master\'s · Graduate Route',
  Australia: 'Strong post-study work rights',
};

const diffColor = { easy: '#16a34a', moderate: '#d97706', hard: '#dc2626', 'very hard': '#7f1d1d' };
const costColor  = { low: '#16a34a', medium: '#d97706', high: '#dc2626' };

const getScoreColor = (s) => s >= 70 ? 'var(--success)' : s >= 45 ? 'var(--warning)' : 'var(--danger)';

/* ── Main Component ───────────────────────────────────────── */

const VisaWiki = () => {
  const navigate = useNavigate();
  const { flowData, updateFlowData } = useVisaFlow();

  const [step, setStep]     = useState(1);
  const [dir, setDir]       = useState('fwd');
  const [country, setCountry] = useState('');
  const [widths, setWidths] = useState({});
  const [profile, setProfile] = useState({
    gpa:          flowData?.gpa          || '',
    experience:   flowData?.experience   || '',
    englishScore: flowData?.englishScore || 'none',
    budget:       flowData?.budget       || 'low',
    fieldOfStudy: flowData?.fieldOfStudy || 'stem',
  });

  const selectedCountry = countries.find(c => c.name === country);
  const result = selectedCountry ? evaluateVisaPaths(profile, selectedCountry) : null;

  const canNext = step === 1 ? !!country : true;

  const goNext = () => {
    if (!canNext) return;
    if (step === 4) {
      updateFlowData({
        gpa:          profile.gpa        ? parseFloat(profile.gpa)          : '',
        experience:   profile.experience ? parseInt(profile.experience, 10) : '',
        englishScore: profile.englishScore,
        budget:       profile.budget,
        fieldOfStudy: profile.fieldOfStudy,
      });
    }
    setDir('fwd');
    setStep(s => Math.min(5, s + 1));
  };

  const goBack = () => { setDir('back'); setStep(s => Math.max(1, s - 1)); };
  const jumpToResults = () => { setDir('fwd'); setStep(5); };

  useEffect(() => {
    if (step === 5 && result?.status === 'evaluated') {
      setWidths({});
      setTimeout(() => {
        const w = {};
        result.allPaths.forEach(p => { w[p.path] = p.score; });
        setWidths(w);
      }, 200);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="wiki-wizard animate-fade-in">

      {/* ── Step bar ─────────────────────────────────────── */}
      <div className="wiki-steps-bar">
        {STEPS.map((s, idx) => (
          <React.Fragment key={s.id}>
            <div className="wiki-step-node">
              <div className={`wiki-step-bubble ${s.id < step ? 'done' : s.id === step ? 'active' : ''}`}>
                {s.id < step ? <Check size={14} /> : s.id}
              </div>
              <span className={`wiki-step-lbl ${s.id === step ? 'active' : s.id < step ? 'done' : ''}`}>
                {s.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className={`wiki-step-line ${s.id < step ? 'done' : ''}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* ── Navigation ───────────────────────────────────── */}
      <nav className="wiki-nav">
        <button className="wiki-btn-back" onClick={goBack} disabled={step === 1}>
          <ArrowLeft size={15} /> Back
        </button>

        <div className="wiki-dots">
          {STEPS.map(s => (
            <div key={s.id} className={`wiki-dot ${s.id === step ? 'active' : s.id < step ? 'done' : ''}`} />
          ))}
        </div>

        {step < 5 ? (
          <button className="wiki-btn-next" onClick={goNext} disabled={!canNext}>
            {step === 4 ? 'See Results' : 'Next'} <ArrowRight size={15} />
          </button>
        ) : (
          <button className="wiki-btn-next" onClick={() => navigate('/start')}>
            Full Analysis <ArrowRight size={15} />
          </button>
        )}
      </nav>

      {/* ── Heading ──────────────────────────────────────── */}
      <header className="wiki-heading">
        <h1>{STEP_META[step - 1].title}</h1>
        <p>{STEP_META[step - 1].sub}</p>
        {country && step > 1 && (
          <div className="wiki-heading-country">
            <MapPin size={13} />
            {selectedCountry?.flag} {country}
          </div>
        )}
      </header>

      {/* ── Content ──────────────────────────────────────── */}
      <div className="wiki-content">
        <div key={`s${step}`} className={`wiki-panel wiki-panel-${dir}`}>
          {step === 1 && <S1Country  country={country} setCountry={setCountry} />}
          {step === 2 && selectedCountry && <S2Pathways  c={selectedCountry} />}
          {step === 3 && selectedCountry && <S3Reality   c={selectedCountry} />}
          {step === 4 && <S4Profile  profile={profile} setProfile={setProfile} onSkip={jumpToResults} />}
          {step === 5 && selectedCountry && (
            <S5Results
              c={selectedCountry}
              result={result}
              widths={widths}
              navigate={navigate}
            />
          )}
        </div>
      </div>
    </div>
  );
};

/* ── Step 1 · Country ─────────────────────────────────────── */

const S1Country = ({ country, setCountry }) => (
  <div className="wiki-country-grid">
    {countries.map(c => (
      <button
        key={c.name}
        type="button"
        className={`wiki-country-card ${country === c.name ? 'selected' : ''}`}
        onClick={() => setCountry(c.name)}
      >
        <div className="wiki-check-ring">
          {country === c.name && <Check size={13} />}
        </div>
        <span className="wiki-flag">{c.flag}</span>
        <span className="wiki-cname">{c.name}</span>
        <span className="wiki-ctagline">{COUNTRY_TAGLINES[c.name]}</span>
        <div className="wiki-cpills">
          <span className="wiki-cpill" style={{ color: costColor[c.costLevel] }}>
            Cost: {c.costLevel}
          </span>
          <span className="wiki-cpill">{c.allowsGoal.length} paths</span>
        </div>
      </button>
    ))}
  </div>
);

/* ── Step 2 · Pathways ────────────────────────────────────── */

const S2Pathways = ({ c }) => (
  <div className="wiki-path-grid">
    {Object.entries(c.paths).map(([key, data]) => {
      const m = PATH_META[key];
      if (!m) return null;
      const { Icon } = m;
      return (
        <div key={key} className="wiki-path-card">
          <div className="wiki-path-card-top">
            <div className="wiki-path-icon-lg" style={{ background: m.bg, color: m.color }}>
              <Icon size={26} />
            </div>
            <div>
              <h3>{m.label}</h3>
              <p>{PATH_DESCS[key]}</p>
            </div>
          </div>
          <div className="wiki-path-badges">
            <span className="wiki-pbadge" style={{ color: costColor[data.cost], borderColor: costColor[data.cost] + '40' }}>
              Cost: {data.cost}
            </span>
            <span className="wiki-pbadge" style={{ color: diffColor[data.difficulty], borderColor: diffColor[data.difficulty] + '40' }}>
              {data.difficulty}
            </span>
          </div>
          <ul className="wiki-path-reqs">
            {data.ieltsRequired && (
              <li><CheckCircle2 size={13} color={m.color} /> IELTS / language test required</li>
            )}
            {data.minGPA > 0 && (
              <li><CheckCircle2 size={13} color={m.color} /> Min. GPA {data.minGPA}</li>
            )}
            {data.minExperience > 0 && (
              <li><CheckCircle2 size={13} color={m.color} /> Min. {data.minExperience} yr experience</li>
            )}
          </ul>
        </div>
      );
    })}
  </div>
);

/* ── Step 3 · Reality ─────────────────────────────────────── */

const S3Reality = ({ c }) => (
  <div className="wiki-reality-wrap">
    <div className="wiki-reality-banner">
      <ShieldAlert size={28} color="#d97706" style={{ flexShrink: 0, marginTop: 2 }} />
      <p>
        These are ground-truth insights about <strong>{c.flag} {c.name}</strong> that most
        agencies skip or downplay.
      </p>
    </div>
    <div className="wiki-reality-list">
      {c.realityCheck.map((txt, i) => (
        <div key={i} className="wiki-reality-item">
          <div className="wiki-reality-num">{i + 1}</div>
          <p>{txt}</p>
        </div>
      ))}
    </div>
  </div>
);

/* ── Step 4 · Profile ─────────────────────────────────────── */

const S4Profile = ({ profile, setProfile, onSkip }) => {
  const upd = (k, v) => setProfile(p => ({ ...p, [k]: v }));
  return (
    <div className="wiki-profile-wrap">
      <div className="wiki-profile-hint">
        <Zap size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
        <p>Your inputs are used only to calculate scores on the next screen. Signed-in users can save results to their account.</p>
      </div>
      <div className="wiki-profile-grid">
        <div className="wiki-profile-field">
          <label>Field of Study / Work Domain</label>
          <select value={profile.fieldOfStudy} onChange={e => upd('fieldOfStudy', e.target.value)}>
            <option value="stem">STEM (Engineering, CS, Science)</option>
            <option value="medicine">Medicine / Nursing / Healthcare</option>
            <option value="business">Business / Finance / MBA</option>
            <option value="arts">Arts / Humanities / Social Science</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="wiki-profile-field">
          <label>Cumulative GPA (0 – 4.0)</label>
          <input type="number" step="0.1" min="0" max="4.0" placeholder="e.g. 3.4"
            value={profile.gpa} onChange={e => upd('gpa', e.target.value)} />
        </div>
        <div className="wiki-profile-field">
          <label>Work Experience (years)</label>
          <input type="number" min="0" placeholder="e.g. 2"
            value={profile.experience} onChange={e => upd('experience', e.target.value)} />
        </div>
        <div className="wiki-profile-field">
          <label>English Test Score</label>
          <select value={profile.englishScore} onChange={e => upd('englishScore', e.target.value)}>
            <option value="none">Not Taken Yet</option>
            <option value="low">Below Band 6.0 / Below 60 TOEFL</option>
            <option value="moderate">Band 6.0–6.5 / 60–79 TOEFL</option>
            <option value="high">Band 7.0–7.5 / 80–99 TOEFL</option>
            <option value="exceptional">Band 8.0+ / 100+ TOEFL</option>
          </select>
        </div>
        <div className="wiki-profile-field">
          <label>Proof of Funds Available</label>
          <select value={profile.budget} onChange={e => upd('budget', e.target.value)}>
            <option value="low">Under ₹10L</option>
            <option value="medium">₹10L – ₹20L</option>
            <option value="high">₹20L – ₹40L</option>
            <option value="very_high">₹40L+</option>
          </select>
        </div>
      </div>
      <button className="wiki-skip-btn" type="button" onClick={onSkip}>
        Skip — show general results instead
      </button>
    </div>
  );
};

/* ── Step 5 · Results ─────────────────────────────────────── */

const S5Results = ({ c, result, widths, navigate }) => {
  if (!result || result.status !== 'evaluated') {
    /* No profile filled — show fallback */
    return (
      <div className="wiki-results-empty">
        <div className="wiki-results-empty-icon"><BarChart2 size={36} /></div>
        <h3>No profile data yet</h3>
        <p>Go back to Step 4 and add a few details to unlock personalised scores.</p>
        <div className="wiki-path-grid">
          {Object.entries(c.paths).map(([key, data]) => {
            const m = PATH_META[key];
            if (!m) return null;
            const { Icon } = m;
            return (
              <div key={key} className="wiki-path-card">
                <div className="wiki-path-icon-lg" style={{ background: m.bg, color: m.color }}>
                  <Icon size={22} />
                </div>
                <h3>{m.label}</h3>
                <div className="wiki-path-badges">
                  <span className="wiki-pbadge">Cost: {data.cost}</span>
                  <span className="wiki-pbadge">Difficulty: {data.difficulty}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const best = result.bestPath;
  const bm   = PATH_META[best.path] || {};

  return (
    <div className="wiki-results">

      {/* Hero card */}
      <div className="wiki-results-hero">
        <div className="wiki-results-hero-left">
          <div className="wiki-results-eyebrow">
            <TrendingUp size={12} /> Best Path · {result.dataConfidence} Confidence
          </div>
          <h2 className="wiki-results-path-name">
            {bm.label || best.path.toUpperCase()}
          </h2>
          <p className="wiki-results-reason">{best.primaryReason}</p>
          {best.strengths.length > 0 && (
            <ul className="wiki-results-strengths">
              {best.strengths.slice(0, 3).map((s, i) => (
                <li key={i}><CheckCircle2 size={13} color="#86efac" /> {s}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="wiki-results-score-block">
          <div className="wiki-results-score-val" style={{ color: getScoreColor(best.score) }}>
            {best.score}
          </div>
          <div className="wiki-results-score-sub">/ 100</div>
          <div className="wiki-results-score-lbl">{best.label} Match</div>
        </div>
      </div>

      {/* All paths comparison */}
      <div className="wiki-results-compare">
        <h4 className="wiki-compare-title">All pathway scores</h4>
        {result.allPaths.map(path => {
          const m = PATH_META[path.path];
          if (!m) return null;
          const { Icon } = m;
          const w = widths[path.path] ?? 0;
          return (
            <div key={path.path} className={`wiki-compare-row ${path.path === best.path ? 'is-best' : ''}`}>
              <div className="wiki-compare-left">
                <div className="wiki-compare-icon" style={{ background: m.bg, color: m.color }}>
                  <Icon size={14} />
                </div>
                <span className="wiki-compare-name">{m.label}</span>
                {path.path === best.path && <span className="wiki-compare-badge">Best</span>}
              </div>
              <div className="wiki-compare-bar-wrap">
                <div className="wiki-compare-bar">
                  <div
                    className="wiki-compare-fill"
                    style={{ width: `${w}%`, background: m.color }}
                  />
                </div>
              </div>
              <div className="wiki-compare-score" style={{ color: getScoreColor(path.score) }}>
                {path.score}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Reality recap */}
      <div className="wiki-results-reality">
        <h4 className="wiki-compare-title"><Eye size={13} /> Reality recap for {c.flag} {c.name}</h4>
        <ul className="wiki-reality-recap">
          {c.realityCheck.map((item, i) => (
            <li key={i}>
              <ShieldAlert size={13} color="#d97706" style={{ flexShrink: 0, marginTop: 2 }} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* CTAs */}
      <div className="wiki-results-actions">
        {best.path === 'study' && (
          <button className="wiki-action primary" onClick={() => navigate('/opportunity-lab')}>
            Explore Scholarships <ArrowRight size={14} />
          </button>
        )}
        {best.path === 'work' && (
          <button className="wiki-action primary" onClick={() => navigate('/start')}>
            Work Route Analysis <ArrowRight size={14} />
          </button>
        )}
        {best.path === 'pr' && (
          <button className="wiki-action primary" onClick={() => navigate('/start')}>
            PR Route Analysis <ArrowRight size={14} />
          </button>
        )}
        <button className="wiki-action secondary" onClick={() => navigate('/start')}>
          Full Multi-Country Report <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default VisaWiki;
