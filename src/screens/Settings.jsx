import { useState } from 'react';
import { AVATARS, LANGUAGES } from '../constants';
import { t } from '../i18n/translations';

export default function Settings({ profile, settings, onUpdate, onUpdateProfile, onSignOut, onDeleteAccount, onBack, onClearSeen, lang }) {
  const [tab, setTab]           = useState('display');
  const [editName, setEditName] = useState(profile?.name || '');
  const [editAvatar, setEditAvatar] = useState(profile?.avatar || '🦉');
  const [showReset, setShowReset]   = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [saved, setSaved]           = useState(false);

  const tx = (k) => t(lang, k);

  function saveProfile() {
    if (!editName.trim()) return;
    onUpdateProfile({ name: editName.trim().slice(0, 18), avatar: editAvatar });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const TABS = [
    { id: 'display', label: '🎨 Display' },
    { id: 'profile', label: '👤 Profile' },
    { id: 'account', label: '🔒 Account' },
  ];

  return (
    <div className="max-w-lg mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>
        ← Back
      </button>
      <div className="card rounded-3xl shadow-lg border p-6 sm:p-7">
        <h2 className="font-display font-extrabold text-2xl mb-5">{tx('settings')}</h2>

        {/* Tab bar */}
        <div className="flex bg-[var(--pill-bg)] rounded-2xl p-1 mb-6 gap-1">
          {TABS.map(tb => (
            <button key={tb.id} onClick={() => setTab(tb.id)}
              className={`flex-1 py-2 rounded-xl font-display font-bold text-xs transition
                ${tab === tb.id ? 'bg-white shadow text-[var(--violet)]' : ''}`}
              style={tab !== tb.id ? { color: 'var(--text-soft)' } : {}}>
              {tb.label}
            </button>
          ))}
        </div>

        {/* ── Display tab ── */}
        {tab === 'display' && (
          <div className="space-y-5">
            {/* Dark mode */}
            <Row label={tx('darkMode')}>
              <Toggle value={settings.darkMode} onChange={v => onUpdate({ darkMode: v })} />
            </Row>

            {/* Font size */}
            <Row label={tx('fontSize')}>
              <div className="flex gap-2">
                {['sm','md','lg'].map(s => (
                  <button key={s} onClick={() => onUpdate({ fontSize: s })}
                    className={`px-3 py-1.5 rounded-xl border-2 font-bold text-xs transition
                      ${settings.fontSize === s ? 'border-[var(--violet)] bg-violet-50 text-[var(--violet)]' : 'border-[var(--input-border)]'}`}>
                    {s === 'sm' ? 'A' : s === 'md' ? 'A' : 'A'}
                    <sup>{s === 'sm' ? '-' : s === 'lg' ? '+' : ''}</sup>
                  </button>
                ))}
              </div>
            </Row>

            {/* Sound */}
            <Row label={tx('sound')}>
              <Toggle value={settings.sound} onChange={v => onUpdate({ sound: v })} />
            </Row>

            {/* Haptic */}
            <Row label={tx('haptic')}>
              <Toggle value={settings.haptic} onChange={v => onUpdate({ haptic: v })} />
            </Row>

            {/* Notifications */}
            <Row label={tx('notifications')}>
              <Toggle value={settings.notifications} onChange={async v => {
                if (v && 'Notification' in window) {
                  const perm = await Notification.requestPermission();
                  if (perm !== 'granted') return;
                }
                onUpdate({ notifications: v });
              }} />
            </Row>

            {/* Repeat questions */}
            <div className="pt-3 border-t" style={{ borderColor: 'var(--input-border)' }}>
              <Row label="Repeat answered questions">
                <Toggle value={settings.repeatQuestions !== false} onChange={v => onUpdate({ repeatQuestions: v })} />
              </Row>
              <p className="text-[11px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                {settings.repeatQuestions !== false
                  ? 'On — previously answered questions can appear again.'
                  : 'Off — new quizzes only show questions you have not seen yet.'}
              </p>
              {settings.repeatQuestions === false && onClearSeen && (
                <button onClick={onClearSeen}
                  className="mt-2 text-xs font-bold text-[var(--violet)] hover:underline">
                  Reset answered history
                </button>
              )}
            </div>

            {/* Language */}
            <div>
              <div className="font-display font-bold text-sm mb-2" style={{ color: 'var(--text-soft)' }}>{tx('language')}</div>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map(l => (
                  <button key={l.code} onClick={() => onUpdate({ lang: l.code })}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl border-2 font-display font-bold text-sm transition
                      ${settings.lang === l.code ? 'border-[var(--violet)] bg-violet-50 text-[var(--violet)]' : 'border-[var(--input-border)]'}`}>
                    <span>{l.flag}</span><span>{l.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Profile tab ── */}
        {tab === 'profile' && (
          <div className="space-y-5">
            <div>
              <label className="block font-bold text-sm mb-2">{tx('explorerName')}</label>
              <input maxLength={18} value={editName} onChange={e => setEditName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 outline-none font-bold transition"
                style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)', color: 'var(--text-main)' }} />
            </div>
            <div>
              <label className="block font-bold text-sm mb-2">{tx('chooseAvatar')}</label>
              <div className="grid grid-cols-6 gap-2">
                {AVATARS.map(a => (
                  <button key={a} onClick={() => setEditAvatar(a)}
                    className={`text-2xl p-2 rounded-xl border-2 transition ${a === editAvatar ? 'border-[var(--violet)] bg-violet-50' : 'border-transparent'}`}
                    style={a !== editAvatar ? { background: 'var(--pill-bg)' } : {}}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={saveProfile}
              className="w-full py-3 rounded-2xl bg-[var(--violet)] text-white font-display font-bold">
              {saved ? '✓ Saved!' : tx('saveChanges')}
            </button>
          </div>
        )}

        {/* ── Account tab ── */}
        {tab === 'account' && (
          <div className="space-y-3">
            <button onClick={onSignOut}
              className="w-full py-3 rounded-2xl border-2 font-display font-bold transition"
              style={{ borderColor: 'var(--input-border)' }}>
              {tx('signOut')}
            </button>

            {!showReset ? (
              <button onClick={() => setShowReset(true)}
                className="w-full py-3 rounded-2xl border-2 border-[var(--gold-deep)] text-[var(--gold-deep)] font-display font-bold">
                {tx('resetProgress')}
              </button>
            ) : (
              <div className="p-4 rounded-2xl border-2 border-[var(--gold-deep)]">
                <p className="text-sm font-semibold mb-3">{tx('resetConfirm')}</p>
                <div className="flex gap-2">
                  <button onClick={() => setShowReset(false)}
                    className="flex-1 py-2.5 rounded-xl border-2 font-bold text-sm" style={{ borderColor: 'var(--input-border)' }}>
                    {tx('cancel')}
                  </button>
                  <button onClick={() => { onUpdateProfile({ xp:0, totalCorrect:0, totalAnswered:0, bestStreak:0, badges:[], subjectQuests:{}, subjectXP:{}, subjectCorrect:{}, subjectAnswered:{} }); setShowReset(false); }}
                    className="flex-1 py-2.5 rounded-xl bg-[var(--gold-deep)] text-white font-bold text-sm">
                    {tx('resetBtn')}
                  </button>
                </div>
              </div>
            )}

            {!showDelete ? (
              <button onClick={() => setShowDelete(true)}
                className="w-full py-3 rounded-2xl border-2 border-[var(--coral-deep)] text-[var(--coral-deep)] font-display font-bold">
                {tx('deleteAccount')}
              </button>
            ) : (
              <div className="p-4 rounded-2xl border-2 border-[var(--coral-deep)]">
                <p className="text-sm font-semibold mb-3">{tx('deleteConfirm')}</p>
                <div className="flex gap-2">
                  <button onClick={() => setShowDelete(false)}
                    className="flex-1 py-2.5 rounded-xl border-2 font-bold text-sm" style={{ borderColor: 'var(--input-border)' }}>
                    {tx('cancel')}
                  </button>
                  <button onClick={onDeleteAccount}
                    className="flex-1 py-2.5 rounded-xl bg-[var(--coral-deep)] text-white font-bold text-sm">
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="font-display font-bold text-sm">{label}</span>
      {children}
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)}
      className={`relative w-12 h-6 rounded-full transition-colors ${value ? 'bg-[var(--violet)]' : 'bg-gray-300'}`}>
      <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-7' : 'translate-x-1'}`} />
    </button>
  );
}
