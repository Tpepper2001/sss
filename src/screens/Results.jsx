import { t } from '../i18n/translations';

export default function Results({ result, profile, onPlayAgain, onGoHome, onGoLeaderboard, onReview, lang = 'en' }) {
  const { correct, total, xpEarned, sessionBestStreak, earnedBadges } = result;
  const pct = Math.round((correct / total) * 100);
  const tx  = k => t(lang, k);

  let msg = tx('niceEffort');
  if (pct >= 90) msg = tx('outstanding');
  else if (pct >= 70) msg = tx('great');
  else if (pct >= 50) msg = tx('solid');

  return (
    <div className="max-w-md mx-auto mt-4 rounded-3xl shadow-lg border p-7 text-center"
      style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
      <div className="text-6xl mb-2">{pct >= 70 ? '🎉' : '💪'}</div>
      <h2 className="font-display font-extrabold text-2xl mb-1" style={{ color: 'var(--text-main)' }}>{tx('questComplete')}</h2>
      <p className="text-sm font-semibold mb-5" style={{ color: 'var(--text-soft)' }}>{msg}</p>

      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="rounded-2xl py-3" style={{ background: 'var(--pill-bg)' }}>
          <div className="font-display font-extrabold text-xl" style={{ color: 'var(--text-main)' }}>{correct}/{total}</div>
          <div className="text-[10px] font-bold" style={{ color: 'var(--text-soft)' }}>{tx('correctStat')}</div>
        </div>
        <div className="rounded-2xl py-3" style={{ background: '#FFF8EA' }}>
          <div className="font-display font-extrabold text-xl text-[var(--gold-deep)]">+{xpEarned}</div>
          <div className="text-[10px] font-bold" style={{ color: 'var(--text-soft)' }}>{tx('xpEarned')}</div>
        </div>
        <div className="rounded-2xl py-3" style={{ background: '#F0FBF6' }}>
          <div className="font-display font-extrabold text-xl text-[var(--mint-deep)]">
            {sessionBestStreak > 0 ? sessionBestStreak : profile.bestStreak}
          </div>
          <div className="text-[10px] font-bold" style={{ color: 'var(--text-soft)' }}>{tx('bestStreak')}</div>
        </div>
      </div>

      {earnedBadges?.length > 0 && (
        <div className="mb-6">
          <div className="font-display font-bold text-sm mb-2" style={{ color: 'var(--text-main)' }}>
            {earnedBadges.length > 1 ? tx('newBadges') : tx('newBadge')}
          </div>
          <div className="flex justify-center gap-3 flex-wrap">
            {earnedBadges.map(b => (
              <div key={b.id} className="border-2 border-[var(--gold)] rounded-2xl px-3 py-2 pop-in" style={{ background: '#FFF8EA' }}>
                <div className="text-2xl">{b.icon}</div>
                <div className="text-[10px] font-bold" style={{ color: 'var(--text-main)' }}>{b.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <button onClick={onReview}
          className="w-full py-3 rounded-2xl text-white font-display font-bold flex items-center justify-center gap-2"
          style={{ background: 'var(--navy)' }}>
          {tx('reviewAnswers')}
        </button>
        <button onClick={onPlayAgain}
          className="w-full py-3 rounded-2xl bg-[var(--violet)] hover:bg-[var(--violet-deep)] text-white font-display font-bold shadow-lg shadow-violet-200">
          {tx('playAgain')}
        </button>
        <button onClick={onGoHome}
          className="w-full py-3 rounded-2xl border-2 font-display font-bold"
          style={{ background: 'var(--card-bg)', borderColor: 'var(--input-border)', color: 'var(--text-main)' }}>
          {tx('backToMap')}
        </button>
        <button onClick={onGoLeaderboard}
          className="w-full py-3 rounded-2xl border-2 font-display font-bold"
          style={{ background: 'var(--card-bg)', borderColor: 'var(--input-border)', color: 'var(--text-main)' }}>
          {tx('viewLeaderboard')}
        </button>
      </div>
    </div>
  );
}
