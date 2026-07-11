import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'ScholarAdmin2025!';

export default function Admin({ onBack }) {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw]         = useState('');
  const [pwErr, setPwErr]   = useState('');
  const [stats, setStats]   = useState(null);
  const [flags, setFlags]   = useState([]);
  const [loading, setLoading] = useState(false);

  function handleLogin() {
    if (pw === ADMIN_PASSWORD) { setAuthed(true); loadStats(); }
    else { setPwErr('Incorrect password.'); }
  }

  async function loadStats() {
    setLoading(true);
    try {
      const [{ count: userCount }, { data: lbData }, { data: flagData }] = await Promise.all([
        supabase.from('scholarquest_profiles').select('*', { count: 'exact', head: true }),
        supabase.from('scholarquest_leaderboard').select('xp, level').order('xp', { ascending: false }).limit(5),
        supabase.from('scholarquest_flags').select('*').order('created_at', { ascending: false }).limit(20),
      ]);
      setStats({ userCount, topPlayers: lbData || [] });
      setFlags(flagData || []);
    } catch (e) { console.error(e); }
    setLoading(false);
  }

  async function resolveFlag(id) {
    await supabase.from('scholarquest_flags').update({ resolved: true }).eq('id', id);
    setFlags(f => f.filter(x => x.id !== id));
  }

  if (!authed) return (
    <div className="max-w-md mx-auto mt-14">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>← Back</button>
      <div className="card rounded-3xl shadow-lg border p-8">
        <div className="text-4xl text-center mb-4">🔐</div>
        <h2 className="font-display font-extrabold text-2xl text-center mb-6">Admin Dashboard</h2>
        <input type="password" value={pw} onChange={e => setPw(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
          placeholder="Enter admin password"
          className="w-full px-4 py-3 rounded-2xl border-2 outline-none font-bold mb-3"
          style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)', color: 'var(--text-main)' }} />
        {pwErr && <p className="text-sm text-[var(--coral-deep)] mb-3">{pwErr}</p>}
        <button onClick={handleLogin}
          className="w-full py-3 rounded-2xl bg-[var(--violet)] text-white font-display font-bold">
          Enter
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>← Exit admin</button>

      {loading && <div className="text-center py-12 font-bold" style={{ color: 'var(--text-soft)' }}>Loading…</div>}

      {!loading && stats && (
        <div className="space-y-4">
          {/* KPIs */}
          <div className="grid grid-cols-2 gap-3">
            <div className="card rounded-2xl border p-5 text-center">
              <div className="font-display font-extrabold text-3xl">{stats.userCount ?? '—'}</div>
              <div className="text-xs font-bold mt-1" style={{ color: 'var(--text-soft)' }}>Total users</div>
            </div>
            <div className="card rounded-2xl border p-5 text-center">
              <div className="font-display font-extrabold text-3xl">{flags.length}</div>
              <div className="text-xs font-bold mt-1" style={{ color: 'var(--text-soft)' }}>Flagged questions</div>
            </div>
          </div>

          {/* Top players */}
          <div className="card rounded-3xl shadow-lg border p-5">
            <h3 className="font-display font-bold text-lg mb-3">🏆 Top players</h3>
            {stats.topPlayers.map((p, i) => (
              <div key={i} className="flex justify-between py-2 border-b last:border-0" style={{ borderColor: 'var(--card-border)' }}>
                <span className="font-bold text-sm">#{i+1} {p.level}</span>
                <span className="font-mono font-bold text-sm text-[var(--gold-deep)]">{p.xp} XP</span>
              </div>
            ))}
          </div>

          {/* Flagged questions */}
          {flags.length > 0 && (
            <div className="card rounded-3xl shadow-lg border p-5">
              <h3 className="font-display font-bold text-lg mb-3">🚩 Flagged questions</h3>
              <div className="space-y-3">
                {flags.map(f => (
                  <div key={f.id} className="p-3 rounded-2xl border" style={{ borderColor: 'var(--card-border)', background: 'var(--pill-bg)' }}>
                    <p className="text-sm font-semibold mb-1">{f.question_text?.slice(0, 120)}…</p>
                    <p className="text-xs mb-2" style={{ color: 'var(--text-soft)' }}>{f.reason}</p>
                    <button onClick={() => resolveFlag(f.id)}
                      className="text-xs font-bold text-[var(--mint-deep)]">Mark resolved ✓</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
