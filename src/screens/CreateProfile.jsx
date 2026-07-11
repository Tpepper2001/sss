import { useState } from 'react';
import { AVATARS } from '../constants';
import { t } from '../i18n/translations';

export default function CreateProfile({ email, onCreate, onSignOut, lang = 'en' }) {
  const [name, setName]       = useState('');
  const [avatar, setAvatar]   = useState(AVATARS[0]);
  const [nameError, setNameError] = useState(false);
  const [busy, setBusy]       = useState(false);
  const tx = k => t(lang, k);

  async function handleStart() {
    const trimmed = name.trim();
    if (!trimmed) { setNameError(true); setTimeout(() => setNameError(false), 500); return; }
    setBusy(true);
    await onCreate({ name: trimmed.slice(0, 18), avatar });
    setBusy(false);
  }

  return (
    <div className="max-w-md mx-auto mt-6 sm:mt-14 rounded-3xl shadow-xl p-7 sm:p-9 border"
      style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
      <div className="text-5xl mb-3 text-center">🦉✨</div>
      <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-center mb-2" style={{ color: 'var(--text-main)' }}>
        {tx('oneLastStep')}
      </h1>
      <p className="text-center font-semibold text-sm mb-1" style={{ color: 'var(--text-soft)' }}>
        {tx('signedInAs')} {email}.
      </p>
      <p className="text-center font-semibold text-sm mb-6" style={{ color: 'var(--text-soft)' }}>
        {tx('pickName')}
      </p>

      <label className="block font-bold text-sm mb-2" htmlFor="name-input">{tx('explorerName')}</label>
      <input id="name-input" maxLength={18} placeholder={tx('namePlaceholder')}
        value={name} onChange={e => setName(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleStart()}
        className={`w-full px-4 py-3 rounded-2xl border-2 outline-none font-bold mb-5 transition
          ${nameError ? 'border-[var(--coral)] shake' : ''}`}
        style={{
          borderColor: nameError ? 'var(--coral)' : 'var(--input-border)',
          background: 'var(--pill-bg)', color: 'var(--text-main)'
        }} />

      <label className="block font-bold text-sm mb-2">{tx('chooseAvatar')}</label>
      <div className="grid grid-cols-6 gap-2 mb-6">
        {AVATARS.map(a => (
          <button key={a} type="button" onClick={() => setAvatar(a)}
            className={`text-2xl p-2 rounded-xl border-2 transition ${a === avatar ? 'border-[var(--violet)] bg-violet-50' : 'border-transparent'}`}
            style={a !== avatar ? { background: 'var(--pill-bg)' } : {}}>
            {a}
          </button>
        ))}
      </div>

      <p className="text-[11px] mb-4 leading-relaxed" style={{ color: 'var(--text-soft)' }}>
        {tx('leaderboardNotice')}
      </p>

      <button onClick={handleStart} disabled={busy}
        className="w-full py-3.5 rounded-2xl bg-[var(--violet)] hover:bg-[var(--violet-deep)] disabled:opacity-60 text-white font-display font-bold text-lg shadow-lg shadow-violet-200 transition">
        {busy ? tx('settingUp') : tx('beginQuest')}
      </button>
      <button onClick={onSignOut} className="w-full mt-3 text-xs font-bold" style={{ color: 'var(--text-soft)' }}>
        {tx('signOut')}
      </button>
    </div>
  );
}
