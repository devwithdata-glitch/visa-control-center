import React from 'react';
import Card from '../components/Card';

const About = () => {
  return (
    <div className="about-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '2rem' }}>
      <Card hoverEffect>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>About Visa Control Center</h1>
        <div style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1rem' }}>
          <p style={{ marginBottom: '1rem' }}>
            Built by a Data Analyst to clean up the visa industry. Informational only, not legal advice.
            Our goal is to provide realistic, data-backed guidance tailored to your profile—without the spam and agent upsells.
          </p>
          <p>
            We believe you deserve honest answers about your chances of securing a visa. Avoid getting scammed by shady agents and consult official government websites when in doubt.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default About;
