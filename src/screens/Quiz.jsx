import { useState, useEffect, useRef, useCallback } from 'react';
import MathText from '../components/MathText';
import QuestionImage from '../components/QuestionImage';
import Confetti from '../components/Confetti';
import { pick, ENCOURAGE_CORRECT, ENCOURAGE_WRONG } from '../constants';
import { t } from '../i18n/translations';

export default function Quiz({ questions, config, profile, updateProfile,
  bookmarks, onToggleBookmark, playSound, vibrate, onFlag, onQuit, onFinish, lang }) {
  const { timerSec, timerAction, answerMode } = config;
  const tx        = k => t(lang, k);
  const immediate = answerMode === 'immediate';
  const total     = questions.length;

  // answers[idx] = { tag, correct } | null — persists as user navigates
  const [answers, setAnswers]   = useState(() => Array(total).fill(null));
  const [idx, setIdx]           = useState(0);
  const [streak, setStreak]     = useState(0);
  const [confettiKey, setKey]   = useState(0);
  const [shake, setShake]       = useState(false);
  const [timeLeft, setTimeLeft] = useState(timerSec);
  const [timedOut, setTimedOut] = useState(false);
  const [flagged, setFlagged]   = useState(false);
  const timerRef = useRef(null);

  const q          = questions[idx];
  const currentAns = answers[idx];
  const answered   = currentAns !== null;
  const bm         = bookmarks?.has(q.id);

  // Derived stats from answers array
  const correctCount = answers.filter(a => a?.correct).length;
  const xpEarned     = answers.reduce((sum, a, i) => {
    if (!a?.correct) return sum;
    // Approximate XP: base 10 + streak bonus at answer time isn't tracked per-question,
    // so we award flat 10 per correct for simplicity in backward-navigation mode
    return sum + 10;
  }, 0);

  const handleTimeout = useCallback(() => {
    if (answered) return;
    setTimedOut(true);
    if (timerAction === 'warn_only') return;
    if (timerAction === 'mark_wrong' || timerAction === 'auto_next') {
      setAnswers(prev => {
        const next = [...prev];
        next[idx] = { tag: null, correct: false, timedOut: true };
        return next;
      });
      updateProfile(p => ({ ...p, totalAnswered: p.totalAnswered + 1 }));
    }
    if (timerAction === 'end_quiz') finishQuiz();
  }, [answered, timerAction, idx]);

  useEffect(() => {
    if (!timerSec) return;
    setTimeLeft(timerSec);
    setTimedOut(false);
    timerRef.current = setInterval(() => setTimeLeft(p => {
      if (p <= 1) { clearInterval(timerRef.current); handleTimeout(); return 0; }
      return p - 1;
    }), 1000);
    return () => clearInterval(timerRef.current);
  }, [idx, timerSec]); // eslint-disable-line

  useEffect(() => { if (answered) clearInterval(timerRef.current); }, [answered]);

  function selectAnswer(tag, isCorrect) {
    if (timedOut && timerAction !== 'warn_only') return;
    clearInterval(timerRef.current);

    const wasAnswered = answers[idx] !== null;
    const wasCorrect  = answers[idx]?.correct;

    setAnswers(prev => {
      const next = [...prev];
      next[idx] = { tag, correct: isCorrect };
      return next;
    });

    // Update profile stats — adjust if changing an answer
    updateProfile(p => {
      let next = { ...p };
      if (!wasAnswered) {
        next.totalAnswered = p.totalAnswered + 1;
        if (isCorrect) {
          next.totalCorrect = p.totalCorrect + 1;
          next.bestStreak   = Math.max(p.bestStreak, streak + 1);
        }
      } else {
        // Changing answer: undo old, apply new
        if (wasCorrect && !isCorrect) {
          next.totalCorrect = Math.max(0, p.totalCorrect - 1);
          next.xp           = Math.max(0, p.xp - 10);
        } else if (!wasCorrect && isCorrect) {
          next.totalCorrect = p.totalCorrect + 1;
        }
      }
      return next;
    });

    if (isCorrect) {
      if (!wasAnswered) {
        const ns = streak + 1;
        setStreak(ns);
        updateProfile(p => ({ ...p, xp: p.xp + 10 }));
      }
      if (immediate) {
        setKey(k => k + 1);
        playSound?.('correct');
        vibrate?.([50]);
      }
    } else {
      if (!wasAnswered) setStreak(0);
      if (immediate) {
        setShake(true);
        setTimeout(() => setShake(false), 500);
        playSound?.('wrong');
        vibrate?.([100, 50, 100]);
      }
    }
  }

  function goTo(newIdx) {
    setTimedOut(false);
    setFlagged(false);
    setIdx(newIdx);
  }

  function finishQuiz() {
    const sessionLog = questions.map((q, i) => ({
      q: q.q, img: q.img, options: q.o, subject: q.subject, label: q.label,
      explanation: q.explanation, questionId: q.id,
      selected: answers[i]?.tag || null,
      correct:  answers[i]?.correct || false,
    }));
    const finalCorrect = sessionLog.filter(e => e.correct).length;
    const finalXP      = finalCorrect * 10;
    onFinish({ correct: finalCorrect, total, xpEarned: finalXP, sessionBestStreak: streak, sessionLog });
  }

  const timerPct   = timerSec ? timeLeft / timerSec : 1;
  const timerColor = timerPct > 0.5 ? 'var(--mint)' : timerPct > 0.25 ? 'var(--gold)' : 'var(--coral)';

  function optBorder(tag, isCorrect) {
    if (!answered || !immediate) return 'var(--input-border)';
    if (isCorrect) return 'var(--mint-deep)';
    if (tag === currentAns?.tag && !isCorrect) return 'var(--coral-deep)';
    return 'var(--input-border)';
  }
  function optBg(tag, isCorrect) {
    if (!answered || !immediate) return 'var(--card-bg)';
    if (isCorrect) return '#EAFBF5';
    if (tag === currentAns?.tag && !isCorrect) return '#FFF1F1';
    return 'var(--card-bg)';
  }
  function badgeBg(tag, isCorrect) {
    if (!answered || !immediate) return 'var(--pill-bg)';
    if (isCorrect) return 'var(--mint)';
    if (tag === currentAns?.tag && !isCorrect) return 'var(--coral)';
    return 'var(--pill-bg)';
  }

  const answeredCount = answers.filter(a => a !== null).length;
  const allAnswered   = answeredCount === total;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-3">
        <button onClick={onQuit} className="text-xs font-bold" style={{ color: 'var(--text-soft)' }}>{tx('quit')}</button>
        <div className="font-mono text-xs font-bold" style={{ color: 'var(--text-soft)' }}>
          {answeredCount}/{total} answered
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1 flex-wrap mb-4">
        {questions.map((_, i) => {
          const ans = answers[i];
          const isCur = i === idx;
          let bg = 'var(--input-border)';
          if (ans?.correct) bg = 'var(--mint)';
          else if (ans && !ans.correct) bg = 'var(--coral)';
          return (
            <button key={i} onClick={() => goTo(i)}
              className="rounded-full flex-shrink-0 transition"
              style={{
                width: isCur ? 14 : 10,
                height: isCur ? 14 : 10,
                background: isCur ? 'var(--violet)' : bg,
                outline: isCur ? '2px solid var(--violet)' : 'none',
                outlineOffset: 2,
              }} />
          );
        })}
      </div>

      {/* Meta row */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full"
          style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
          {q.label || (q.exam || q.subject).toUpperCase()}
        </span>
        {immediate && streak > 0 && (
          <span className="font-mono text-[11px] font-bold text-[var(--gold-deep)]">🔥 {streak} streak</span>
        )}
        {!immediate && (
          <span className="font-mono text-[11px] font-bold px-2 py-1 rounded-full ml-auto"
            style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
            {tx('reviewMode')}
          </span>
        )}
        {timerSec > 0 && (
          <div className={`${!immediate ? '' : 'ml-auto'} flex items-center gap-2`}>
            {timedOut && timerAction === 'warn_only' && !answered && (
              <span className="text-xs font-bold text-[var(--coral-deep)] animate-pulse">{tx('timeUp')}</span>
            )}
            <div className="relative w-10 h-10 flex-shrink-0">
              <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--pill-bg)" strokeWidth="3"/>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke={timerColor} strokeWidth="3"
                  strokeDasharray="100" strokeDashoffset={100 - Math.round(timerPct * 100)}
                  strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear, stroke .5s' }}/>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-mono font-extrabold text-[10px]"
                style={{ color: timerColor }}>{timeLeft}</span>
            </div>
          </div>
        )}
      </div>

      {/* Question card */}
      <div className={`relative rounded-3xl shadow-lg border p-6 sm:p-7 mb-5 pop-in ${shake ? 'shake' : ''}`}
        style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
        {currentAns?.correct && immediate && <Confetti key={confettiKey}/>}

        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={() => onToggleBookmark?.(q.id)} className="text-lg" title="Bookmark">
            {bm ? '🔖' : '📌'}
          </button>
          {!flagged
            ? <button onClick={() => { onFlag?.(q.id, q.q, 'User flagged'); setFlagged(true); }} className="text-sm opacity-50 hover:opacity-100">🚩</button>
            : <span className="text-[10px] font-bold text-[var(--coral-deep)]">Flagged</span>
          }
        </div>

        <div className="font-display font-bold text-lg sm:text-xl leading-snug mb-4 pr-14" style={{ color: 'var(--text-main)' }}>
          <MathText text={q.q}/>
        </div>

        {q.svg && <QuestionImage svg={q.svg}/>}

        {/* Answer change notice */}
        {answered && immediate && (
          <p className="text-[11px] font-semibold mb-3" style={{ color: 'var(--text-soft)' }}>
            Tap another option to change your answer.
          </p>
        )}

        <div className="grid sm:grid-cols-2 gap-3 mt-2">
          {q.o.map(([tag, text, isCorrect]) => (
            <button key={tag}
              onClick={() => selectAnswer(tag, isCorrect)}
              style={{
                opacity: answered && immediate && !isCorrect && tag !== currentAns?.tag ? 0.4 : 1,
                borderColor: optBorder(tag, isCorrect),
                background:  optBg(tag, isCorrect),
              }}
              className="option-btn text-left p-4 rounded-2xl border-2 flex items-start gap-3 transition">
              <span className="font-mono font-extrabold text-xs w-6 h-6 flex items-center justify-center rounded-lg flex-shrink-0 mt-0.5 transition"
                style={{
                  background: badgeBg(tag, isCorrect),
                  color: answered && immediate && (isCorrect || tag === currentAns?.tag) ? 'white' : 'var(--text-soft)',
                }}>
                {tag.toUpperCase()}
              </span>
              <span className="text-sm sm:text-[15px] font-semibold leading-snug" style={{ color: 'var(--text-main)' }}>
                <MathText text={text}/>
              </span>
            </button>
          ))}
        </div>

        {answered && !immediate && (
          <div className="mt-5 font-display font-bold text-sm" style={{ color: 'var(--text-soft)' }}>
            {tx('answerRecorded')} Tap another option to change it.
          </div>
        )}
      </div>

      {/* Navigation row */}
      <div className="flex gap-3">
        {idx > 0 && (
          <button onClick={() => goTo(idx - 1)}
            className="flex-1 py-3.5 rounded-2xl border-2 font-display font-bold text-base transition"
            style={{ borderColor: 'var(--input-border)', background: 'var(--card-bg)', color: 'var(--text-main)' }}>
            ← Previous
          </button>
        )}
        {idx < total - 1 ? (
          <button id="next-btn" onClick={() => goTo(idx + 1)}
            className="flex-1 py-3.5 rounded-2xl text-white font-display font-bold text-base shadow-lg transition"
            style={{ background: 'var(--navy)' }}>
            Next →
          </button>
        ) : (
          <button id="next-btn" onClick={finishQuiz}
            disabled={!allAnswered}
            className="flex-1 py-3.5 rounded-2xl text-white font-display font-bold text-base shadow-lg transition disabled:opacity-50"
            style={{ background: allAnswered ? 'var(--violet)' : 'var(--navy)' }}>
            {allAnswered ? 'See results →' : `Answer ${total - answeredCount} more →`}
          </button>
        )}
      </div>

      {!allAnswered && idx === total - 1 && (
        <p className="text-center text-[11px] mt-2 font-semibold" style={{ color: 'var(--text-soft)' }}>
          Use the dots above to go back to unanswered questions.
        </p>
      )}
    </div>
  );
}
