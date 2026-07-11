import { useState, useMemo } from 'react';
import { SUBJECTS, TIMER_OPTIONS, TIMER_ACTIONS } from '../constants';
import { getTopicsForSubject, filterByTopic } from '../syllabus';

const EXAMS = [
  { key: 'jamb', label: 'JAMB' },
  { key: 'waec', label: 'WAEC' },
  { key: 'all',  label: 'Both' },
];

export default function TopicQuiz({ questions, onBack, onLaunch }) {
  const [subject,     setSubject]     = useState('physics');
  const [exam,        setExam]        = useState('jamb');

  // Biology and chemistry are WAEC-only — auto-switch exam when subject changes
  function handleSubjectChange(s) {
    setSubject(s);
    setTopicId('');
    if (s === 'biology' || s === 'chemistry') setExam('waec');
    else if (exam === 'waec' && s !== 'biology' && s !== 'chemistry') setExam('jamb');
  }
  const [topicId,     setTopicId]     = useState('');
  const [count,       setCount]       = useState(10);
  const [timerSec,    setTimerSec]    = useState(0);
  const [timerAction, setTimerAction] = useState('mark_wrong');
  const [answerMode,  setAnswerMode]  = useState('immediate');

  const topics = useMemo(() => getTopicsForSubject(subject, exam), [subject, exam]);

  const pool = useMemo(() => {
    if (!topicId) return [];
    return filterByTopic(questions, subject, topicId, exam);
  }, [questions, subject, exam, topicId]);

  const maxCount = pool.length;

  const subjectsWithTopics = SUBJECTS.filter(s => s.key !== 'mixed' && s.key !== 'english' || s.key === 'english');

  function launch() {
    if (!topicId || pool.length === 0) return;
    onLaunch({
      subject, count: Math.min(count, pool.length), exam,
      timerSec, timerAction, answerMode,
      topicId, topicLabel: topics.find(t => t.id === topicId)?.label,
    });
  }

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>
        ← Back to map
      </button>

      <div className="card rounded-3xl shadow-lg border p-6 sm:p-8 space-y-7">
        <h2 className="font-display font-extrabold text-2xl">Topic Quiz</h2>

        {/* Subject */}
        <section>
          <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>Subject</label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {SUBJECTS.filter(s => s.key !== 'mixed').map(s => (
              <button key={s.key} onClick={() => handleSubjectChange(s.key)}
                className={`flex flex-col items-center gap-1 p-3 rounded-2xl border-2 font-display font-bold text-xs transition
                  ${subject === s.key ? 'border-[var(--violet)] bg-violet-50 text-[var(--violet)]' : 'border-[var(--input-border)] hover:border-[var(--violet)]'}`}>
                <span className="text-xl">{s.icon}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Exam board — hidden for WAEC-only subjects */}
        {subject !== 'biology' && subject !== 'chemistry' && (
        <section>
          <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>Exam board</label>
          <div className="flex gap-2">
            {EXAMS.map(e => (
              <button key={e.key} onClick={() => { setExam(e.key); setTopicId(''); }}
                className={`flex-1 py-2.5 rounded-2xl border-2 font-display font-bold text-sm transition
                  ${exam === e.key ? 'border-[var(--violet)] bg-violet-50 text-[var(--violet)]' : 'border-[var(--input-border)] hover:border-[var(--violet)]'}`}>
                {e.label}
              </button>
            ))}
          </div>
        </section>
        )}
        {(subject === 'biology' || subject === 'chemistry') && (
          <p className="text-xs font-semibold -mt-4" style={{ color: 'var(--text-soft)' }}>
            {subject === 'biology' ? 'Biology' : 'Chemistry'} questions are WAEC only.
          </p>
        )}

        {/* Topic */}
        <section>
          <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>Topic</label>
          <div className="grid sm:grid-cols-2 gap-2">
            {topics.map(topic => {
              const topicPool = filterByTopic(questions, subject, topic.id, exam);
              return (
                <button key={topic.id} onClick={() => { setTopicId(topic.id); setCount(Math.min(count, topicPool.length)); }}
                  className={`text-left p-3.5 rounded-2xl border-2 transition
                    ${topicId === topic.id ? 'border-[var(--violet)] bg-violet-50' : 'border-[var(--input-border)] hover:border-[var(--violet)]'}`}>
                  <div className="font-display font-bold text-sm" style={{ color: 'var(--text-main)' }}>{topic.label}</div>
                  <div className="font-mono text-[10px] mt-0.5" style={{ color: 'var(--text-soft)' }}>{topicPool.length} questions</div>
                </button>
              );
            })}
          </div>
        </section>

        {topicId && maxCount > 0 && (
          <>
            {/* Question count */}
            <section>
              <label className="block font-display font-bold text-xs uppercase tracking-wide mb-1" style={{ color: 'var(--text-soft)' }}>
                Questions — <span className="text-[var(--violet)]">{count}</span>
              </label>
              <input type="range" min={1} max={maxCount} value={count}
                onChange={e => setCount(Number(e.target.value))}
                className="w-full accent-[var(--violet)] mb-2" />
              <div className="flex gap-2 flex-wrap">
                {[5, 10, 20].filter(n => n <= maxCount).map(n => (
                  <button key={n} onClick={() => setCount(n)}
                    className={`px-3 py-1.5 rounded-xl border-2 font-mono font-bold text-xs transition
                      ${count === n ? 'border-[var(--violet)] bg-violet-50' : 'border-[var(--input-border)]'}`}>
                    {n}
                  </button>
                ))}
                <button onClick={() => setCount(maxCount)}
                  className={`px-3 py-1.5 rounded-xl border-2 font-mono font-bold text-xs transition
                    ${count === maxCount ? 'border-[var(--violet)] bg-violet-50' : 'border-[var(--input-border)]'}`}>
                  All ({maxCount})
                </button>
              </div>
            </section>

            {/* Answer mode */}
            <section>
              <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>When to show the answer</label>
              <div className="flex rounded-2xl p-1 gap-1" style={{ background: 'var(--pill-bg)' }}>
                <button onClick={() => setAnswerMode('immediate')}
                  className={`flex-1 py-2.5 rounded-xl font-display font-bold text-sm transition ${answerMode === 'immediate' ? 'bg-white shadow text-[var(--violet)]' : ''}`}
                  style={answerMode !== 'immediate' ? { color: 'var(--text-soft)' } : {}}>
                  ⚡ Immediately
                </button>
                <button onClick={() => setAnswerMode('after')}
                  className={`flex-1 py-2.5 rounded-xl font-display font-bold text-sm transition ${answerMode === 'after' ? 'bg-white shadow text-[var(--violet)]' : ''}`}
                  style={answerMode !== 'after' ? { color: 'var(--text-soft)' } : {}}>
                  📋 After quiz
                </button>
              </div>
            </section>

            {/* Timer */}
            <section>
              <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>Timer per question</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                {TIMER_OPTIONS.map(t => (
                  <button key={t.seconds} onClick={() => setTimerSec(t.seconds)}
                    className={`py-2.5 rounded-2xl border-2 font-display font-bold text-xs transition
                      ${timerSec === t.seconds ? 'border-[var(--violet)] bg-violet-50 text-[var(--violet)]' : 'border-[var(--input-border)]'}`}>
                    {t.label}
                  </button>
                ))}
              </div>
              {timerSec > 0 && (
                <div className="space-y-2">
                  {TIMER_ACTIONS.map(a => (
                    <button key={a.key} onClick={() => setTimerAction(a.key)}
                      className={`w-full text-left px-4 py-3 rounded-2xl border-2 font-semibold text-sm transition
                        ${timerAction === a.key ? 'border-[var(--violet)] bg-violet-50' : 'border-[var(--input-border)]'}`}>
                      <span className={`inline-block w-4 h-4 rounded-full border-2 mr-2 align-middle ${timerAction === a.key ? 'border-[var(--violet)] bg-[var(--violet)]' : 'border-gray-300'}`} />
                      {a.label}
                    </button>
                  ))}
                </div>
              )}
            </section>

            <button onClick={launch}
              className="w-full py-4 rounded-2xl bg-[var(--violet)] hover:bg-[var(--violet-deep)] text-white font-display font-bold text-xl shadow-lg shadow-violet-200 transition">
              Start topic quiz 🚀
            </button>
          </>
        )}

        {topicId && maxCount === 0 && (
          <div className="text-center py-6 text-sm font-semibold" style={{ color: 'var(--text-soft)' }}>
            No questions matched this topic and exam combination. Try a different exam board.
          </div>
        )}
      </div>
    </div>
  );
}
