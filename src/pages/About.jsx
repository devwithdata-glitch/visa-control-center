import React from 'react';
import { ShieldCheck, BookOpen, TrendingUp, Users, AlertTriangle } from 'lucide-react';

const About = () => {
  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Hero */}
      <section style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '999px', padding: '0.35rem 0.875rem', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
          <ShieldCheck size={14} /> About Us
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
          Built to clean up the visa industry
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.65' }}>
          A data-driven platform that replaces agency bias with transparent, personalised visa intelligence.
        </p>
      </section>

      {/* Mission */}
      <div style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)', padding: '2rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen size={20} color="var(--primary)" /> Our Mission
        </h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', margin: 0 }}>
          Many people make life-changing immigration decisions with incomplete or deliberately misleading information.
          Agencies often push one route without explaining the alternatives — sometimes at significant financial and personal cost.
          We built this platform to change that. Every recommendation here is based on data, not commission.
        </p>
      </div>

      {/* What we offer */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { icon: <TrendingUp size={20} color="var(--primary)" />, title: 'Data-backed scoring', desc: 'Recommendations built on publicly available data and official immigration requirements.' },
          { icon: <Users size={20} color="var(--success)" />, title: 'No agency upsell', desc: 'We are not an immigration agency. We don\'t sell, refer, or have affiliate agreements.' },
          { icon: <AlertTriangle size={20} color="var(--warning)" />, title: 'Scam prevention', desc: 'Our Scam Radar is being built to help you identify and avoid fraudulent offers.' },
        ].map((item, i) => (
          <div key={i} style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
            <div style={{ marginBottom: '0.75rem' }}>{item.icon}</div>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.375rem' }}>{item.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.5', margin: 0 }}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', textAlign: 'center' }}>
        <strong style={{ color: 'var(--text-secondary)' }}>Disclaimer:</strong> All information is for educational purposes only and does not constitute legal advice.
        Always cross-check with official government immigration websites before making decisions.
      </div>
    </div>
  );
};

export default About;
