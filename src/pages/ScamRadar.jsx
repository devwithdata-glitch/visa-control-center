import React from 'react';
import Card from '../components/Card';
import { AlertTriangle, Construction, ShieldAlert, CheckCircle, Clock } from 'lucide-react';
import './ScamRadar.css';

const ScamRadar = () => {
  return (
    <div className="scam-radar-page animate-fade-in">
      <div className="scam-header">
        <h1>Scam Radar</h1>
        <p className="subtitle">Identify risks before you trust any agency or offer</p>
      </div>

      <div className="scam-content">
        {/* Section 1: Dev Notice */}
        <Card className="dev-notice-card">
          <div className="dev-notice-content">
            <Construction size={32} className="warning-icon" />
            <div>
              <h3>🚧 This section is currently under development.</h3>
              <p>We are building a system to help users identify scams and avoid misleading offers.</p>
              <p>It will be available in the next few days.</p>
            </div>
          </div>
        </Card>

        <div className="scam-grid">
          {/* Section 2: Common Patterns */}
          <Card className="scam-card patterns-card">
            <h3><AlertTriangle size={20} className="icon-alert" /> Common Scam Patterns</h3>
            <ul className="scam-list">
              <li>Fake job offers with upfront fees</li>
              <li>Guaranteed PR claims</li>
              <li>Low-cost admission traps</li>
              <li>Hidden charges after initial payment</li>
            </ul>
          </Card>

          {/* Section 3: Checklist */}
          <Card className="scam-card checklist-card">
            <h3><CheckCircle size={20} className="icon-success" /> Before You Trust Any Agency</h3>
            <ul className="scam-list checklist">
              <li>Do they guarantee visa approval?</li>
              <li>Do they explain multiple options?</li>
              <li>Do they rush payment?</li>
              <li>Do they hide important details?</li>
            </ul>
          </Card>

          {/* Section 4: What's Coming */}
          <Card className="scam-card coming-soon-card">
            <h3><Clock size={20} className="icon-info" /> What's Coming</h3>
            <ul className="scam-list features">
              <li>Agency search system</li>
              <li>Risk scoring</li>
              <li>User reports</li>
              <li>Personalized warnings</li>
            </ul>
          </Card>
        </div>

        {/* CTA */}
        <div className="scam-cta">
          <ShieldAlert size={28} className="cta-icon" />
          <h2>Stay informed. Stay safe.</h2>
        </div>
      </div>
    </div>
  );
};

export default ScamRadar;
