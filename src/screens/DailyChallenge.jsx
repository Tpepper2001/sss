import { useMemo } from 'react';

function seededShuffle(arr, seed) {
  const a = arr.slice();
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = Math.abs(s) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function todaySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

export default function DailyChallenge({ questions, profile, onLaunch, onBack }) {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const seed  = todaySeed();

  const dailyQs = useMemo(() => {
    if (!questions?.length) return [];
    return seededShuffle(questions, seed).slice(0, 10);
  }, [questions, seed]);

  const alreadyDone = profile?.lastDailyChallenge === String(seed);

  return (
    <div className="max-w-md mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>← Back to map</button>
      <div className="card rounded-3xl shadow-lg border p-7 text-center">
        <div className="text-5xl mb-3">📅</div>
        <h2 className="font-display font-extrabold text-2xl mb-1">Daily Challenge</h2>
        <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-soft)' }}>{today}</p>
        <p className="text-sm font-semibold mb-6" style={{ color: 'var(--text-soft)' }}>
          10 mixed questions — same for every player today.
        </p>

        {alreadyDone ? (
          <div className="p-4 rounded-2xl mb-4" style={{ background: 'var(--pill-bg)' }}>
            <p className="font-display font-bold text-[var(--mint-deep)]">✓ You've completed today's challenge!</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-soft)' }}>Come back tomorrow for a new one.</p>
          </div>
        ) : (
          <button
            onClick={() => onLaunch({
              questions: dailyQs,
              config: { subject: 'mixed', count: 10, timerSec: 30, timerAction: 'mark_wrong', answerMode: 'after' },
              isDaily: true,
              dailySeed: seed,
            })}
            className="w-full py-4 rounded-2xl bg-[var(--violet)] hover:bg-[var(--violet-deep)] text-white font-display font-bold text-xl shadow-lg shadow-violet-200 transition mb-3">
            Start today's challenge 🚀
          </button>
        )}
      </div>
    </div>
  );
}
