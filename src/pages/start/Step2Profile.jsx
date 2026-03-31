import { useNavigate } from 'react-router-dom';
import { useVisaFlow } from '../../context/VisaFlowContext';

export default function Step2Profile() {
  const navigate = useNavigate();
  const { flowData, updateFlowData } = useVisaFlow();

  const handleNext = (e) => {
    e.preventDefault();
    navigate('/start/results');
  };

  const handleBack = () => navigate('/start');

  const inputStyle = {
    display: 'block', 
    width: '100%', 
    minHeight: '52px', 
    padding: '0.8rem 1.2rem', 
    marginTop: '0.6rem',
    border: '1px solid #cbd5e1', 
    borderRadius: '8px', 
    boxSizing: 'border-box',
    fontSize: '1.05rem', 
    color: '#1e293b', 
    outline: 'none', 
    background: '#f8fafc',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: 'inherit'
  };

  const labelStyle = { 
    fontWeight: '600', 
    color: '#475569', 
    fontSize: '1.05rem', 
    display: 'block' 
  };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem' }}>
      <h2 style={{ marginBottom: '0.5rem', textAlign: 'center', color: '#1e293b', fontSize: '2rem' }}>Define Profile</h2>
      <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '2.5rem' }}>Help the engine score your {flowData.goal} viability.</p>
      
      <form onSubmit={handleNext} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '2rem' }}>

        {flowData.goal === 'study' && (
          <>
            <label style={labelStyle}>
              Current Qualification
              <select style={inputStyle} value={flowData.qualification} onChange={(e) => updateFlowData({ qualification: e.target.value })}>
                <option value="highschool">High School</option>
                <option value="bachelors">Bachelor's Degree</option>
                <option value="masters">Master's Degree</option>
              </select>
            </label>
            <label style={labelStyle}>
              Cumulative GPA (0-4.0)
              <input type="number" step="0.1" min="0" max="4.0" required style={inputStyle} value={flowData.gpa} onChange={(e) => updateFlowData({ gpa: e.target.value })} placeholder="e.g. 3.5" />
            </label>
            <label style={labelStyle}>
              English Proficiency
              <select style={inputStyle} value={flowData.englishTest} onChange={(e) => updateFlowData({ englishTest: e.target.value })}>
                <option value="none">Not Taken / None</option>
                <option value="ielts">IELTS Verified</option>
                <option value="toefl">TOEFL Verified</option>
              </select>
            </label>
          </>
        )}

        {flowData.goal === 'work' && (
          <>
            <label style={labelStyle}>
              Years of Experience
              <input type="number" min="0" required style={inputStyle} value={flowData.experience} onChange={(e) => updateFlowData({ experience: e.target.value })} placeholder="e.g. 3" />
            </label>
            <label style={labelStyle}>
              Primary Domain
              <select style={inputStyle} value={flowData.domain} onChange={(e) => updateFlowData({ domain: e.target.value })}>
                <option value="tech">Technology / Software</option>
                <option value="healthcare">Healthcare / Medical</option>
                <option value="finance">Finance / Accounting</option>
                <option value="other">Other Fields</option>
              </select>
            </label>
            <label style={labelStyle}>
              English Level
              <select style={inputStyle} value={flowData.englishLevel} onChange={(e) => updateFlowData({ englishLevel: e.target.value })}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="fluent">Fluent / Professional</option>
              </select>
            </label>
          </>
        )}

        {flowData.goal === 'pr' && (
          <>
            <label style={labelStyle}>
              Age
              <input type="number" min="18" max="65" required style={inputStyle} value={flowData.age} onChange={(e) => updateFlowData({ age: e.target.value })} placeholder="e.g. 28" />
            </label>
            <label style={labelStyle}>
              Highest Education
              <select style={inputStyle} value={flowData.education} onChange={(e) => updateFlowData({ education: e.target.value })}>
                <option value="highschool">High School</option>
                <option value="bachelors">Bachelor's Degree</option>
                <option value="masters">Master's Degree</option>
                <option value="phd">Doctorate (PhD)</option>
              </select>
            </label>
            <label style={labelStyle}>
              Years of Skilled Work Experience
              <input type="number" min="0" required style={inputStyle} value={flowData.experience} onChange={(e) => updateFlowData({ experience: e.target.value })} placeholder="e.g. 4" />
            </label>
            <label style={labelStyle}>
              Language Score (IELTS/Equivalent)
              <select style={inputStyle} value={flowData.englishScore} onChange={(e) => updateFlowData({ englishScore: e.target.value })}>
                <option value="low">Low (Band &lt; 6.0)</option>
                <option value="moderate">Moderate (Band 6.0 - 7.0)</option>
                <option value="high">High (Band 7.5+)</option>
              </select>
            </label>
          </>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '1rem' }}>
          <button type="button" onClick={handleBack} style={{ padding: '1rem 2rem', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '999px', cursor: 'pointer', fontWeight: '600', fontSize: '1.05rem', flex: 1, transition: 'all 0.2s' }}>
            &larr; Back
          </button>
          <button type="submit" style={{ padding: '1rem 2rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '999px', cursor: 'pointer', fontWeight: '600', fontSize: '1.05rem', flex: 2, boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)', transition: 'all 0.2s' }}>
            Calculate Score
          </button>
        </div>
      </form>
    </div>
  );
}
