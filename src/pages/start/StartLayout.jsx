import { Outlet, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import './Start.css';

const STEPS = [
  { label: 'Goal', path: '/start' },
  { label: 'Profile', path: '/start/profile' },
  { label: 'Results', path: '/start/results' },
];

export default function StartLayout() {
  const location = useLocation();
  const currentIndex = STEPS.findIndex(s => s.path === location.pathname);
  const isResultsPage = location.pathname === '/start/results';

  return (
    <div className={isResultsPage ? 'results-page' : 'start-page'}>
      {/* Step progress indicator */}
      <div className="start-progress">
        {STEPS.map((step, idx) => (
          <div key={step.path} className="start-step">
            <div className="step-node">
              <div className={`step-bubble ${idx < currentIndex ? 'done' : idx === currentIndex ? 'active' : ''}`}>
                {idx < currentIndex ? <Check size={13} /> : idx + 1}
              </div>
              <span className={`step-label ${idx < currentIndex ? 'done' : idx === currentIndex ? 'active' : ''}`}>
                {step.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className={`step-connector ${idx < currentIndex ? 'done' : ''}`} />
            )}
          </div>
        ))}
      </div>

      {isResultsPage ? (
        <Outlet />
      ) : (
        <div key={location.pathname} className="start-container start-slide-in">
          <Outlet />
        </div>
      )}
    </div>
  );
}
