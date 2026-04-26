import React, { useState } from 'react';
import { useVisaFlow } from '../context/VisaFlowContext';
import { generateLabRecommendations } from '../engine/opportunityEngine';
import { Search, Award, CheckCircle2, Navigation, Zap, XCircle, Filter } from 'lucide-react';
import './OpportunityLab.css';

const fundingPalette = {
  'fully funded': { bg: '#dcfce7', color: '#166534' },
  partial: { bg: '#fef9c3', color: '#854d0e' },
  'self-funded': { bg: '#fee2e2', color: '#b91c1c' }
};

const formatDaysLeft = (days) => {
  if (days === null || days === undefined) return 'Deadline TBD';
  if (days < 0) return 'Deadline passed';
  if (days === 0) return 'Due today';
  return `${days} days left`;
};

const capitalize = (v) => v ? v.charAt(0).toUpperCase() + v.slice(1) : '';

const OpportunityLab = () => {
  const { flowData } = useVisaFlow();
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterCountry, setFilterCountry] = useState('all');

  const user = flowData || {};
  const isProfileIncomplete = !user.gpa && !user.experience && (!user.englishScore || user.englishScore === 'none');

  let rawEvaluations = generateLabRecommendations(user);
  // Drop entries whose deadline passed more than 60 days ago — they're no longer actionable
  const cutoff = Date.now() - 60 * 24 * 60 * 60 * 1000;
  rawEvaluations = rawEvaluations.filter(e => !e.daysUntilDeadline || e.daysUntilDeadline > -60);
  if (filterLevel !== 'all') rawEvaluations = rawEvaluations.filter(e => e.level === filterLevel);
  if (filterCountry !== 'all') rawEvaluations = rawEvaluations.filter(e => e.country.toLowerCase() === filterCountry.toLowerCase());

  const topMatches = rawEvaluations.filter(e => e.matchScore >= 75).slice(0, 3);
  const otherMatches = rawEvaluations.filter(e => !topMatches.includes(e));

  const renderCard = (opp, isHero = false) => {
    const fundingMeta = fundingPalette[opp.funding?.toLowerCase()] || { bg: '#f1f5f9', color: '#475569' };
    const scoreColor = opp.matchScore >= 80 ? '#16a34a' : opp.matchScore >= 50 ? '#f59e0b' : '#dc2626';

    return (
      <article key={opp.id} className={`opp-card animate-fade-in ${isHero ? 'opp-card-hero' : ''}`}>
        <div className="opp-card-match">
          <span className="opp-match-score" style={{ color: scoreColor }}>{opp.matchScore}%</span>
          <span className="opp-match-label">Match</span>
        </div>

        <div className="opp-card-topline">
          <div className="opp-card-titles">
            <h3>{opp.title}</h3>
            <p className="opp-card-meta">{opp.country} · {capitalize(opp.level)} · {capitalize(opp.type)}</p>
          </div>
          <div className="opp-card-badges">
            <span className="opp-funding-pill" style={{ background: fundingMeta.bg, color: fundingMeta.color }}>
              {capitalize(opp.funding)}
            </span>
            {opp.isDeadlineSoon && <span className="opp-deadline-pill">Deadline Soon</span>}
          </div>
        </div>

        <div className="opp-card-deadline">
          <strong>Deadline:</strong>
          <span>{opp.deadlineFriendly}</span>
          <span className={`deadline-countdown ${opp.isDeadlineSoon ? 'urgent' : ''}`}>
            {formatDaysLeft(opp.daysUntilDeadline)}
          </span>
        </div>

        <p className="opp-card-description">{opp.description}</p>

        <div className="opp-card-middle">
          <div>
            <h4>Benefits</h4>
            <ul>
              {opp.benefits.slice(0, 3).map((benefit, idx) => (
                <li key={idx}><CheckCircle2 size={13} /> {benefit}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Requirements</h4>
            <ul>
              {opp.requirements.slice(0, 2).map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="opp-card-explanation">
          <CheckCircle2 size={15} />
          <p>{opp.explanation}</p>
        </div>

        <div className="opp-card-tags">
          {opp.tags.map((tag, idx) => (
            <span key={idx} className="opp-tag-pill">{tag}</span>
          ))}
        </div>

        <div className="opp-card-footer">
          <div className="opp-award">
            <Award size={16} />
            <span>{opp.amount}</span>
          </div>
          <a
            className="opp-apply-btn"
            href={opp.officialLink}
            target="_blank"
            rel="noreferrer"
            title="You will be redirected to the official application page"
          >
            Apply <Navigation size={13} />
          </a>
        </div>
      </article>
    );
  };

  return (
    <div className="opp-page animate-fade-in">
      {/* Header */}
      <header className="opp-header">
        <h1>Opportunity <span>Lab</span></h1>
        <p>Your recommendation engine tracks competitive scholarships and fellowships, scored against your profile automatically.</p>
      </header>

      {/* Profile incomplete notice */}
      {isProfileIncomplete && (
        <div className="opp-notice animate-fade-in">
          <div className="opp-notice-inner">
            <h3>Set your profile to personalize scores</h3>
            <p>Currently showing fallback listings. Visit <strong>Visa Wiki</strong> or the <strong>Start</strong> flow to add GPA, budget, and experience.</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="opp-filters">
        <div className="opp-filter-label">
          <Filter size={16} /> Filters
        </div>
        <select className="opp-select" value={filterLevel} onChange={e => setFilterLevel(e.target.value)}>
          <option value="all">All Levels</option>
          <option value="UG">UG (Undergraduate)</option>
          <option value="PG">PG (Master's)</option>
          <option value="PhD">PhD</option>
        </select>
        <select className="opp-select" value={filterCountry} onChange={e => setFilterCountry(e.target.value)}>
          <option value="all">All Destinations</option>
          <option value="United States">United States</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="Canada">Canada</option>
          <option value="Germany">Germany</option>
          <option value="Australia">Australia</option>
          <option value="Netherlands">Netherlands</option>
          <option value="France">France</option>
          <option value="Sweden">Sweden</option>
        </select>
      </div>

      {/* Top matches */}
      {topMatches.length > 0 ? (
        <section className="opp-section">
          <h2 className="opp-section-title">
            <Zap size={22} color="var(--primary)" /> Best Matches For You
          </h2>
          <div className="opp-grid">
            {topMatches.map(opp => renderCard(opp, true))}
          </div>
        </section>
      ) : (
        !isProfileIncomplete && (
          <div className="opp-no-match">
            <XCircle size={28} color="var(--danger)" />
            <div>
              <h3>No optimal matches cleared the 75% threshold</h3>
              <p>Based on your profile, nothing scored high enough. Boost your GPA, IELTS score, or experience and try again.</p>
            </div>
          </div>
        )
      )}

      {/* All tracked */}
      {otherMatches.length > 0 && (
        <section className="opp-section">
          <h2 className="opp-section-title opp-section-title-muted">All Tracked Opportunities</h2>
          <div className="opp-grid">
            {otherMatches.map(opp => renderCard(opp, false))}
          </div>
        </section>
      )}

      {rawEvaluations.length === 0 && (
        <div className="opp-empty">
          Zero results matched your filters. Reset the selectors to view more opportunities.
        </div>
      )}
    </div>
  );
};

export default OpportunityLab;
