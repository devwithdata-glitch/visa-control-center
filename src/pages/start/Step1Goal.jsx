import { useNavigate } from 'react-router-dom';
import { useVisaFlow } from '../../context/VisaFlowContext';
import { Briefcase, GraduationCap, Home as HomeIcon, ChevronRight } from 'lucide-react';
import Card from '../../components/Card';

export default function Step1Goal() {
  const navigate = useNavigate();
  const { flowData, updateFlowData } = useVisaFlow();

  const handleSelect = (goal) => {
    updateFlowData({ goal });
  };

  const handleNext = () => {
    if (flowData.goal) {
      navigate('/start/profile');
    }
  };

  const goals = [
    { id: 'study', label: 'Study Abroad', icon: <GraduationCap size={28} /> },
    { id: 'work', label: 'Work Overseas', icon: <Briefcase size={28} /> },
    { id: 'pr', label: 'Permanent Residency', icon: <HomeIcon size={28} /> },
  ];

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center', color: '#1e293b', fontSize: '2rem' }}>Check Your Possibility</h2>
      <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '2.5rem' }}>Select your primary goal to map out realistic pathways.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem' }}>
        {goals.map((g) => (
          <Card 
            key={g.id}
            hoverEffect
            onClick={() => handleSelect(g.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.5rem 2rem',
              border: flowData.goal === g.id ? '2px solid #2563eb' : '2px solid transparent',
              cursor: 'pointer',
              background: flowData.goal === g.id ? '#eff6ff' : '#fff',
              transition: 'all 0.2s ease-in-out',
              opacity: flowData.goal && flowData.goal !== g.id ? 0.7 : 1
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ 
                color: flowData.goal === g.id ? '#2563eb' : '#64748b',
                background: flowData.goal === g.id ? '#dbeafe' : '#f1f5f9',
                padding: '1rem',
                borderRadius: '12px'
              }}>{g.icon}</div>
              <strong style={{ fontSize: '1.25rem', color: '#1e293b' }}>{g.label}</strong>
            </div>
            {flowData.goal === g.id && <ChevronRight size={24} color="#2563eb" />}
          </Card>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button 
          onClick={handleNext}
          disabled={!flowData.goal}
          style={{
            padding: '1rem 3rem',
            background: flowData.goal ? '#2563eb' : '#cbd5e1',
            color: '#fff',
            border: 'none',
            borderRadius: '999px',
            cursor: flowData.goal ? 'pointer' : 'not-allowed',
            fontWeight: '600',
            fontSize: '1.1rem',
            boxShadow: flowData.goal ? '0 4px 14px 0 rgba(37, 99, 235, 0.39)' : 'none',
            transition: 'all 0.2s'
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
