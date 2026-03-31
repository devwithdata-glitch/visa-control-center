import { Outlet } from 'react-router-dom';
import { VisaFlowProvider } from '../../context/VisaFlowContext';

export default function StartLayout() {
  return (
    <VisaFlowProvider>
      <div className="start-layout-container" style={{ minHeight: '80vh', padding: '2rem' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Visa Guidance</h1>
        <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <Outlet />
        </div>
      </div>
    </VisaFlowProvider>
  );
}
