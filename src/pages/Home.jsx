import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck, CheckCircle, BookOpen, Compass,
  AlertTriangle, Globe, Sparkles, Lightbulb, Search, BookText, Zap
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page animate-fade-in">

      {/* 1. HERO */}
      <section className="hero-section">
        <div className="home-inner">
          <div className="hero-content">
            <div className="hero-text-content">
              <div className="hero-eyebrow">
                <Zap size={13} />
                Free · No sign-up required
              </div>
              <h1 className="hero-title">
                Your visa path,<br />
                <span className="hero-highlight">without the noise</span>
              </h1>
              <p className="hero-subtitle">
                Understand visa pathways, spot scams, and get personalized country
                recommendations — all in one place.
              </p>
              <div className="hero-actions">
                <button className="hero-btn-primary" onClick={() => navigate('/start')}>
                  Start Free Analysis <ArrowRight size={18} />
                </button>
                <button className="hero-btn-secondary" onClick={() => navigate('/visa-wiki')}>
                  Explore Visa Wiki <BookOpen size={18} />
                </button>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-card-stack">
                <div className="hero-card hero-card-main">
                  <div className="hero-card-label">Top Match</div>
                  <div className="hero-card-title">Canada — Express Entry</div>
                  <div className="hero-card-score">87%</div>
                  <div className="hero-score-bar">
                    <div className="hero-score-fill"></div>
                  </div>
                  <div className="hero-card-sub">Processing · 6–8 months</div>
                </div>
                <div className="hero-card hero-card-mini hero-card-mini-1">
                  <div className="hero-card-label">Match</div>
                  <div className="hero-card-title">Germany</div>
                  <div className="hero-card-score" style={{ fontSize: '1.5rem' }}>74%</div>
                </div>
                <div className="hero-card hero-card-mini hero-card-mini-2">
                  <div className="hero-card-label">Match</div>
                  <div className="hero-card-title">Australia</div>
                  <div className="hero-card-score" style={{ fontSize: '1.5rem' }}>68%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="trust-section">
        <div className="home-inner">
          <div className="trust-grid">
            <div className="trust-item">
              <ShieldCheck size={22} className="trust-icon" />
              <span>Not an agency</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <CheckCircle size={22} className="trust-icon" />
              <span>No upsell · No commissions</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <BookOpen size={22} className="trust-icon" />
              <span>Independent information</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURES */}
      <section className="features-section">
        <div className="home-inner">
          <div className="section-eyebrow"><Sparkles size={13} /> What we offer</div>
          <h2 className="section-title-lg">Everything you need to<br />make the right move</h2>
          <p className="section-desc">
            Tools built for clarity, not confusion. No consultants, no hidden fees.
          </p>
          <div className="features-grid">
            <div className="feature-card" onClick={() => navigate('/visa-wiki')}>
              <div className="feature-icon-wrapper i-blue"><BookText size={28} /></div>
              <h3>Visa Wiki</h3>
              <p>Deep-dive into visa pathways for study, work, and PR across 5 major countries. Know before you go.</p>
              <div className="feature-card-arrow">Explore <ArrowRight size={14} /></div>
            </div>
            <div className="feature-card" onClick={() => navigate('/opportunity-lab')}>
              <div className="feature-icon-wrapper i-purple"><Search size={28} /></div>
              <h3>Opportunity Lab</h3>
              <p>Discover scholarships, grants, and programs matched to your profile — with real deadlines and links.</p>
              <div className="feature-card-arrow">Browse <ArrowRight size={14} /></div>
            </div>
            <div className="feature-card" onClick={() => navigate('/scam-radar')}>
              <div className="feature-icon-wrapper i-orange"><ShieldCheck size={28} /></div>
              <h3>Scam Radar</h3>
              <p>Recognize red flags before they cost you money. Protect yourself from the most common migration scams.</p>
              <div className="feature-card-arrow">Learn more <ArrowRight size={14} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY */}
      <section className="why-section">
        <div className="home-inner">
          <div className="why-inner">
            <div className="why-visual">
              <div className="abstract-transition">
                <AlertTriangle size={44} color="#f59e0b" />
                <ArrowRight size={28} color="#3b82f6" />
                <Lightbulb size={52} color="#22c55e" />
              </div>
            </div>
            <div className="why-text">
              <h2>Many people make life-changing decisions with incomplete or misleading information.</h2>
              <p>
                Visa consultants profit from confusion. We built this so you can understand
                your options clearly — before spending a cent.
              </p>
              <blockquote className="subtle-quote">
                "Clarity before commitment is the smartest decision you can make."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="how-it-works-section">
        <div className="home-inner">
          <div className="section-eyebrow"><Zap size={13} /> Simple process</div>
          <h2 className="section-title-lg">Get your results in 3 steps</h2>
          <div className="steps-container">
            <div className="step-item">
              <div className="step-number">1</div>
              <Globe size={36} className="step-icon" />
              <h3>Tell us your goal</h3>
              <p>Study, work, or permanent residency — choose what matters to you.</p>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <BookOpen size={36} className="step-icon" />
              <h3>Share your profile</h3>
              <p>A few quick questions about your background. No account needed.</p>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <Compass size={36} className="step-icon" />
              <h3>Get ranked results</h3>
              <p>See which countries match best, scored by your actual eligibility.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="final-cta-section">
        <div className="home-inner">
          <div className="cta-content">
            <h2>Start with clarity,<br />not confusion</h2>
            <p>Free analysis · Takes under 3 minutes · No sign-up required</p>
            <button className="cta-btn" onClick={() => navigate('/start')}>
              Start Free Analysis <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
