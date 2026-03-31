import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import { 
  ArrowRight, ShieldCheck, CheckCircle, BookOpen, Compass,
  AlertTriangle, Globe, Sparkles, Lightbulb, Search, BookText
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page animate-fade-in">
      {/* 1. HERO SECTION */}
      <section className="hero-section cinematic-hero">
        <div className="hero-content">
          <div className="hero-text-content">
            <h1 className="hero-title">The world is big.<br/>Choose your path — not a trap.</h1>
            <p className="hero-subtitle">
              Understand visa pathways, avoid scams, and make decisions with clarity.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary start-btn modern-btn" onClick={() => navigate('/start')}>
                Start Analysis <ArrowRight size={18} style={{marginLeft: '0.5rem'}} />
              </button>
              <button className="btn btn-secondary explore-btn modern-btn" onClick={() => navigate('/visa-wiki')}>
                Explore Visa Wiki <BookOpen size={18} style={{marginLeft: '0.5rem'}} />
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="glow-orb main-orb"></div>
            <div className="glow-orb secondary-orb"></div>
            <div className="floating-illustration">
              <Compass size={80} className="hero-illustration-icon text-primary" strokeWidth={1.5} />
              <div className="floating-card c1"><ShieldCheck size={24} className="text-success" /></div>
              <div className="floating-card c2"><Sparkles size={24} className="text-warning" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section className="trust-section">
        <div className="trust-grid">
          <div className="trust-item">
            <ShieldCheck size={28} className="trust-icon" />
            <span>Not an agency</span>
          </div>
          <div className="trust-item">
            <CheckCircle size={28} className="trust-icon" />
            <span>No selling</span>
          </div>
          <div className="trust-item">
            <BookOpen size={28} className="trust-icon" />
            <span>Independent information</span>
          </div>
        </div>
      </section>

      {/* 3. WHY THIS EXISTS */}
      <section className="why-section">
        <div className="why-visual">
          <div className="abstract-transition">
            <AlertTriangle size={48} className="text-muted fade-icon" />
            <ArrowRight size={32} className="text-primary transition-icon" />
            <Lightbulb size={56} className="text-success bright-icon" />
          </div>
        </div>
        <div className="why-text">
          <h2>Many people make life-changing decisions with incomplete or misleading information.</h2>
          <p>This platform exists to help you understand what really works.</p>
          <blockquote className="subtle-quote">
            "Clarity before commitment is the smartest decision."
          </blockquote>
        </div>
      </section>

      {/* 4. FEATURES SECTION */}
      <section className="features-section">
        <div className="features-grid">
          <Card className="feature-card" hoverEffect onClick={() => navigate('/visa-wiki')}>
            <div className="feature-icon-wrapper i-blue">
              <BookText size={32} />
            </div>
            <h3>Visa Wiki</h3>
            <p>Understand visa pathways before choosing</p>
          </Card>
          
          <Card className="feature-card" hoverEffect onClick={() => navigate('/opportunity-lab')}>
            <div className="feature-icon-wrapper i-purple">
              <Search size={32} />
            </div>
            <h3>Opportunity Lab</h3>
            <p>Explore scholarships and apply directly</p>
          </Card>

          <Card className="feature-card" hoverEffect onClick={() => navigate('/scam-radar')}>
            <div className="feature-icon-wrapper i-orange">
              <ShieldCheck size={32} />
            </div>
            <h3>Scam Radar</h3>
            <p>Identify scams and avoid risky offers</p>
          </Card>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="how-it-works-section">
        <h2 className="section-title text-center">How It Works</h2>
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <Globe size={40} className="step-icon text-primary" />
            <h3>Select a country</h3>
          </div>
          <div className="step-line"></div>
          <div className="step-item">
            <div className="step-number">2</div>
            <BookOpen size={40} className="step-icon text-primary" />
            <h3>Understand your options</h3>
          </div>
          <div className="step-line"></div>
          <div className="step-item">
            <div className="step-number">3</div>
            <Compass size={40} className="step-icon text-primary" />
            <h3>Get personalized guidance</h3>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="final-cta-section dark-section">
        <div className="cta-content">
          <h2>Start with clarity, not confusion</h2>
          <button className="btn btn-primary start-btn modern-btn cta-btn" onClick={() => navigate('/start')}>
            Start Now <ArrowRight size={20} style={{marginLeft: '0.5rem'}} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
