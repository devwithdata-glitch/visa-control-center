import { useNavigate } from 'react-router-dom';
import { useVisaFlow } from '../../context/VisaFlowContext';
import './Start.css';

const GOAL_LABELS = { study: 'study', work: 'work', pr: 'PR' };

export default function Step2Profile() {
  const navigate = useNavigate();
  const { flowData, updateFlowData } = useVisaFlow();

  const handleNext = (e) => { e.preventDefault(); navigate('/start/results'); };
  const handleBack = () => navigate('/start');

  return (
    <div className="animate-fade-in">
      <div className="start-heading">
        <h2>Your Profile</h2>
        <p>Help the engine score your <strong>{GOAL_LABELS[flowData.goal] || flowData.goal}</strong> viability.</p>
      </div>

      <form onSubmit={handleNext}>
        <div className="profile-form-grid">

          {flowData.goal === 'study' && (
            <>
              <div className="profile-field">
                <label className="profile-label">Field of Study</label>
                <select className="profile-select" value={flowData.fieldOfStudy || 'stem'} onChange={e => updateFlowData({ fieldOfStudy: e.target.value })}>
                  <option value="stem">STEM (Engineering, CS, Science)</option>
                  <option value="medicine">Medicine / Nursing / Healthcare</option>
                  <option value="business">Business / Finance / MBA</option>
                  <option value="arts">Arts / Humanities / Social Science</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">Current Qualification</label>
                <select className="profile-select" value={flowData.qualification} onChange={e => updateFlowData({ qualification: e.target.value })}>
                  <option value="highschool">High School</option>
                  <option value="bachelors">Bachelor's Degree</option>
                  <option value="masters">Master's Degree</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">Cumulative GPA (0 – 4.0)</label>
                <input type="number" step="0.1" min="0" max="4.0" required className="profile-input" value={flowData.gpa} onChange={e => updateFlowData({ gpa: e.target.value })} placeholder="e.g. 3.5" />
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  English Test Score
                  <span className="profile-hint">Band 7.0+ meets most university thresholds; Band 8.0+ is competitive for top-tier</span>
                </label>
                <select className="profile-select" value={flowData.englishScore || 'none'} onChange={e => updateFlowData({ englishScore: e.target.value })}>
                  <option value="none">Not Taken Yet</option>
                  <option value="low">Below Band 6.0 / Below 60 TOEFL</option>
                  <option value="moderate">Band 6.0–6.5 / 60–79 TOEFL</option>
                  <option value="high">Band 7.0–7.5 / 80–99 TOEFL</option>
                  <option value="exceptional">Band 8.0+ / 100+ TOEFL</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  Proof of Funds Available
                  <span className="profile-hint">Insufficient funds is the #1 reason for student visa rejection</span>
                </label>
                <select className="profile-select" value={flowData.budget || 'low'} onChange={e => updateFlowData({ budget: e.target.value })}>
                  <option value="low">Under ₹10L</option>
                  <option value="medium">₹10L – ₹20L</option>
                  <option value="high">₹20L – ₹40L</option>
                  <option value="very_high">₹40L+</option>
                </select>
              </div>
            </>
          )}

          {flowData.goal === 'work' && (
            <>
              <div className="profile-field">
                <label className="profile-label">Years of Relevant Experience</label>
                <input type="number" min="0" required className="profile-input" value={flowData.experience} onChange={e => updateFlowData({ experience: e.target.value })} placeholder="e.g. 3" />
              </div>
              <div className="profile-field">
                <label className="profile-label">Primary Domain</label>
                <select className="profile-select" value={flowData.domain} onChange={e => updateFlowData({ domain: e.target.value })}>
                  <option value="tech">Technology / Software</option>
                  <option value="healthcare">Healthcare / Medical</option>
                  <option value="finance">Finance / Accounting</option>
                  <option value="engineering">Engineering (Civil, Mechanical, Electrical)</option>
                  <option value="other">Other Fields</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  Do you have a job offer in the target country?
                  <span className="profile-hint">Employer sponsorship is the #1 requirement for most skilled worker visas</span>
                </label>
                <select className="profile-select" value={flowData.hasJobOffer || 'no'} onChange={e => updateFlowData({ hasJobOffer: e.target.value })}>
                  <option value="no">No — I will apply independently</option>
                  <option value="yes">Yes — I have a confirmed job offer</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  English Proficiency
                  <span className="profile-hint">Band 7.0+ is the professional communication standard for most employers</span>
                </label>
                <select className="profile-select" value={flowData.englishScore || 'none'} onChange={e => updateFlowData({ englishScore: e.target.value })}>
                  <option value="none">Not Tested / Beginner</option>
                  <option value="low">Below Band 6.0 — Basic</option>
                  <option value="moderate">Band 6.0–6.5 — Intermediate</option>
                  <option value="high">Band 7.0–7.5 — Professional</option>
                  <option value="exceptional">Band 8.0+ — Exceptional</option>
                </select>
              </div>
            </>
          )}

          {flowData.goal === 'pr' && (
            <>
              <div className="profile-field">
                <label className="profile-label">
                  Age
                  <span className="profile-hint">Age 20–35 earns peak CRS points; drops sharply after 44</span>
                </label>
                <input type="number" min="18" max="65" required className="profile-input" value={flowData.age} onChange={e => updateFlowData({ age: e.target.value })} placeholder="e.g. 28" />
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  Highest Education
                  <span className="profile-hint">Masters/PhD adds 135–140 CRS pts vs 120 for Bachelor's</span>
                </label>
                <select className="profile-select" value={flowData.education} onChange={e => updateFlowData({ education: e.target.value })}>
                  <option value="highschool">High School</option>
                  <option value="bachelors">Bachelor's Degree</option>
                  <option value="masters">Master's Degree</option>
                  <option value="phd">Doctorate (PhD)</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  Years of Skilled Work Experience
                  <span className="profile-hint">3+ years in NOC TEER 0–3 is the standard PR threshold</span>
                </label>
                <input type="number" min="0" required className="profile-input" value={flowData.experience} onChange={e => updateFlowData({ experience: e.target.value })} placeholder="e.g. 4" />
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  Language Score (IELTS / CLB)
                  <span className="profile-hint">CLB 9+ (Band 7.5+) earns max language points — single biggest score lever</span>
                </label>
                <select className="profile-select" value={flowData.englishScore || 'low'} onChange={e => updateFlowData({ englishScore: e.target.value })}>
                  <option value="low">Low — Band &lt; 6.0 / CLB 1–6</option>
                  <option value="moderate">Moderate — Band 6.0–7.0 / CLB 7–8</option>
                  <option value="high">High — Band 7.5+ / CLB 9–10</option>
                  <option value="exceptional">Exceptional — Band 8.0+ / CLB 10–12</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  French Language Proficiency
                  <span className="profile-hint">French adds up to 50 CRS points and opens francophone PNP streams (Canada)</span>
                </label>
                <select className="profile-select" value={flowData.frenchLanguage || 'none'} onChange={e => updateFlowData({ frenchLanguage: e.target.value })}>
                  <option value="none">None / Not applicable</option>
                  <option value="basic">Basic — Simple conversations</option>
                  <option value="proficient">Proficient — TCF/TEF tested (CLB 5+)</option>
                  <option value="fluent">Fluent — TEF B2 or above</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  Valid Job Offer in Target Country?
                  <span className="profile-hint">LMIA-backed offer adds 50–200 CRS pts depending on NOC level</span>
                </label>
                <select className="profile-select" value={flowData.hasJobOffer || 'no'} onChange={e => updateFlowData({ hasJobOffer: e.target.value })}>
                  <option value="no">No job offer</option>
                  <option value="yes">Yes — I have a valid job offer</option>
                </select>
              </div>
              <div className="profile-field">
                <label className="profile-label">
                  Provincial / State Nominee (PNP / SNP)?
                  <span className="profile-hint">PNP nomination adds 600 CRS points — effectively a near-guarantee of ITA</span>
                </label>
                <select className="profile-select" value={flowData.hasPNP || 'no'} onChange={e => updateFlowData({ hasPNP: e.target.value })}>
                  <option value="no">Not nominated</option>
                  <option value="yes">Yes — I hold a provincial nomination</option>
                </select>
              </div>
            </>
          )}
        </div>

        <div className="start-actions">
          <button type="button" className="start-btn-back" onClick={handleBack}>← Back</button>
          <button type="submit" className="start-btn-next">Calculate Score →</button>
        </div>
      </form>
    </div>
  );
}
