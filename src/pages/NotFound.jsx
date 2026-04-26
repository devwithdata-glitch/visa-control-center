import { useNavigate } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: 'center', padding: '6rem 2rem', maxWidth: '480px', margin: '0 auto' }}>
      <Compass size={56} color="var(--primary)" style={{ marginBottom: '1.5rem', opacity: 0.7 }} strokeWidth={1.5} />
      <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Page not found</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
        Looks like this path doesn't exist. Use the navigation above or head back home.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer' }}
        >
          ← Go Back
        </button>
        <button
          onClick={() => navigate('/')}
          style={{ background: 'var(--primary)', border: 'none', color: 'white', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer' }}
        >
          Home
        </button>
      </div>
    </div>
  );
}
