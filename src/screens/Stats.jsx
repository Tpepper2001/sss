import { t } from '../i18n/translations';
import { SUBJECTS } from '../constants';

export default function Stats({ profile, questHistory, onBack, lang }) {
  const tx = k => t(lang, k);

  const subjectStats = SUBJECTS.filter(s => s.key !== 'mixed').map(s => {
    const correct  = profile.subjectCorrect?.[s.key] || 0;
    const answered = profile.subjectAnswered?.[s.key] || 0;
    const pct      = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { ...s, correct, answered, pct };
  });

  const weakTopics = subjectStats.filter(s => s.answered >= 5 && s.pct < 60).sort((a,b) => a.pct - b.pct);
  const bestSubject = subjectStats.filter(s => s.answered > 0).sort((a,b) => b.pct - a.pct)[0];

  const overallPct = profile.totalAnswered > 0
    ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100) : 0;

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>← Back</button>

      {/* Overall summary */}
      <div className="card rounded-3xl shadow-lg border p-6 mb-4">
        <h2 className="font-display font-extrabold text-2xl mb-4">📊 My Stats</h2>
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { v: profile.xp?.toLocaleString(), l: 'Total XP' },
            { v: `${overallPct}%`, l: 'Overall accuracy' },
            { v: profile.bestStreak, l: 'Best streak' },
          ].map(({ v, l }) => (
            <div key={l} className="text-center rounded-2xl py-3" style={{ background: 'var(--pill-bg)' }}>
              <div className="font-display font-extrabold text-xl">{v}</div>
              <div className="text-[10px] font-bold" style={{ color: 'var(--text-soft)' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Per-subject accuracy bars */}
        <h3 className="font-display font-bold text-sm mb-3" style={{ color: 'var(--text-soft)' }}>ACCURACY BY SUBJECT</h3>
        <div className="space-y-3">
          {subjectStats.map(s => (
            <div key={s.key}>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>{s.icon} {s.label}</span>
                <span style={{ color: s.pct >= 70 ? 'var(--mint-deep)' : s.pct >= 50 ? 'var(--gold-deep)' : 'var(--coral-deep)' }}>
                  {s.answered > 0 ? `${s.pct}% (${s.correct}/${s.answered})` : 'Not started'}
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--pill-bg)' }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${s.pct}%`,
                    background: s.pct >= 70 ? 'var(--mint)' : s.pct >= 50 ? 'var(--gold)' : 'var(--coral)'
                  }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weak topics */}
      {weakTopics.length > 0 && (
        <div className="card rounded-3xl shadow-lg border p-6 mb-4">
          <h3 className="font-display font-bold text-lg mb-3">⚠️ Needs practice</h3>
          <div className="space-y-2">
            {weakTopics.map(s => (
              <div key={s.key} className="flex items-center gap-3 p-3 rounded-2xl"
                style={{ background: 'var(--pill-bg)' }}>
                <span className="text-2xl">{s.icon}</span>
                <div className="flex-1">
                  <div className="font-display font-bold text-sm">{s.label}</div>
                  <div className="text-xs" style={{ color: 'var(--text-soft)' }}>{s.pct}% accuracy</div>
                </div>
                <div className="text-xs font-bold text-[var(--coral-deep)]">Practice more!</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Best subject */}
      {bestSubject && (
        <div className="card rounded-3xl shadow-lg border p-6 mb-4">
          <h3 className="font-display font-bold text-lg mb-3">⭐ Your strongest subject</h3>
          <div className="flex items-center gap-4 p-4 rounded-2xl"
            style={{ background: 'var(--pill-bg)' }}>
            <span className="text-4xl">{bestSubject.icon}</span>
            <div>
              <div className="font-display font-extrabold text-xl">{bestSubject.label}</div>
              <div className="text-sm font-bold text-[var(--mint-deep)]">{bestSubject.pct}% accuracy</div>
              <div className="text-xs" style={{ color: 'var(--text-soft)' }}>{bestSubject.correct}/{bestSubject.answered} correct</div>
            </div>
          </div>
        </div>
      )}

      {/* Quest counts */}
      <div className="card rounded-3xl shadow-lg border p-6">
        <h3 className="font-display font-bold text-lg mb-3">🏁 Quests completed</h3>
        <div className="grid grid-cols-2 gap-2">
          {SUBJECTS.filter(s => s.key !== 'mixed').map(s => {
            const q = profile.subjectQuests?.[s.key] || 0;
            return (
              <div key={s.key} className="flex items-center gap-2 p-3 rounded-2xl"
                style={{ background: 'var(--pill-bg)' }}>
                <span>{s.icon}</span>
                <div>
                  <div className="font-bold text-sm">{s.label}</div>
                  <div className="text-xs font-bold text-[var(--violet)]">{q} quest{q !== 1 ? 's' : ''}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
