import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { countries, evaluateVisaPaths } from '../engine/recommendation';
import { useVisaFlow } from '../context/VisaFlowContext';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  GraduationCap,
  Briefcase,
  Globe,
  ShieldAlert,
  CheckCircle2,
  Eye,
  AlertTriangle,
  User,
  TrendingUp,
  Zap
} from 'lucide-react';
import WikiOnboarding from '../components/WikiOnboarding';
import './VisaWiki.css';

const PATH_OVERVIEW_META = {
  study: {
    label: 'Study',
    icon: <GraduationCap size={26} color="#2563eb" />,
    copy: 'Structured academic entry that opens paths to universities, but it needs documentation upfront.'
  },
  work: {
    label: 'Work',
    icon: <Briefcase size={26} color="#7c3aed" />,
    copy: 'Employer-led route that rewards measurable experience and a clean resume.'
  },
  pr: {
    label: 'PR',
    icon: <Globe size={26} color="#0891b2" />,
    copy: 'Long-term residency that leans on points, experience, and sponsorship where available.'
  }
};

const difficultyColor = { easy: '#16a34a', moderate: '#d97706', hard: '#dc2626', 'very hard': '#7f1d1d' };
const costColor = { low: '#16a34a', medium: '#d97706', high: '#dc2626' };

const formatBudget = (value) => {
  if (!value) return 'Budget need';
  return `Proof of ₹${(value / 100000).toFixed(1)}L`;
};

const buildRequirement = (pathData, pathKey) => {
  const parts = [];
  if (pathData.ieltsRequired) parts.push('IELTS / language exam');
  if (pathKey === 'work' || pathKey === 'pr') {
    if (pathData.minExperience) parts.push(`${pathData.minExperience}+ yrs experience`);
  }
  if (pathData.minBudget) parts.push(formatBudget(pathData.minBudget));
  return parts.filter(Boolean).join(' • ') || 'Baseline documentation';
};

