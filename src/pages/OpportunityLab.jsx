import React, { useState } from 'react';
import { useVisaFlow } from '../context/VisaFlowContext';
import { generateLabRecommendations } from '../engine/opportunityEngine';
import {
  Search,
  Award,
  CheckCircle2,
  Navigation,
  Zap,
  XCircle
} from 'lucide-react';
import './VisaWiki.css';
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

const capitalize = (value) => value ? value.charAt(0).toUpperCase() + value.slice(1) : '';

const OpportunityLab = () => {
  const { flowData } = useVisaFlow();
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterCountry, setFilterCountry] = useState('all');

  const user = flowData || {};
  const isProfileIncomplete = !user.gpa && !user.experience && !user.budget;

  let rawEvaluations = generateLabRecommendations(user);
  if (filterLevel !== 'all') rawEvaluations = rawEvaluations.filter(e => e.level === filterLevel);
  if (filterCountry !== 'all') rawEvaluations = rawEvaluations.filter(e => e.country.toLowerCase() === filterCountry.toLowerCase());

  const topMatches = rawEvaluations.filter(e => e.matchScore >= 75).slice(0, 3);
  const otherMatches = rawEvaluations.filter(e => !topMatches.includes(e));

  const renderCard = (opp, isHero = false) => {
    const fundingMeta = fundingPalette[opp.funding?.toLowerCase()] || { bg: '#f1f5f9', color: '#475569' };
    return (
      <article
        key={opp.id}
        className="opp-card animate-fade-in"
        style={{
          padding: isHero ? '2.5rem' : '2rem',
          border: isHero ? '2px solid rgba(59, 130, 246, 0.35)' : '1px solid #e2e8f0',
          background: '#ffffff',
          borderRadius: '24px',
          boxShadow: isHero ? '0 18px 40px rgba(15, 23, 42, 0.12)' : '0 6px 16px rgba(15, 23, 42, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          position: 'relative'
        }}
      >
        <div className="opp-card-match">
          <span className="opp-match-score" style={{ color: opp.matchScore >= 80 ? '#16a34a' : opp.matchScore >= 50 ? '#f59e0b' : '#dc2626' }}>
            {opp.matchScore}%
          </span>
          <span className="opp-match-label">Match</span>
        </div>

        <div className="opp-card-topline">
          <div>
            <h3>{opp.title}</h3>
            <p className="opp-card-meta">
              {opp.country} · {capitalize(opp.level)} · {capitalize(opp.type)}
            </p>
          </div>
          <div className="opp-card-badges">
            <span className="opp-funding-pill" style={{ background: fundingMeta.bg, color: fundingMeta.color }}>
              {capitalize(opp.funding)}
            </span>
            {opp.isDeadlineSoon && (
              <span className="opp-deadline-pill">Deadline Soon</span>
            )}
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
                <li key={`benefit-${idx}`}><CheckCircle2 size={14} /> {benefit}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Requirements</h4>
            <ul>
              {opp.requirements.slice(0, 2).map((req, idx) => (
                <li key={`req-${idx}`}>{req}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="opp-card-explanation">
          <CheckCircle2 size={16} />
          <p>{opp.explanation}</p>
        </div>

        <div className="opp-card-tags">
          {opp.tags.map((tag, idx) => (
            <span key={`${tag}-${idx}`} className="opp-tag-pill">
              {tag}
            </span>
          ))}
        </div>

        <div className="opp-card-footer">
          <div className="opp-award">
            <Award size={18} /> <span>{opp.amount}</span>
          </div>
          <a
            className="btn-premium opp-apply-btn"
            href={opp.officialLink}
            target="_blank"
            rel="noreferrer"
            title="You will be redirected to the official application page"
          >
            Apply <Navigation size={14} />
          </a>
        </div>
      </article>
    );
  };

  return (
    <div className="wiki-page-premium animate-fade-in opp-page" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', padding: '4rem 0' }}>
      <div className="wiki-container">
        <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
            Opportunity <span style={{ color: '#3b82f6' }}>Lab</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#475569', maxWidth: '650px', margin: '0 auto', lineHeight: '1.6' }}>
            Your centralized recommendation engine automatically tracks competitive scholarships, fellowships, and work pathways scored directly against your profile.
          </p>
        </header>

        {isProfileIncomplete && (
          <div className="premium-card animate-fade-in" style={{ textAlign: 'center', padding: '3rem 2rem', border: '2px solid #e2e8f0', background: '#ffffff', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '1rem' }}>We need your parameters to run the engine.</h2>
            <p style={{ fontSize: '1.1rem', color: '#475569', marginBottom: '2rem' }}>
              Currently showing fallback listings. Visit VisaWiki or the /start funnel to add GPA, budget, and experience so we can personalize the scores.
            </p>
          </div>
        )}

        <div className="premium-card filter-container" style={{ padding: '1.5rem', marginBottom: '4rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', color: '#334155' }}>
            <Search size={20} /> Filter Engine:
          </div>
          <select
            className="premium-select"
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            style={{ minWidth: '200px', background: '#f8fafc' }}
          >
            <option value="all">All Levels</option>
            <option value="UG">UG (Undergraduate)</option>
            <option value="PG">PG (Master’s)</option>
            <option value="PhD">PhD</option>
          </select>
          <select
            className="premium-select"
            value={filterCountry}
            onChange={(e) => setFilterCountry(e.target.value)}
            style={{ minWidth: '200px', background: '#f8fafc' }}
          >
            <option value="all">All Available Destinations</option>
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

        {topMatches.length > 0 ? (
          <div style={{ marginBottom: '5rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Zap color="#3b82f6" size={28} /> Best Matches For You
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
              {topMatches.map(opp => renderCard(opp, true))}
            </div>
          </div>
        ) : (
          !isProfileIncomplete && (
            <div className="premium-card animate-fade-in" style={{ padding: '3rem', border: '1px solid #fecaca', background: '#fef2f2', marginBottom: '5rem', display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
              <XCircle size={32} color="#dc2626" />
              <div>
                <h3 style={{ fontSize: '1.6rem', color: '#991b1b', margin: '0 0 0.5rem 0' }}>No optimal matches cleared the 80% threshold.</h3>
                <p style={{ color: '#b91c1c', fontSize: '1.1rem', margin: '0 0 1.5rem 0', lineHeight: '1.6' }}>
                  Based on your current GPA and experience, nothing scored high enough. Boost your profile (GPA, IELTS, experience) and refresh the filters.
                </p>
              </div>
            </div>
          )
        )}

        {otherMatches.length > 0 && (
          <section>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a', marginBottom: '2rem', paddingLeft: '1rem', borderLeft: '4px solid #cbd5e1' }}>
              All Tracked Opportunities
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
              {otherMatches.map(opp => renderCard(opp, false))}
            </div>
          </section>
        )}

        {rawEvaluations.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b', fontSize: '1.2rem' }}>
            Zero results matched your filters. Reset the selectors to view more opportunities.
          </div>
        )}
      </div>
    </div>
  );
};

export default OpportunityLab;
