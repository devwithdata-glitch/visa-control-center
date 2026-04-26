import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useVisaFlow } from '../context/VisaFlowContext';
import { supabase } from '../lib/supabase';
import { BookmarkCheck, Trash2, RotateCcw, TrendingUp, Inbox, ShieldCheck } from 'lucide-react';

const GOAL_LABELS = { study: 'Study Abroad', work: 'Work Overseas', pr: 'Permanent Residency' };
const GOAL_COLORS = {
  study: { bg: '#eff6ff', color: '#2563eb' },
  work:  { bg: '#faf5ff', color: '#7c3aed' },
  pr:    { bg: '#ecfeff', color: '#0891b2' },
};

const getScoreColor = (s) => s >= 70 ? '#16a34a' : s >= 45 ? '#d97706' : '#dc2626';

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function MyAnalyses() {
  const { user } = useAuth();
  const { updateFlowData } = useVisaFlow();
  const navigate = useNavigate();

  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    fetchAnalyses();
  }, [user]);

  const fetchAnalyses = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('saved_analyses')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    setAnalyses(data || []);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    await supabase.from('saved_analyses').delete().eq('id', id);
    setAnalyses(prev => prev.filter(a => a.id !== id));
    setDeleting(null);
  };

  const handleRerun = (analysis) => {
    if (analysis.profile_snapshot) {
      updateFlowData(analysis.profile_snapshot);
    }
    navigate('/start/results');
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--text-secondary)' }}>
        Loading your analyses…
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '760px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '999px', padding: '0.3rem 0.8rem', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            <BookmarkCheck size={13} /> My Analyses
          </div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Saved Results
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.9rem' }}>
            {analyses.length} saved {analyses.length === 1 ? 'analysis' : 'analyses'}
          </p>
        </div>
        <button
          onClick={() => navigate('/start')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer' }}
        >
          <TrendingUp size={16} /> New Analysis
        </button>
      </div>

      {/* Empty state */}
      {analyses.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)' }}>
          <Inbox size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>No saved analyses yet</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            Complete a visa analysis and click "Save Results" to store it here.
          </p>
          <button
            onClick={() => navigate('/start')}
            style={{ background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '10px', padding: '0.7rem 1.5rem', fontWeight: '600', cursor: 'pointer' }}
          >
            Start Your First Analysis
          </button>
        </div>
      )}

      {/* Analysis cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {analyses.map((a) => {
          const gc = GOAL_COLORS[a.goal] || GOAL_COLORS.study;
          const isOpen = expanded === a.id;
          const rankings = a.rankings || [];

          return (
            <div key={a.id} style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              {/* Card header */}
              <div style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: gc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <ShieldCheck size={20} color={gc.color} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--text-primary)' }}>
                        {GOAL_LABELS[a.goal] || a.goal}
                      </span>
                      <span style={{ background: gc.bg, color: gc.color, fontSize: '0.72rem', fontWeight: '700', padding: '0.2rem 0.5rem', borderRadius: '999px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {a.confidence} confidence
                      </span>
                    </div>
                    <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {fmtDate(a.created_at)}
                    </div>
                  </div>
                </div>

                {/* Top result */}
                {a.top_country && (
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Top match</div>
                    <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{a.top_country}</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '800', color: getScoreColor(a.top_score) }}>
                      {a.top_score}%
                    </div>
                  </div>
                )}
              </div>

              {/* Score bar */}
              {a.top_score && (
                <div style={{ height: '4px', background: 'var(--border-color)', margin: '0 1.5rem' }}>
                  <div style={{ height: '100%', width: `${a.top_score}%`, background: getScoreColor(a.top_score), borderRadius: '2px', transition: 'width 0.6s ease' }} />
                </div>
              )}

              {/* Expanded rankings */}
              {isOpen && rankings.length > 0 && (
                <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border-color)', marginTop: '0.75rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    All countries ranked
                  </div>
                  {rankings.map((r, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <span style={{ width: '18px', fontSize: '0.8rem', color: 'var(--text-muted)', flexShrink: 0 }}>{i + 1}</span>
                      <span style={{ flex: 1, fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-primary)' }}>{r.country}</span>
                      <div style={{ width: '80px', height: '6px', background: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${r.score}%`, background: getScoreColor(r.score) }} />
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: '700', color: getScoreColor(r.score), width: '36px', textAlign: 'right' }}>
                        {r.score}%
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div style={{ padding: '0.875rem 1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => setExpanded(isOpen ? null : a.id)}
                  style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', borderRadius: '8px', padding: '0.45rem 0.875rem', fontSize: '0.825rem', fontWeight: '600', cursor: 'pointer' }}
                >
                  {isOpen ? 'Hide Details' : 'View Rankings'}
                </button>
                <button
                  onClick={() => handleRerun(a)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: 'var(--primary-light)', border: 'none', color: 'var(--primary)', borderRadius: '8px', padding: '0.45rem 0.875rem', fontSize: '0.825rem', fontWeight: '600', cursor: 'pointer' }}
                >
                  <RotateCcw size={13} /> Re-run
                </button>
                <button
                  onClick={() => handleDelete(a.id)}
                  disabled={deleting === a.id}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: 'transparent', border: 'none', color: deleting === a.id ? 'var(--text-muted)' : 'var(--danger)', borderRadius: '8px', padding: '0.45rem 0.875rem', fontSize: '0.825rem', fontWeight: '600', cursor: 'pointer', marginLeft: 'auto' }}
                >
                  <Trash2 size={13} /> {deleting === a.id ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
