import { BADGE_DEFS } from '../constants';
import { t } from '../i18n/translations';

export default function Badges({ profile, onBack, lang = 'en' }) {
  const tx = k => t(lang, k);
  return (
    <div className="max-w-lg mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>
        ← {tx('backToMapBtn').replace('← ', '')}
      </button>
      <div className="card rounded-3xl shadow-lg border p-6 sm:p-7">
        <h2 className="font-display font-extrabold text-2xl mb-1" style={{ color: 'var(--text-main)' }}>
          {tx('myBadgesTitle')}
        </h2>
        <p className="text-xs font-semibold mb-5" style={{ color: 'var(--text-soft)' }}>
          {profile.badges.length} of {BADGE_DEFS.length} {tx('unlocked')}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BADGE_DEFS.map(b => {
            const unlocked = profile.badges.includes(b.id);
            return (
              <div key={b.id} className={`text-center p-3 rounded-2xl ${unlocked ? '' : 'badge-locked'}`}
                style={{ background: 'var(--pill-bg)' }}>
                <div className="text-3xl mb-1">{b.icon}</div>
                <div className="font-display font-bold text-xs mb-1" style={{ color: 'var(--text-main)' }}>{b.name}</div>
                <div className="text-[9px] font-semibold leading-tight" style={{ color: 'var(--text-soft)' }}>{b.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
