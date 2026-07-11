import { useEffect, useState } from 'react';
import { t } from '../i18n/translations';

const MEDALS = ['🥇','🥈','🥉'];

export default function Groups({ groups, loading, error, onFetch, onCreateGroup, onJoinGroup, onFetchLeaderboard, profile, onBack, lang }) {
  const [tab, setTab]         = useState('my');
  const [newName, setNewName] = useState('');
  const [code, setCode]       = useState('');
  const [busy, setBusy]       = useState(false);
  const [msg, setMsg]         = useState('');
  const [activeGroup, setActiveGroup] = useState(null);
  const [groupLb, setGroupLb] = useState([]);
  const [copied, setCopied]   = useState('');

  const tx = k => t(lang, k);

  useEffect(() => { onFetch(); }, []);

  async function handleCreate() {
    if (!newName.trim()) return;
    setBusy(true); setMsg('');
    const grp = await onCreateGroup(newName.trim());
    setBusy(false);
    if (grp) { setNewName(''); setTab('my'); setMsg('Group created!'); }
    else setMsg(error || 'Failed to create group.');
  }

  async function handleJoin() {
    if (!code.trim()) return;
    setBusy(true); setMsg('');
    const grp = await onJoinGroup(code);
    setBusy(false);
    if (grp) { setCode(''); setTab('my'); setMsg('Joined!'); }
    else setMsg(error || 'Not found.');
  }

  async function openGroup(grp) {
    setActiveGroup(grp);
    const lb = await onFetchLeaderboard(grp.id);
    setGroupLb(lb);
  }

  function copyInvite(grp) {
    const url = `${window.location.origin}?join=${grp.code}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(grp.id);
      setTimeout(() => setCopied(''), 2000);
    });
  }

  if (activeGroup) return (
    <div className="max-w-lg mx-auto mt-4">
      <button onClick={() => setActiveGroup(null)} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>← Back to groups</button>
      <div className="card rounded-3xl shadow-lg border p-6">
        <h2 className="font-display font-extrabold text-xl mb-1">{activeGroup.name}</h2>
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-xs bg-[var(--pill-bg)] px-2 py-1 rounded-lg font-bold">{activeGroup.code}</span>
          <button onClick={() => copyInvite(activeGroup)} className="text-xs font-bold text-[var(--violet)]">
            {copied === activeGroup.id ? tx('copied') : tx('copyLink')}
          </button>
        </div>
        <div className="space-y-2">
          {groupLb.map((e, i) => (
            <div key={i} className={`flex items-center gap-3 p-3 rounded-2xl ${e.display_name === profile?.name ? 'border-2 border-[var(--violet)]' : ''}`}
              style={{ background: 'var(--pill-bg)' }}>
              <div className="w-7 text-center font-mono font-extrabold text-sm">{MEDALS[i] || i+1}</div>
              <div className="text-xl">{e.avatar || '🦉'}</div>
              <div className="flex-1">
                <div className="font-display font-bold text-sm">{e.display_name}</div>
                <div className="text-[10px]" style={{ color: 'var(--text-soft)' }}>{e.level}</div>
              </div>
              <div className="font-mono font-extrabold text-sm text-[var(--gold-deep)]">{e.xp} XP</div>
            </div>
          ))}
          {groupLb.length === 0 && <p className="text-sm text-center py-6" style={{ color: 'var(--text-soft)' }}>No members yet.</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-lg mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>← Back to map</button>
      <div className="card rounded-3xl shadow-lg border p-6">
        <h2 className="font-display font-extrabold text-2xl mb-5">{tx('groups')}</h2>
        {msg && <p className="text-sm font-bold text-[var(--mint-deep)] mb-3">{msg}</p>}

        <div className="flex bg-[var(--pill-bg)] rounded-2xl p-1 mb-5 gap-1">
          {['my','create','join'].map(tb => (
            <button key={tb} onClick={() => setTab(tb)}
              className={`flex-1 py-2 rounded-xl font-display font-bold text-xs transition
                ${tab === tb ? 'bg-white shadow text-[var(--violet)]' : ''}`}
              style={tab !== tb ? { color: 'var(--text-soft)' } : {}}>
              {tb === 'my' ? tx('myGroups') : tb === 'create' ? tx('createGroup') : tx('joinGroup')}
            </button>
          ))}
        </div>

        {tab === 'my' && (
          loading ? <p className="text-sm text-center py-8" style={{ color: 'var(--text-soft)' }}>Loading…</p> :
          groups.length === 0 ? <p className="text-sm text-center py-8" style={{ color: 'var(--text-soft)' }}>{tx('noGroups')}</p> :
          <div className="space-y-2">
            {groups.map(grp => (
              <button key={grp.id} onClick={() => openGroup(grp)}
                className="w-full text-left p-4 rounded-2xl border-2 transition hover:border-[var(--violet)]"
                style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)' }}>
                <div className="font-display font-bold">{grp.name}</div>
                <div className="font-mono text-xs mt-1" style={{ color: 'var(--text-soft)' }}>Code: {grp.code}</div>
              </button>
            ))}
          </div>
        )}

        {tab === 'create' && (
          <div className="space-y-4">
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder={tx('groupName')}
              className="w-full px-4 py-3 rounded-2xl border-2 outline-none font-bold transition"
              style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)', color: 'var(--text-main)' }} />
            <button onClick={handleCreate} disabled={busy}
              className="w-full py-3 rounded-2xl bg-[var(--violet)] text-white font-display font-bold disabled:opacity-60">
              {busy ? tx('pleaseWait') : tx('createBtn')}
            </button>
          </div>
        )}

        {tab === 'join' && (
          <div className="space-y-4">
            <input value={code} onChange={e => setCode(e.target.value.toUpperCase())} placeholder={tx('enterCode')}
              className="w-full px-4 py-3 rounded-2xl border-2 outline-none font-bold font-mono tracking-widest transition"
              style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)', color: 'var(--text-main)' }} />
            <button onClick={handleJoin} disabled={busy}
              className="w-full py-3 rounded-2xl bg-[var(--mint)] text-white font-display font-bold disabled:opacity-60">
              {busy ? tx('pleaseWait') : tx('joinBtn')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
