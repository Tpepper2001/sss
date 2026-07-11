import { useState } from 'react';
import { t } from '../i18n/translations';

export default function Auth({ signUp, signIn, lang = 'en' }) {
  const [mode, setMode]       = useState('signup');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]     = useState('');
  const [busy, setBusy]       = useState(false);
  const [confirmNotice, setConfirmNotice] = useState(false);
  const tx = k => t(lang, k);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setConfirmNotice(false);
    if (!email.trim() || password.length < 6) { setError(tx('authError')); return; }
    setBusy(true);
    try {
      if (mode === 'signup') {
        const data = await signUp(email.trim(), password);
        if (!data.session) setConfirmNotice(true);
      } else {
        await signIn(email.trim(), password);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally { setBusy(false); }
  }

  return (
    <div className="max-w-md mx-auto mt-6 sm:mt-14 rounded-3xl shadow-xl p-7 sm:p-9 border"
      style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
      <div className="text-5xl mb-3 text-center">🦉✨</div>
      <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-center mb-2" style={{ color: 'var(--text-main)' }}>
        {mode === 'signup' ? tx('createAccount') : tx('welcomeBack')}
      </h1>
      <p className="text-center font-semibold text-sm mb-6" style={{ color: 'var(--text-soft)' }}>
        {mode === 'signup' ? tx('signUpDesc') : tx('loginDesc')}
      </p>

      <div className="flex rounded-2xl p-1 mb-6" style={{ background: 'var(--pill-bg)' }}>
        {['signup', 'login'].map(m => (
          <button key={m} type="button"
            onClick={() => { setMode(m); setError(''); setConfirmNotice(false); }}
            className={`flex-1 py-2 rounded-xl font-display font-bold text-sm transition
              ${mode === m ? 'bg-white shadow text-[var(--violet)]' : ''}`}
            style={mode !== m ? { color: 'var(--text-soft)' } : {}}>
            {m === 'signup' ? tx('signUp') : tx('login')}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <label className="block font-bold text-sm mb-2" htmlFor="email-input">{tx('email')}</label>
        <input id="email-input" type="email" autoComplete="email"
          value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-2xl border-2 outline-none font-semibold mb-4 transition"
          style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)', color: 'var(--text-main)' }} />

        <label className="block font-bold text-sm mb-2" htmlFor="password-input">{tx('password')}</label>
        <input id="password-input" type="password"
          autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
          value={password} onChange={e => setPassword(e.target.value)} placeholder={tx('passwordHint')}
          className="w-full px-4 py-3 rounded-2xl border-2 outline-none font-semibold mb-2 transition"
          style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)', color: 'var(--text-main)' }} />

        {error && <p className="text-[var(--coral-deep)] text-sm font-semibold mb-3">{error}</p>}
        {confirmNotice && <p className="text-[var(--mint-deep)] text-sm font-semibold mb-3">{tx('confirmNotice')}</p>}

        <button type="submit" disabled={busy}
          className="w-full mt-3 py-3.5 rounded-2xl bg-[var(--violet)] hover:bg-[var(--violet-deep)] disabled:opacity-60 text-white font-display font-bold text-lg shadow-lg shadow-violet-200 transition">
          {busy ? tx('pleaseWait') : mode === 'signup' ? tx('createAccountBtn') : tx('loginBtn')}
        </button>
      </form>
    </div>
  );
}
