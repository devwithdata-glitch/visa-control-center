import React from 'react';
import { AlertTriangle, Construction, ShieldAlert, CheckCircle, Clock, Search, FileWarning } from 'lucide-react';
// Note: Card component no longer used here; scam cards use plain div with CSS
import './ScamRadar.css';

const WARNING_SIGNS = [
  'Agency guarantees visa approval (no one can)',
  'Upfront fees before any services begin',
  'No official license or MARN/ICCRC number',
  'Pressure to pay quickly before "quota closes"',
  'Only communicates over WhatsApp, never email',
  'Low-cost admission offers from unknown universities',
];

const CHECKLIST = [
  'Do they explain multiple visa pathways?',
  'Do they provide written agreements?',
  'Are they registered with a government body?',
  'Do they show real, verifiable success cases?',
  'Do they acknowledge your risks honestly?',
  'Do they give you time to review options?',
];

const COMING_SOON = [
  'Agency search & verification engine',
  'Risk scoring by country & agency type',
  'Community-reported scam database',
  'Personalised red-flag alerts',
];

const ScamRadar = () => {
  return (
    <div className="scam-radar-page animate-fade-in">
      {/* Header */}
      <div className="scam-header">
        <div className="scam-eyebrow">
          <ShieldAlert size={14} /> Scam Radar
        </div>
        <h1>Identify risks before you trust anyone</h1>
        <p>Protect yourself from fraudulent agencies and misleading offers with our upcoming intelligence tools.</p>
      </div>

      {/* Dev Notice */}
      <div className="scam-dev-notice">
        <div className="scam-dev-icon">
          <Construction size={22} color="#d97706" />
        </div>
        <div>
          <h3>Under active development</h3>
          <p>We're building a full scam detection engine. For now, use the resources below to protect yourself.</p>
        </div>
      </div>

      {/* Info grid */}
      <div className="scam-grid">
        {/* Warning signs */}
        <div className="scam-card">
          <div className="scam-card-header">
            <div className="scam-card-icon" style={{ background: '#fee2e2', color: 'var(--danger)' }}>
              <FileWarning size={18} />
            </div>
            <h3>Red Flags to Watch For</h3>
          </div>
          <ul className="scam-list">
            {WARNING_SIGNS.map((sign, i) => (
              <li key={i} className="scam-list-item warning">
                <AlertTriangle size={13} className="scam-item-icon" />
                {sign}
              </li>
            ))}
          </ul>
        </div>

        {/* Checklist */}
        <div className="scam-card">
          <div className="scam-card-header">
            <div className="scam-card-icon" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}>
              <CheckCircle size={18} />
            </div>
            <h3>Before You Trust an Agency</h3>
          </div>
          <ul className="scam-list">
            {CHECKLIST.map((item, i) => (
              <li key={i} className="scam-list-item check">
                <CheckCircle size={13} className="scam-item-icon" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Coming soon */}
        <div className="scam-card scam-card-coming">
          <div className="scam-card-header">
            <div className="scam-card-icon" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <Clock size={18} />
            </div>
            <h3>Coming Soon</h3>
          </div>
          <ul className="scam-list">
            {COMING_SOON.map((item, i) => (
              <li key={i} className="scam-list-item upcoming">
                <Search size={13} className="scam-item-icon" />
                {item}
              </li>
            ))}
          </ul>
          <div className="scam-coming-notice">
            <p>Be notified when Scam Radar launches — check back soon.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="scam-cta">
        <ShieldAlert size={24} />
        <div>
          <h2>Stay informed. Stay safe.</h2>
          <p>Until Scam Radar is live, always verify agencies through official government portals and never pay upfront fees without a signed contract.</p>
        </div>
      </div>
    </div>
  );
};

export default ScamRadar;
