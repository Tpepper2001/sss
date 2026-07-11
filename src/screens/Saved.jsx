import { useMemo, useState } from 'react';
import MathText from '../components/MathText';
import QuestionImage from '../components/QuestionImage';
import { SUBJECTS } from '../constants';

export default function Saved({ questions, bookmarks, onToggleBookmark, onLaunch, onBack }) {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const saved = useMemo(() => {
    const bookmarkedQs = questions.filter(q => bookmarks.has(q.id));
    if (filter === 'all') return bookmarkedQs;
    return bookmarkedQs.filter(q => q.subject === filter);
  }, [questions, bookmarks, filter]);

  const subjectsInSaved = useMemo(() => {
    const all = questions.filter(q => bookmarks.has(q.id));
    return SUBJECTS.filter(s => s.key !== 'mixed' && all.some(q => q.subject === s.key));
  }, [questions, bookmarks]);

  function launchQuiz() {
    if (saved.length === 0) return;
    onLaunch({
      questions: saved,
      config: { subject: 'mixed', count: saved.length, timerSec: 0, timerAction: 'mark_wrong', answerMode: 'immediate' },
    });
  }

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>
        ← Back to map
      </button>

      <div className="card rounded-3xl shadow-lg border p-6 mb-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="font-display font-extrabold text-2xl" style={{ color: 'var(--text-main)' }}>
              🔖 Saved Questions
            </h2>
            <p className="text-sm font-semibold mt-1" style={{ color: 'var(--text-soft)' }}>
              {bookmarks.size} question{bookmarks.size !== 1 ? 's' : ''} saved
            </p>
          </div>
          {saved.length > 0 && (
            <button
              onClick={launchQuiz}
              className="px-5 py-3 rounded-2xl text-white font-display font-bold text-sm shadow-lg transition"
              style={{ background: 'var(--violet)' }}>
              Practice all {saved.length} →
            </button>
          )}
        </div>

        {/* Subject filter */}
        {subjectsInSaved.length > 1 && (
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-xl border-2 font-bold text-xs transition
                ${filter === 'all' ? 'border-[var(--violet)] text-[var(--violet)] bg-violet-50' : 'border-[var(--input-border)]'}`}
              style={filter !== 'all' ? { color: 'var(--text-soft)' } : {}}>
              All
            </button>
            {subjectsInSaved.map(s => (
              <button key={s.key}
                onClick={() => setFilter(s.key)}
                className={`px-3 py-1.5 rounded-xl border-2 font-bold text-xs transition
                  ${filter === s.key ? 'border-[var(--violet)] text-[var(--violet)] bg-violet-50' : 'border-[var(--input-border)]'}`}
                style={filter !== s.key ? { color: 'var(--text-soft)' } : {}}>
                {s.icon} {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {saved.length === 0 && (
        <div className="card rounded-3xl shadow-lg border p-10 text-center">
          <div className="text-5xl mb-3">🔖</div>
          <p className="font-display font-bold text-lg mb-1" style={{ color: 'var(--text-main)' }}>
            {filter === 'all' ? 'No saved questions yet' : 'No saved questions in this subject'}
          </p>
          <p className="text-sm font-semibold" style={{ color: 'var(--text-soft)' }}>
            Tap the 📌 icon on any question during a quiz to save it here.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {saved.map((q, i) => {
          const correct = q.o.find(o => o[2]);
          const isOpen  = expanded === q.id;
          const subj    = SUBJECTS.find(s => s.key === q.subject);

          return (
            <div key={q.id} className="card rounded-2xl border overflow-hidden"
              style={{ borderColor: 'var(--card-border)' }}>
              {/* Header row — always visible, click to expand */}
              <button
                onClick={() => setExpanded(isOpen ? null : q.id)}
                className="w-full text-left p-4 flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    {subj && (
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
                        {subj.icon} {subj.label}
                      </span>
                    )}
                    {q.label && (
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
                        {q.label}
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-sm leading-snug line-clamp-2"
                    style={{ color: 'var(--text-main)' }}>
                    <MathText text={q.q} />
                  </p>
                  {!isOpen && correct && (
                    <p className="text-[11px] font-bold mt-1.5 text-[var(--mint-deep)]">
                      ✓ <MathText text={correct[1]} />
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={e => { e.stopPropagation(); onToggleBookmark(q.id); }}
                    className="text-lg" title="Remove bookmark">
                    🔖
                  </button>
                  <span className="text-xs font-bold" style={{ color: 'var(--text-soft)' }}>
                    {isOpen ? '▲' : '▼'}
                  </span>
                </div>
              </button>

              {/* Expanded detail */}
              {isOpen && (
                <div className="px-4 pb-4 border-t" style={{ borderColor: 'var(--card-border)' }}>
                  <div className="mt-3 font-display font-bold text-sm leading-snug mb-3"
                    style={{ color: 'var(--text-main)' }}>
                    <MathText text={q.q} />
                  </div>

                  {q.svg && <QuestionImage svg={q.svg} />}

                  <div className="grid sm:grid-cols-2 gap-2 mb-3">
                    {q.o.map(([tag, text, isCorrect]) => (
                      <div key={tag}
                        className="flex items-start gap-2 p-3 rounded-xl border-2"
                        style={{
                          borderColor: isCorrect ? 'var(--mint-deep)' : 'var(--input-border)',
                          background: isCorrect ? '#EAFBF5' : 'var(--pill-bg)',
                        }}>
                        <span
                          className="font-mono font-extrabold text-xs w-5 h-5 flex items-center justify-center rounded-md flex-shrink-0 mt-0.5"
                          style={{
                            background: isCorrect ? 'var(--mint)' : 'var(--pill-bg)',
                            color: isCorrect ? 'white' : 'var(--text-soft)',
                          }}>
                          {tag.toUpperCase()}
                        </span>
                        <span className="text-xs font-semibold leading-snug"
                          style={{ color: 'var(--text-main)' }}>
                          <MathText text={text} />
                        </span>
                        {isCorrect && (
                          <span className="ml-auto text-[10px] font-bold text-[var(--mint-deep)] flex-shrink-0">✓</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {q.explanation && (
                    <div className="rounded-xl p-3 text-xs font-semibold border"
                      style={{ background: '#FFFBEA', borderColor: '#FFE9A0', color: 'var(--navy)' }}>
                      💡 {q.explanation}
                    </div>
                  )}

                  <button
                    onClick={() => onLaunch({
                      questions: [q],
                      config: { subject: q.subject, count: 1, timerSec: 0, timerAction: 'mark_wrong', answerMode: 'immediate' },
                    })}
                    className="mt-3 w-full py-2.5 rounded-2xl text-white font-display font-bold text-sm transition"
                    style={{ background: 'var(--violet)' }}>
                    Practice this question →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
