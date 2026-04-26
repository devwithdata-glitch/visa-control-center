import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useVisaFlow } from '../../context/VisaFlowContext';
import { useAuth } from '../../context/AuthContext';
import { getRecommendations } from '../../engine/recommendation';
import { supabase } from '../../lib/supabase';
import { ArrowRight, TrendingUp, Lightbulb, Globe, BookmarkCheck, Bookmark } from 'lucide-react';
import './Start.css';

const GOAL_LABELS = {
  study: 'Academic Possibility Report',
  work: 'Work Opportunity Analysis',
  pr: 'Permanent Residency Analysis',
};

const GOAL_SUBTITLES = {
  study: 'University admissions and student visa viability by destination',
  work: 'Skilled employment pathways scored against your profile',
  pr: 'Long-term residency and settlement suitability across nations',
};

const getJobPortal = (countryName) => {
  switch (countryName) {
    case 'Germany': return 'https://www.make-it-in-germany.com';
    case 'United Kingdom': return 'https://www.gov.uk/find-a-job';
    case 'Canada': return 'https://www.jobbank.gc.ca';
    default: return 'https://www.linkedin.com/jobs/';
  }
};

const getPrContext = (countryName) => {
  switch (countryName) {
    case 'Canada': return 'Canada uses the Express Entry CRS system. Scoring above 500 typically requires high language proficiency, a Master\'s degree, and age under 30.';
    case 'Australia': return 'Australia\'s SkillSelect requires nominating an occupation on the skilled list and passing a rigorous points test that prioritises English and state sponsorship.';
    case 'United Kingdom': return 'The UK requires 5 uninterrupted years on a Skilled Worker visa before qualifying for Indefinite Leave to Remain (ILR). Points-based system prioritises salary threshold, job offer, and English.';
    case 'USA': return 'US Green Card (EB category) for Indian nationals faces severe backlogs — EB-2/EB-3 wait times exceed 10–15 years. EB-1A (extraordinary ability) is the fastest realistic route.';
    case 'Germany': return 'Germany allows PR (Settlement Permit) typically after 21–33 months on an EU Blue Card, subject to B1/A1 German language proof.';
    default: return `${countryName} operates strict immigration quotas prioritising documented experience and extensive credentials.`;
  }
};

const getScoreColor = (score) => {
  if (score >= 70) return 'var(--success)';
  if (score >= 45) return 'var(--warning)';
  return 'var(--danger)';
};

