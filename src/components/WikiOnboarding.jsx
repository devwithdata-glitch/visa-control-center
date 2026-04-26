import React, { useState } from 'react';
import { ArrowRight, ChevronDown, CheckCircle2, ShieldAlert, List, Zap, SkipForward } from 'lucide-react';
import '../pages/VisaWiki.css';
/* WikiOnboarding shares VisaWiki styles for consistency */

const WikiOnboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isWhyExpanded, setIsWhyExpanded] = useState(false);

  const handleFinish = (shouldOpenProfile = false) => {
    localStorage.setItem('wiki_onboarding_completed', 'true');
    onComplete(shouldOpenProfile);
  };

  return (
    <div className="onboarding-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', padding: '2rem' }}>
      
      {/* GLOBAL SKIP FOR CONVENIENCE */}
      <button 
        onClick={() => handleFinish(false)}
        style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'transparent', border: 'none', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '1rem', fontWeight: '500', transition: 'color 0.2s ease' }}
        onMouseOver={(e) => e.target.style.color = '#0f172a'}
        onMouseOut={(e) => e.target.style.color = '#64748b'}
      >
        Skip Onboarding <SkipForward size={16} />
      </button>

      <div className="premium-card animate-fade-in-up" key={step} style={{ maxWidth: '600px', width: '100%', padding: '3.5rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)' }}>
        
        {/* PROGRESS INDICATOR */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
          <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.4rem 1rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Step {step} of 5
          </span>
        </div>

        {/* STEP 1: THE HOOK */}
        {step === 1 && (
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', lineHeight: '1.2', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Make the right move abroad — without guessing
            </h1>
            <p style={{ fontSize: '1.15rem', color: '#475569', marginBottom: '2rem', lineHeight: '1.6' }}>
              We don’t just show visa information.<br/>
              We help you understand what actually works for your situation.
            </p>
            <p style={{ fontSize: '1.05rem', fontWeight: '600', color: '#3b82f6', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <ShieldAlert size={18} /> No agents. No bias. Just clarity.
            </p>

            <button className="btn-premium" onClick={() => setStep(2)} style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', marginBottom: '2rem' }}>
              Start <ArrowRight size={18} style={{ display: 'inline-block', marginLeft: '0.5rem', verticalAlign: 'middle' }} />
            </button>

            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
              <button 
                onClick={() => setIsWhyExpanded(!isWhyExpanded)} 
                style={{ background: 'transparent', border: 'none', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', color: '#475569', fontSize: '1.05rem', fontWeight: '600', padding: '0.5rem 0' }}
              >
                Why this exists
                <ChevronDown size={20} style={{ transform: isWhyExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }} />
              </button>
              
              {isWhyExpanded && (
                <div className="animate-fade-in" style={{ marginTop: '1.5rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', textAlign: 'left', color: '#334155', fontSize: '1rem', lineHeight: '1.7' }}>
                  Many people make life-changing decisions with incomplete information. <br/><br/>
                  Agencies often push one route without explaining alternatives. Students end up paying large amounts without understanding risks.<br/><br/>
                  We built this platform to change that.<br/><br/>
                  Here, you don’t just see visa options — you understand what actually works for your profile. So whatever decision you make, you make it with clarity — not pressure.
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: MECHANISM */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', marginBottom: '2rem', textAlign: 'center' }}>
              What This Page Does
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s', display: 'flex', alignItems: 'flex-start', gap: '1rem', background: '#f0f9ff', padding: '1.5rem', borderLeft: '4px solid #3b82f6', borderRadius: '0 12px 12px 0' }}>
                <List color="#2563eb" size={24} style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <p style={{ margin: 0, color: '#1e3a8a', fontSize: '1.1rem', fontWeight: '500' }}>Understand real visa pathways (Study, Work, PR)</p>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s', display: 'flex', alignItems: 'flex-start', gap: '1rem', background: '#f0fdf4', padding: '1.5rem', borderLeft: '4px solid #10b981', borderRadius: '0 12px 12px 0' }}>
                <CheckCircle2 color="#059669" size={24} style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <p style={{ margin: 0, color: '#064e3b', fontSize: '1.1rem', fontWeight: '500' }}>See exactly what is realistic for your specific profile</p>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.5s', display: 'flex', alignItems: 'flex-start', gap: '1rem', background: '#fef2f2', padding: '1.5rem', borderLeft: '4px solid #ef4444', borderRadius: '0 12px 12px 0' }}>
                <ShieldAlert color="#dc2626" size={24} style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <p style={{ margin: 0, color: '#7f1d1d', fontSize: '1.1rem', fontWeight: '500' }}>Avoid misleading or incomplete guidance traps</p>
              </div>
            </div>
            <button className="btn-premium" onClick={() => setStep(3)} style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem' }}>
              Next <ArrowRight size={18} style={{ display: 'inline-block', marginLeft: '0.5rem', verticalAlign: 'middle' }} />
            </button>
          </div>
        )}

        {/* STEP 3: REALITY INSIGHT */}
        {step === 3 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ background: '#fff1f2', border: '2px solid #fecdd3', borderRadius: '16px', padding: '2.5rem 2rem', marginBottom: '2.5rem' }}>
              <ShieldAlert color="#ef4444" size={48} style={{ margin: '0 auto 1.5rem auto' }} />
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#9f1239', marginBottom: '1.5rem', lineHeight: '1.3' }}>
                Why most people make mistakes
              </h2>
              <ul style={{ margin: 0, paddingLeft: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left', color: '#be123c', fontSize: '1.05rem', fontWeight: '500' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}><span style={{ color: '#ef4444', fontWeight: 'bold' }}>•</span> Agencies often push one route without explaining alternatives.</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}><span style={{ color: '#ef4444', fontWeight: 'bold' }}>•</span> You may not physically know what’s happening behind the scenes.</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}><span style={{ color: '#ef4444', fontWeight: 'bold' }}>•</span> Wrong statistical decisions continuously cost time and heavily drain money.</li>
              </ul>
            </div>
            <button className="btn-premium" onClick={() => setStep(4)} style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', background: '#ef4444', color: 'white' }}>
              Got it <ArrowRight size={18} style={{ display: 'inline-block', marginLeft: '0.5rem', verticalAlign: 'middle' }} />
            </button>
          </div>
        )}

        {/* STEP 4: USAGE MANUAL */}
        {step === 4 && (
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', marginBottom: '2.5rem', textAlign: 'center' }}>
              How to Use the Engine
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#f1f5f9', color: '#0f172a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: '800', flexShrink: 0 }}>1</div>
                <p style={{ margin: 0, fontSize: '1.2rem', color: '#334155', fontWeight: '500' }}>Select a target destination country.</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#f1f5f9', color: '#0f172a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: '800', flexShrink: 0 }}>2</div>
                <p style={{ margin: 0, fontSize: '1.2rem', color: '#334155', fontWeight: '500' }}>Organically review all core visa paths.</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#dbeafe', color: '#1e3a8a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: '800', flexShrink: 0 }}><Zap size={20} /></div>
                <p style={{ margin: 0, fontSize: '1.2rem', color: '#1e40af', fontWeight: '700' }}>Deploy Visa Intelligence for personalized analysis.</p>
              </div>
            </div>
            <button className="btn-premium" onClick={() => setStep(5)} style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem' }}>
              Continue <ArrowRight size={18} style={{ display: 'inline-block', marginLeft: '0.5rem', verticalAlign: 'middle' }} />
            </button>
          </div>
        )}

        {/* STEP 5: PERSONALIZATION PROMPT */}
        {step === 5 && (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem', lineHeight: '1.2' }}>
              Want personalized guidance?
            </h2>
            <p style={{ fontSize: '1.15rem', color: '#475569', marginBottom: '3rem', lineHeight: '1.6' }}>
              We can securely analyze your unique profile matrices right now and instantly compute your mathematical best path.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button 
                className="btn-premium" 
                onClick={() => handleFinish(true)} 
                style={{ width: '100%', padding: '1.25rem', fontSize: '1.15rem', background: '#10b981', color: 'white', border: 'none', boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)' }}
              >
                Yes, analyze my profile <ArrowRight size={18} style={{ display: 'inline-block', marginLeft: '0.5rem', verticalAlign: 'middle' }} />
              </button>
              
              <button 
                onClick={() => handleFinish(false)} 
                style={{ width: '100%', padding: '1.25rem', fontSize: '1.05rem', background: 'transparent', color: '#64748b', border: '1px solid #cbd5e1', borderRadius: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s ease' }}
                onMouseOver={(e) => { e.target.style.background = '#f8fafc'; e.target.style.color = '#0f172a'; }}
                onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#64748b'; }}
              >
                Skip for now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WikiOnboarding;
