import { useState } from 'react';
import MathText from '../components/MathText';
import QuestionImage from '../components/QuestionImage';
import { t } from '../i18n/translations';

function ExplanationBot({ questionId, question, options, subject }) {
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading]         = useState(false);
  const [shown, setShown]             = useState(false);
  const [error, setError]             = useState('');

  async function fetchExplanation() {
    if (shown) return;
    setShown(true);
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId, question, options, subject }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load explanation');
      setExplanation(data.explanation);
    } catch (e) {
      setError(e.message);
      setShown(false);
    } finally {
      setLoading(false);
    }
  }

  if (!shown) return (
    <button onClick={fetchExplanation}
      className="text-xs font-bold text-[var(--violet)] hover:underline mt-1">
      💡 Explain this answer
    </button>
  );

  return (
    <div className="mt-2 rounded-xl p-3 border text-xs font-semibold"
      style={{ background: '#FFFBEA', borderColor: '#FFE9A0', color: 'var(--navy)' }}>
      {loading && <span style={{ color: 'var(--text-soft)' }}>Generating explanation…</span>}
      {error   && <span style={{ color: 'var(--coral-deep)' }}>⚠ {error}</span>}
      {explanation && <>💡 {explanation}</>}
    </div>
  );
}

export default function Review({ sessionLog, onBack, lang = 'en' }) {
  const total   = sessionLog.length;
  const correct = sessionLog.filter(r => r.correct).length;
  const pct     = Math.round((correct / total) * 100);
  const tx      = k => t(lang, k);

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>
        {tx('backToResults')}
      </button>

      <div className="card rounded-3xl shadow-lg border p-5 mb-5 flex items-center gap-5">
        <div className="text-5xl">{pct >= 70 ? '🎉' : '💪'}</div>
        <div>
          <div className="font-display font-extrabold text-2xl" style={{ color: 'var(--text-main)' }}>
            {correct}/{total} {tx('correctStat')}
          </div>
          <div className="text-sm font-semibold" style={{ color: 'var(--text-soft)' }}>
            {pct}% {tx('score')} {tx('seeBelow')}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {sessionLog.map((entry, i) => {
          const skipped = entry.selected === null;
          return (
            <div key={i} className="rounded-3xl border-2 p-5"
              style={{
                background: 'var(--card-bg)',
                borderColor: entry.correct ? 'var(--mint-deep)' : 'var(--coral-deep)',
              }}>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: entry.correct ? '#EAFBF5' : '#FFF1F1',
                    color: entry.correct ? 'var(--mint-deep)' : 'var(--coral-deep)',
                  }}>
                  {skipped ? tx('skipped') : entry.correct ? tx('correctLabel') : tx('wrongLabel')}
                </span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
                  Q{i + 1}{entry.label ? ` · ${entry.label}` : ''}
                </span>
                {entry.subject && (
                  <span className="font-mono text-[10px] capitalize font-bold px-2 py-0.5 rounded-full"
                    style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
                    {entry.subject}
                  </span>
                )}
              </div>

              <p className="font-display font-bold text-sm leading-snug mb-2" style={{ color: 'var(--text-main)' }}>
                <MathText text={entry.q} />
              </p>

              {entry.svg && <QuestionImage svg={entry.svg} />}

              <div className="grid sm:grid-cols-2 gap-2 mb-3 mt-3">
                {(entry.options || []).map(([tag, text, isCorrect]) => {
                  const wasSelected = tag === entry.selected;
                  const borderColor = isCorrect ? 'var(--mint-deep)' : wasSelected ? 'var(--coral-deep)' : 'var(--input-border)';
                  const bgColor     = isCorrect ? '#EAFBF5' : wasSelected ? '#FFF1F1' : 'var(--pill-bg)';
                  const opacity     = isCorrect || wasSelected ? 1 : 0.45;
                  return (
                    <div key={tag} className="flex items-start gap-2 p-3 rounded-xl border-2"
                      style={{ borderColor, background: bgColor, opacity }}>
                      <span className="font-mono font-extrabold text-xs w-5 h-5 flex items-center justify-center rounded-md flex-shrink-0 mt-0.5"
                        style={{
                          background: isCorrect ? 'var(--mint)' : wasSelected ? 'var(--coral)' : 'var(--pill-bg)',
                          color: isCorrect || wasSelected ? 'white' : 'var(--text-soft)',
                        }}>
                        {tag.toUpperCase()}
                      </span>
                      <span className="text-xs font-semibold leading-snug flex-1" style={{ color: 'var(--text-main)' }}>
                        <MathText text={text} />
                      </span>
                      {isCorrect && <span className="ml-auto text-[10px] font-bold text-[var(--mint-deep)] flex-shrink-0">✓</span>}
                      {wasSelected && !isCorrect && <span className="ml-auto text-[10px] font-bold text-[var(--coral-deep)] flex-shrink-0">{tx('yourPick')}</span>}
                    </div>
                  );
                })}
              </div>

              {entry.explanation ? (
                <div className="rounded-xl p-3 text-xs font-semibold border"
                  style={{ background: '#FFFBEA', borderColor: '#FFE9A0', color: 'var(--navy)' }}>
                  💡 {entry.explanation}
                </div>
              ) : (
                <ExplanationBot
                  questionId={entry.questionId}
                  question={entry.q}
                  options={entry.options || []}
                  subject={entry.subject || ''}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <button onClick={onBack}
          className="w-full py-3 rounded-2xl bg-[var(--violet)] hover:bg-[var(--violet-deep)] text-white font-display font-bold">
          {tx('backToResults')}
        </button>
      </div>
    </div>
  );
}