export default function Step3Results() {
  const navigate = useNavigate();
  const { flowData } = useVisaFlow();
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!flowData.goal) return <Navigate to="/start" replace />;

  const resultData = getRecommendations(flowData);
  const rankings = resultData?.rankings || [];

  const handleSave = async () => {
    if (!user) { navigate('/login'); return; }
    setSaving(true);
    const best = rankings[0];
    await supabase.from('saved_analyses').insert({
      user_id: user.id,
      goal: flowData.goal,
      top_country: best?.country,
      top_score: best?.score,
      confidence: resultData.confidence,
      profile_snapshot: flowData,
      rankings: rankings.slice(0, 5),
    });
    setSaved(true);
    setSaving(false);
  };

  if (!rankings || rankings.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>No results available</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Return and ensure your profile inputs are filled in.</p>
        <button className="results-cta-primary" onClick={() => navigate('/start/profile')}>
          ← Return to Profile
        </button>
      </div>
    );
  }

  const bestMatch = rankings[0];
  const goal = flowData.goal;

  // Build profile summary pills
  const budgetLabel = { low: '<₹10L', medium: '₹10–20L', high: '₹20–40L', very_high: '₹40L+' };
  const metaPills = [];
  if (goal === 'study') {
    if (flowData.fieldOfStudy) metaPills.push(flowData.fieldOfStudy === 'stem' ? 'STEM' : flowData.fieldOfStudy.charAt(0).toUpperCase() + flowData.fieldOfStudy.slice(1));
    if (flowData.qualification) metaPills.push(flowData.qualification.charAt(0).toUpperCase() + flowData.qualification.slice(1));
    if (flowData.gpa) metaPills.push(`GPA ${flowData.gpa}`);
    if (flowData.englishScore && flowData.englishScore !== 'none') metaPills.push(`English: ${flowData.englishScore.charAt(0).toUpperCase() + flowData.englishScore.slice(1)}`);
    if (flowData.budget) metaPills.push(`Funds: ${budgetLabel[flowData.budget] || flowData.budget}`);
  } else if (goal === 'work') {
    if (flowData.experience) metaPills.push(`${flowData.experience} yrs exp`);
    if (flowData.domain) metaPills.push(flowData.domain.charAt(0).toUpperCase() + flowData.domain.slice(1));
    if (flowData.hasJobOffer === 'yes') metaPills.push('Job Offer: Yes');
    if (flowData.englishScore && flowData.englishScore !== 'none') metaPills.push(`English: ${flowData.englishScore.charAt(0).toUpperCase() + flowData.englishScore.slice(1)}`);
  } else if (goal === 'pr') {
    if (flowData.age) metaPills.push(`Age ${flowData.age}`);
    if (flowData.education) metaPills.push(flowData.education.charAt(0).toUpperCase() + flowData.education.slice(1));
    if (flowData.experience) metaPills.push(`${flowData.experience} yrs exp`);
    if (flowData.englishScore) metaPills.push(`English: ${flowData.englishScore.charAt(0).toUpperCase() + flowData.englishScore.slice(1)}`);
    if (flowData.frenchLanguage && flowData.frenchLanguage !== 'none') metaPills.push(`French: ${flowData.frenchLanguage.charAt(0).toUpperCase() + flowData.frenchLanguage.slice(1)}`);
  }

  const allDirectives = Array.from(new Set(rankings.flatMap(r => r?.improvements || [])));

  return (
    <div className="results-page animate-fade-in">
      {/* Header */}
      <div className="results-header">
        <div className="results-header-inner">
          <div className="results-eyebrow">Evaluation Report · {resultData.confidence} Confidence</div>
          <h1 className="results-title">{GOAL_LABELS[goal] || 'Results'}</h1>
          <p className="results-subtitle">{GOAL_SUBTITLES[goal]}</p>
          {metaPills.length > 0 && (
            <div className="results-meta">
              {metaPills.map((pill, i) => (
                <span key={i} className="results-meta-pill">{pill}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Top Match */}
      <div className="result-top-card">
        <div className="result-rank-badge">
          <TrendingUp size={13} /> Top Match
        </div>
        <div className="result-country-name">{bestMatch?.country}</div>
        <div className="result-score-row">
          <div style={{ lineHeight: 1 }}>
            <div className="result-score-value" style={{ color: getScoreColor(bestMatch?.score) }}>
              {bestMatch?.score}%
            </div>
            <div className="result-score-label">viability score</div>
          </div>
          {bestMatch?.label && (
            <span className="result-score-tag">{bestMatch.label}</span>
          )}
        </div>
        <div className="result-score-bar">
          <div className="result-score-fill" style={{ width: `${bestMatch?.score || 0}%`, background: `linear-gradient(90deg, ${getScoreColor(bestMatch?.score)}, var(--primary))` }} />
        </div>

        <div className="result-two-col">
          <div>
            <div className="result-col-title">Strengths</div>
            <ul className="result-list strengths">
              {(bestMatch?.reasons || []).map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
          <div>
            <div className="result-col-title">Risks</div>
            <ul className="result-list risks">
              {(bestMatch?.risks || []).length > 0
                ? (bestMatch.risks || []).map((r, i) => <li key={i}>{r}</li>)
                : <li style={{ color: 'var(--success)' }}>No critical blockers identified</li>
              }
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {goal === 'study' && bestMatch?.costRange && (
            <div style={{ flex: 1, minWidth: '160px', padding: '0.75rem 1rem', background: 'var(--bg-color)', borderRadius: '10px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Annual Cost</strong>
              {bestMatch.costRange}
            </div>
          )}
          {bestMatch?.processingTime && (
            <div style={{ flex: 1, minWidth: '160px', padding: '0.75rem 1rem', background: 'var(--bg-color)', borderRadius: '10px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Processing Time</strong>
              {bestMatch.processingTime}
            </div>
          )}
        </div>

        {goal === 'work' && (
          <div style={{ marginTop: '1.25rem' }}>
            <a href={getJobPortal(bestMatch?.country)} target="_blank" rel="noreferrer" className="results-cta-primary" style={{ textDecoration: 'none', display: 'inline-flex' }}>
              View {bestMatch?.country} Job Portal <ArrowRight size={16} />
            </a>
          </div>
        )}
      </div>

      {/* PR context */}
      {goal === 'pr' && (
        <div className="result-section-card">
          <div className="result-section-title">
            <div className="result-section-icon" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <Globe size={16} />
            </div>
            All Country Evaluations
          </div>
          {rankings.map((country, idx) => (
            <div key={idx} className="pr-country-entry">
              <div className="pr-country-header">
                <span className="pr-country-name">{idx + 1}. {country.country}</span>
                <span className="pr-score-badge">{country.score}%</span>
              </div>
              <div className="pr-country-body">
                {country.processingTime && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    ⏱ Processing time: <strong style={{ color: 'var(--text-secondary)' }}>{country.processingTime}</strong>
                  </div>
                )}
                <div className="pr-context-text">{getPrContext(country.country)}</div>
                <div className="result-two-col">
                  <div>
                    <div className="result-col-title">Profile Alignment</div>
                    <ul className="result-list strengths">
                      {country.reasons.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div className="result-col-title">Points Gaps</div>
                    <ul className="result-list risks">
                      {country.risks.length > 0
                        ? country.risks.map((r, i) => <li key={i}>{r}</li>)
                        : <li style={{ color: 'var(--success)' }}>No critical deductions</li>
                      }
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Alternatives (Study & Work) */}
      {goal !== 'pr' && rankings.length > 1 && (
        <div className="result-section-card">
          <div className="result-section-title">
            <div className="result-section-icon" style={{ background: '#faf5ff', color: '#7c3aed' }}>
              <Globe size={16} />
            </div>
            Alternative Destinations
          </div>
          {rankings.slice(1).map((match, i) => (
            <div key={i} className="alt-entry">
              <div className="alt-rank">{i + 2}</div>
              <div className="alt-info">
                <div className="alt-country">{match?.country}</div>
                <div className="alt-reason">{match?.improvements?.[0] || 'Viable alternative pathway available.'}</div>
              </div>
              <div className="alt-score" style={{ color: getScoreColor(match?.score) }}>{match?.score}%</div>
            </div>
          ))}
        </div>
      )}

      {/* Directives */}
      {allDirectives.length > 0 && (
        <div className="result-section-card">
          <div className="result-section-title">
            <div className="result-section-icon" style={{ background: 'var(--warning-bg)', color: 'var(--warning)' }}>
              <Lightbulb size={16} />
            </div>
            Actionable Directives
          </div>
          <ul className="directive-list">
            {allDirectives.map((directive, idx) => (
              <li key={idx} className="directive-item">
                <span className="directive-num">{idx + 1}</span>
                {directive}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA */}
      <div className="results-cta">
        {goal === 'study' && (
          <button className="results-cta-primary" onClick={() => navigate('/opportunity-lab')}>
            Explore Scholarships <ArrowRight size={16} />
          </button>
        )}
        {goal === 'work' && (
          <a href={getJobPortal(bestMatch?.country)} target="_blank" rel="noreferrer" className="results-cta-primary">
            Access Job Portal <ArrowRight size={16} />
          </a>
        )}
        {goal === 'pr' && (
          <button className="results-cta-primary" onClick={() => navigate('/visa-wiki')}>
            Consult Visa Wiki <ArrowRight size={16} />
          </button>
        )}
        <button
          className={`results-cta-secondary ${saved ? 'results-cta-saved' : ''}`}
          onClick={handleSave}
          disabled={saving || saved}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          {saved
            ? <><BookmarkCheck size={15} /> Saved</>
            : saving
              ? 'Saving…'
              : <><Bookmark size={15} /> {user ? 'Save Results' : 'Save Results (Login)'}</>
          }
        </button>
        <button className="results-cta-secondary" onClick={() => navigate('/start')}>
          ← Start Over
        </button>
      </div>
    </div>
  );
}
