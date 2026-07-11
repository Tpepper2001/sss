import { useState, useMemo } from 'react';
import { SUBJECTS, TIMER_OPTIONS, TIMER_ACTIONS } from '../constants';

const DEFAULT_RATIOS = { physics:1, mathematics:1, english:1, biology:1, chemistry:1 };

export default function Setup({ questions, initialSubject, onBack, onLaunch, lang }) {
  const [subject,      setSubject]      = useState(initialSubject || 'mixed');
  const [count,        setCount]        = useState(10);
  const [timerSec,     setTimerSec]     = useState(0);
  const [timerAction,  setTimerAction]  = useState('mark_wrong');
  const [answerMode,   setAnswerMode]   = useState('immediate');
  const [ratios,       setRatios]       = useState(DEFAULT_RATIOS);
  const [showRatios,   setShowRatios]   = useState(false);

  const pool = useMemo(() => {
    if (subject !== 'mixed') {
      return questions.filter(q => q.subject === subject);
    }
    // Build mixed pool respecting ratios
    const totalWeight = Object.values(ratios).reduce((s,v)=>s+v, 0);
    if (totalWeight === 0) return questions;
    const pools = {};
    SUBJECTS.filter(s=>s.key!=='mixed').forEach(s => {
      pools[s.key] = questions.filter(q => q.subject === s.key);
    });
    // Return tagged pool - handleLaunch will slice proportionally
    return { mixed: true, ratios, pools, totalCount: questions.length };
  }, [subject, questions, ratios]);

  const maxCount = subject === 'mixed' ? questions.length : pool.length;

  function launch() {
    if (subject === 'mixed' && pool.mixed) {
      onLaunch({ subject, count, timerSec, timerAction, answerMode, ratios });
    } else {
      onLaunch({ subject, count, timerSec, timerAction, answerMode });
    }
  }

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4 flex items-center gap-1" style={{ color: 'var(--text-soft)' }}>
        ← Back to map
      </button>

      <div className="card rounded-3xl shadow-lg border p-6 sm:p-8 space-y-7">
        <h2 className="font-display font-extrabold text-2xl" style={{ color: 'var(--text-main)' }}>Configure your quest</h2>

        {/* Subject */}
        <section>
          <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>Subject</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SUBJECTS.map(s => (
              <button key={s.key} onClick={() => { setSubject(s.key); setCount(Math.min(count, s.key==='mixed'?questions.length:questions.filter(q=>q.subject===s.key).length)); }}
                className={`flex items-center gap-2 p-3 rounded-2xl border-2 font-display font-bold text-sm transition
                  ${subject===s.key ? 'border-[var(--violet)] bg-violet-50 text-[var(--violet)]' : 'border-[var(--input-border)] hover:border-[var(--violet)]'}`}
                style={subject!==s.key?{color:'var(--text-main)'}:{}}>
                <span>{s.icon}</span><span>{s.label}</span>
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold mt-2" style={{ color: 'var(--text-soft)' }}>{maxCount.toLocaleString()} questions available</p>
        </section>

        {/* Mix ratio — only for mixed */}
        {subject === 'mixed' && (
          <section>
            <button onClick={() => setShowRatios(v=>!v)}
              className="font-display font-bold text-xs uppercase tracking-wide flex items-center gap-2"
              style={{ color: 'var(--violet)' }}>
              ⚖️ Mix ratio {showRatios ? '▲' : '▼'}
            </button>
            {showRatios && (
              <div className="mt-3 space-y-3">
                <p className="text-xs font-semibold" style={{ color: 'var(--text-soft)' }}>
                  Drag each slider to control how many questions from each subject appear in the mix.
                </p>
                {SUBJECTS.filter(s=>s.key!=='mixed').map(s => {
                  const total = Object.values(ratios).reduce((a,b)=>a+b,0) || 1;
                  const pct   = Math.round((ratios[s.key]/total)*100);
                  return (
                    <div key={s.key}>
                      <div className="flex justify-between text-xs font-bold mb-1" style={{ color: 'var(--text-main)' }}>
                        <span>{s.icon} {s.label}</span>
                        <span style={{ color: 'var(--text-soft)' }}>{pct}%</span>
                      </div>
                      <input type="range" min={0} max={10} step={1} value={ratios[s.key]}
                        onChange={e => setRatios(prev => ({ ...prev, [s.key]: Number(e.target.value) }))}
                        className="w-full accent-[var(--violet)]" />
                    </div>
                  );
                })}
                <button onClick={() => setRatios(DEFAULT_RATIOS)}
                  className="text-xs font-bold" style={{ color: 'var(--text-soft)' }}>
                  Reset to equal
                </button>
              </div>
            )}
          </section>
        )}

        {/* Question count */}
        <section>
          <label className="block font-display font-bold text-xs uppercase tracking-wide mb-1" style={{ color: 'var(--text-soft)' }}>
            Number of questions — <span style={{ color: 'var(--violet)' }}>{count}</span>
          </label>
          <input type="range" min={1} max={maxCount} value={count}
            onChange={e => setCount(Number(e.target.value))}
            className="w-full accent-[var(--violet)] mb-2" />
          <div className="flex gap-2 flex-wrap">
            {[5,10,20,50].filter(n=>n<=maxCount).map(n=>(
              <button key={n} onClick={()=>setCount(n)}
                className={`px-3 py-1.5 rounded-xl border-2 font-mono font-bold text-xs transition
                  ${count===n?'border-[var(--violet)] bg-violet-50':'border-[var(--input-border)]'}`}
                style={count!==n?{color:'var(--text-main)'}:{}}>
                {n}
              </button>
            ))}
            <button onClick={()=>setCount(maxCount)}
              className={`px-3 py-1.5 rounded-xl border-2 font-mono font-bold text-xs transition
                ${count===maxCount?'border-[var(--violet)] bg-violet-50':'border-[var(--input-border)]'}`}
              style={count!==maxCount?{color:'var(--text-main)'}:{}}>
              All ({maxCount.toLocaleString()})
            </button>
          </div>
        </section>

        {/* Answer mode */}
        <section>
          <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>When to show the answer</label>
          <div className="flex rounded-2xl p-1 gap-1" style={{ background: 'var(--pill-bg)' }}>
            <button onClick={()=>setAnswerMode('immediate')}
              className={`flex-1 py-2.5 rounded-xl font-display font-bold text-sm transition ${answerMode==='immediate'?'bg-white shadow text-[var(--violet)]':''}`}
              style={answerMode!=='immediate'?{color:'var(--text-soft)'}:{}}>
              ⚡ Immediately
            </button>
            <button onClick={()=>setAnswerMode('after')}
              className={`flex-1 py-2.5 rounded-xl font-display font-bold text-sm transition ${answerMode==='after'?'bg-white shadow text-[var(--violet)]':''}`}
              style={answerMode!=='after'?{color:'var(--text-soft)'}:{}}>
              📋 After quiz
            </button>
          </div>
        </section>

        {/* Timer */}
        <section>
          <label className="block font-display font-bold text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--text-soft)' }}>Timer per question</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
            {TIMER_OPTIONS.map(t => (
              <button key={t.seconds} onClick={()=>setTimerSec(t.seconds)}
                className={`py-2.5 rounded-2xl border-2 font-display font-bold text-xs transition
                  ${timerSec===t.seconds?'border-[var(--violet)] bg-violet-50 text-[var(--violet)]':'border-[var(--input-border)]'}`}
                style={timerSec!==t.seconds?{color:'var(--text-main)'}:{}}>
                {t.label}
              </button>
            ))}
          </div>
          {timerSec > 0 && (
            <div className="space-y-2">
              {TIMER_ACTIONS.map(a => (
                <button key={a.key} onClick={()=>setTimerAction(a.key)}
                  className={`w-full text-left px-4 py-3 rounded-2xl border-2 font-semibold text-sm transition
                    ${timerAction===a.key?'border-[var(--violet)] bg-violet-50':'border-[var(--input-border)]'}`}
                  style={{ color: 'var(--text-main)' }}>
                  <span className={`inline-block w-4 h-4 rounded-full border-2 mr-2 align-middle ${timerAction===a.key?'border-[var(--violet)] bg-[var(--violet)]':'border-gray-300'}`}/>
                  {a.label}
                </button>
              ))}
            </div>
          )}
        </section>

        <button onClick={launch}
          className="w-full py-4 rounded-2xl bg-[var(--violet)] hover:bg-[var(--violet-deep)] text-white font-display font-bold text-xl shadow-lg shadow-violet-200 transition">
          Launch quest 🚀
        </button>
      </div>
    </div>
  );
}
