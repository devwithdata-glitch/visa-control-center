import { useNavigate } from 'react-router-dom';
import { useVisaFlow } from '../../context/VisaFlowContext';
import { Briefcase, GraduationCap, Home as HomeIcon, ChevronRight } from 'lucide-react';
import './Start.css';

const GOALS = [
  { id: 'study', label: 'Study Abroad', desc: 'University admissions & student visas', icon: <GraduationCap size={22} /> },
  { id: 'work', label: 'Work Overseas', desc: 'Skilled worker & employer-sponsored routes', icon: <Briefcase size={22} /> },
  { id: 'pr', label: 'Permanent Residency', desc: 'Points-based & long-term settlement', icon: <HomeIcon size={22} /> },
];

export default function Step1Goal() {
  const navigate = useNavigate();
  const { flowData, updateFlowData } = useVisaFlow();

  const handleSelect = (goal) => updateFlowData({ goal });
  const handleNext = () => { if (flowData.goal) navigate('/start/profile'); };

  return (
    <div className="animate-fade-in">
      <div className="start-heading">
        <h2>What's your goal?</h2>
        <p>Select your primary objective to map realistic pathways.</p>
      </div>

      <div className="goal-list">
        {GOALS.map((g) => (
          <button
            key={g.id}
            type="button"
            className={`goal-card ${flowData.goal === g.id ? 'selected' : ''}`}
            onClick={() => handleSelect(g.id)}
          >
            <div className="goal-card-left">
              <div className="goal-icon">{g.icon}</div>
              <div>
                <div className="goal-card-label">{g.label}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>{g.desc}</div>
              </div>
            </div>
            {flowData.goal === g.id && <ChevronRight size={18} color="var(--primary)" />}
          </button>
        ))}
      </div>

      <button
        className="start-btn-next start-btn-center"
        onClick={handleNext}
        disabled={!flowData.goal}
      >
        Continue →
      </button>
    </div>
  );
}