const VisaWiki = () => {
  const navigate = useNavigate();
  const { flowData, updateFlowData } = useVisaFlow();

  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(
    localStorage.getItem('wiki_onboarding_completed') === 'true'
  );
  const [selectedCountryName, setSelectedCountryName] = useState('');
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [localProfile, setLocalProfile] = useState({
    gpa: flowData?.gpa || '',
    budget: flowData?.budget || '',
    experience: flowData?.experience || '',
    englishTest: flowData?.englishTest || 'none'
  });

  const overviewRef = useRef(null);
  const realityRef = useRef(null);
  const transitionRef = useRef(null);
  const intelligenceRef = useRef(null);
  const actionRef = useRef(null);

  const selectedCountry = countries.find(c => c.name === selectedCountryName);
  const user = flowData || {};
  const result = selectedCountry ? evaluateVisaPaths(user, selectedCountry) : null;

  useEffect(() => {
    if (selectedCountry && overviewRef.current) {
      overviewRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedCountry]);

  useEffect(() => {
    setAnimatedWidth(0);
    if (result?.status === 'evaluated') {
      setTimeout(() => setAnimatedWidth(result.bestPath.score), 150);
    }
  }, [result]);

  const saveProfile = () => {
    updateFlowData({
      gpa: localProfile.gpa ? parseFloat(localProfile.gpa) : '',
      budget: localProfile.budget ? parseInt(localProfile.budget, 10) : '',
      experience: localProfile.experience ? parseInt(localProfile.experience, 10) : '',
      englishTest: localProfile.englishTest
    });
    setIsProfileOpen(false);
    setTimeout(() => intelligenceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
  };

  const handleOnboardingComplete = (openProfile) => {
    setIsOnboardingCompleted(true);
    if (openProfile) {
      setTimeout(() => setIsProfileOpen(true), 200);
    }
  };

  if (!isOnboardingCompleted) {
    return <WikiOnboarding onComplete={handleOnboardingComplete} />;
  }

  const overviewCards = selectedCountry
    ? Object.entries(PATH_OVERVIEW_META).map(([key, meta]) => {
        const pathData = selectedCountry.paths[key];
        if (!pathData) return null;
        return {
          key,
          label: meta.label,
          icon: meta.icon,
          copy: meta.copy,
          requirement: buildRequirement(pathData, key),
          cost: pathData.cost,
          difficulty: pathData.difficulty
        };
      }).filter(Boolean)
    : [];

  const alphaCountryName = selectedCountry ? `${selectedCountry.flag} ${selectedCountry.name}` : '';

  const filledFields = ['gpa', 'budget', 'experience'].reduce((count, field) => (
    flowData && flowData[field] ? count + 1 : count
  ), 0) + (flowData && flowData.englishTest && flowData.englishTest !== 'none' ? 1 : 0);

  const actionCTA = result?.status === 'evaluated'
    ? {
        study: { label: 'Explore Scholarships', path: '/opportunity-lab', className: 'btn-study' },
        work: { label: 'Explore Work Routes', path: '/start', className: 'btn-work' },
        pr: { label: 'Improve PR Chances', path: '/start', className: 'btn-pr' }
      }[result.bestPath.path]
    : null;

  const confidenceCopy = result?.dataConfidence === 'High'
    ? 'Profile complete, so this signal leans on full data.'
    : 'Fill remaining fields for tighter accuracy (especially English test).';

  return (
    <div className="visa-wiki-page">
      <section className="section intro">
        <div className="intro-inner">
          <p className="eyebrow">Visa Wiki</p>
          <h1>Understand your options before you decide</h1>
          <p className="intro-copy">
            Explore how visa pathways work in reality — then get a personalized recommendation below.
          </p>
          <button
            className="primary-button"
            onClick={() => document.getElementById('country-selector')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            Start exploring <ArrowDown size={18} />
          </button>
        </div>
      </section>

      <section className="section selector" id="country-selector">
        <div className="selector-card">
          <p className="eyebrow">Section 2</p>
          <h2>Select a country</h2>
          <p className="section-copy">See how study, work, and PR realities stack up before you commit.</p>
          <div className="select-wrapper">
            <select
              value={selectedCountryName}
              onChange={e => setSelectedCountryName(e.target.value)}
              className="country-select"
            >
              <option value="" disabled>Select a country</option>
              {countries.map(country => (
                <option key={country.name} value={country.name}>
                  {country.flag} {country.name}
                </option>
              ))}
            </select>
            <ChevronDown className="select-icon" size={20} />
          </div>
        </div>
      </section>

      {selectedCountry ? (
        <>
          <section className="section overview" ref={overviewRef}>
            <div className="section-heading">
              <p className="eyebrow">Section 3</p>
              <h2>Overview of visa pathways in {alphaCountryName}</h2>
              <p className="section-copy">General guidance before personalization — the reality for every applicant.</p>
            </div>
            <div className="overview-grid">
              {overviewCards.map(card => (
                <article key={card.key} className="overview-card">
                  <div className="overview-card-top">
                    <div className="overview-icon">{card.icon}</div>
                    <div>
                      <h3>{card.label}</h3>
                      <p className="mini-copy">{card.copy}</p>
                    </div>
                  </div>
                  <p className="overview-requirement">{card.requirement}</p>
                  <div className="tag-row">
                    <span
                      className="tag"
                      style={{ borderColor: costColor[card.cost] || '#cbd5e1', color: costColor[card.cost] || '#475569' }}
                    >
                      Cost: {card.cost}
                    </span>
                    <span
                      className="tag"
                      style={{ borderColor: difficultyColor[card.difficulty] || '#cbd5e1', color: difficultyColor[card.difficulty] || '#475569' }}
                    >
                      Difficulty: {card.difficulty}
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <button className="ghost-button" onClick={() => realityRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              See the reality <ArrowDown size={16} />
            </button>
          </section>

          <section className="section reality" ref={realityRef}>
            <div className="section-heading">
              <p className="eyebrow">Section 4</p>
              <h2>Reality insights</h2>
              <p className="section-copy">Key truths you should start with for {alphaCountryName}.</p>
            </div>
            <div className="reality-grid">
              {selectedCountry.realityCheck.map((insight, index) => (
                <article key={`${insight}-${index}`} className="reality-card">
                  <ShieldAlert size={20} color="#f59e0b" />
                  <p>{insight}</p>
                </article>
              ))}
            </div>
            <button className="primary-outline" onClick={() => transitionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              Now personalize it <ArrowDown size={16} />
            </button>
          </section>

          <section className="section transition" ref={transitionRef}>
            <div className="transition-inner">
              <p className="eyebrow">Section 5</p>
              <h2>Now see what works for <span>YOU</span></h2>
              <p className="section-copy">Based on your profile, we can recommend your best path.</p>
              <button className="primary-button" onClick={() => intelligenceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                Get my personalized analysis <Zap size={18} />
              </button>
            </div>
          </section>

          <section className="section intelligence" ref={intelligenceRef}>
            <div className="section-heading">
              <p className="eyebrow">Section 6</p>
              <h2>Visa Intelligence</h2>
              <p className="section-copy">Best path, alternatives, reality check, and confidence — all tuned to your profile.</p>
            </div>

            <div className="profile-block">
              <div>
                <p className="eyebrow">Profile</p>
                <h3>Add your inputs</h3>
                <p className="mini-copy">Better data means smarter guidance.</p>
              </div>
              <button className="secondary-button" onClick={() => setIsProfileOpen(prev => !prev)}>
                <User size={16} /> {isProfileOpen ? 'Close profile' : 'Update profile'}
              </button>
            </div>

            {isProfileOpen && (
              <div className="profile-form">
                {[{
                  label: 'GPA (0–4.0)', key: 'gpa', placeholder: '3.4', type: 'number', step: '0.1'
                }, {
                  label: 'Budget (INR)', key: 'budget', placeholder: '1500000', type: 'number'
                }, {
                  label: 'Experience (yrs)', key: 'experience', placeholder: '2', type: 'number'
                }].map(field => (
                  <label key={field.key} className="form-field">
                    <span>{field.label}</span>
                    <input
                      type={field.type}
                      step={field.step}
                      placeholder={field.placeholder}
                      value={localProfile[field.key]}
                      onChange={e => setLocalProfile({ ...localProfile, [field.key]: e.target.value })}
                    />
                  </label>
                ))}
                <label className="form-field select-field">
                  <span>English test</span>
                  <select
                    value={localProfile.englishTest}
                    onChange={e => setLocalProfile({ ...localProfile, englishTest: e.target.value })}
                  >
                    <option value="none">None / Not taken</option>
                    <option value="ielts">IELTS / TOEFL completed</option>
                  </select>
                </label>
                <button className="primary-button" onClick={saveProfile}>
                  Save &amp; Analyze <TrendingUp size={18} />
                </button>
              </div>
            )}

            {result?.status === 'incomplete' && (
              <article className="message-card">
                <AlertTriangle size={24} color="#f97316" />
                <div>
                  <strong>Add your profile to get accurate results</strong>
                  <p className="mini-copy">We need a couple of numbers to calculate your realistic chances.</p>
                </div>
                <button className="ghost-button" onClick={() => setIsProfileOpen(true)}>Add Profile</button>
              </article>
            )}

            {result?.status === 'evaluated' ? (
              <div className="intelligence-grid">
                <article className="intelligence-card best-path">
                  <div className="card-heading">
                    <p className="eyebrow">Best Path</p>
                    <span className="status-chip">{result.bestPath.label} fit</span>
                  </div>
                  <h3>{result.bestPath.icon} {result.bestPath.path.toUpperCase()}</h3>
                  <p className="mini-copy">{result.bestPath.primaryReason}</p>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${animatedWidth}%` }} />
                  </div>
                  <div className="progress-meta">
                    <strong>{Math.round(animatedWidth)} / 100</strong>
                    <span>{result.bestPath.probability}% est. success</span>
                  </div>
                  {result.bestPath.strengths.length > 0 && (
                    <ul className="strengths">
                      {result.bestPath.strengths.slice(0, 3).map((tag, idx) => (
                        <li key={idx}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </article>

                <article className="intelligence-card alternatives">
                  <div className="card-heading">
                    <p className="eyebrow">Alternatives</p>
                    <span className="tag small">Worth considering</span>
                  </div>
                  {result.allPaths.slice(1).map((path) => (
                    <div key={path.path} className="alt-row">
                      <div>
                        <div className="alt-title">
                          <strong>{path.icon} {path.path.toUpperCase()}</strong>
                          <span className="alt-score">{path.score}%</span>
                        </div>
                        <p className="mini-copy">{path.primaryReason}</p>
                        <div className="tag-row">
                          <span className="tag">{path.compCost}</span>
                          <span className="tag">{path.compDiff}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </article>

                <article className="intelligence-card reality-check">
                  <div className="card-heading">
                    <p className="eyebrow">Reality check</p>
                    <span className="tag small">Ground truth</span>
                  </div>
                  <ul className="reality-check-list">
                    {selectedCountry.realityCheck.map((item, idx) => (
                      <li key={`${item}-${idx}`}>
                        <Eye size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="intelligence-card confidence">
                  <div className="card-heading">
                    <p className="eyebrow">Confidence</p>
                    <span className="tag small">Signals</span>
                  </div>
                  <div className="confidence-score">
                    <CheckCircle2 size={18} />
                    <strong>{result.dataConfidence}</strong>
                  </div>
                  <p className="mini-copy">{confidenceCopy}</p>
                  {filledFields < 4 && (
                    <span className="confidence-hint">{4 - filledFields} field(s) left to maximize accuracy.</span>
                  )}
                </article>
              </div>
            ) : (
              <article className="hint-card">
                <Zap size={20} />
                <p>Add your profile to unlock the Visa Intelligence engine.</p>
              </article>
            )}
          </section>

          {result?.status === 'evaluated' && (
            <section className="section action" ref={actionRef}>
              <article className="action-card">
                <p className="eyebrow">Section 7</p>
                <h2>Ready to move forward?</h2>
                <p className="section-copy">Choose the next move that suits your best path.</p>
                <div className="action-buttons">
                  {actionCTA && (
                    <button
                      className={`primary-button ${actionCTA.className}`}
                      onClick={() => navigate(actionCTA.path)}
                    >
                      {actionCTA.label} <ArrowRight size={16} />
                    </button>
                  )}
                  <button className="secondary-button" onClick={() => navigate('/start')}>
                    Build My Full Plan <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            </section>
          )}
        </>
      ) : (
        <section className="section empty-state">
          <p className="mini-copy">Pick a country above to unlock the full Visa Wiki experience.</p>
        </section>
      )}
    </div>
  );
};

export default VisaWiki;
