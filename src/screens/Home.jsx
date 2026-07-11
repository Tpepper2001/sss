import { levelFor, nextLevel, SUBJECTS } from '../constants';
import { t } from '../i18n/translations';

export default function Home({ profile, questions, bookmarks, onStartSetup, onGoLeaderboard, onGoBadges,
  onGoStats, onGoGroups, onGoDaily, onGoSearch, onGoAdmin, onGoTopic, onGoSaved, lang }) {
  const lvl  = levelFor(profile.xp);
  const nxt  = nextLevel(profile.xp);
  const span = nxt ? nxt.min - lvl.min : 1;
  const into = nxt ? profile.xp - lvl.min : 1;
  const pct  = nxt ? Math.max(4,Math.min(100,Math.round((into/span)*100))) : 100;
  const tx   = k => t(lang, k);

  const quickLinks = [
    { icon:'📚', label:'Topic Quiz',         action:onGoTopic,       color:'from-[#6366F1] to-[#4F46E5]' },
    { icon:'📅', label:tx('dailyChallenge'), action:onGoDaily,       color:'from-[#FF6B6B] to-[#E24C4C]' },
    { icon:'📊', label:'Stats',              action:onGoStats,       color:'from-[var(--mint)] to-[var(--mint-deep)]' },
    { icon:'👥', label:tx('groups'),         action:onGoGroups,      color:'from-[var(--violet)] to-[var(--violet-deep)]' },
    { icon:'🔍', label:'Search',             action:onGoSearch,      color:'from-[var(--gold)] to-[var(--gold-deep)]' },
    { icon:'🔖', label:'Saved',              action:onGoSaved,       color:'from-[#06B6D4] to-[#0891B2]' },
    { icon:tx('myBadges'), label:'Badges',   action:onGoBadges,      color:'from-[#8B5CF6] to-[#7C3AED]' },
    { icon:tx('leaderboard'), label:'Board', action:onGoLeaderboard, color:'from-[#EC4899] to-[#DB2777]' },
  ];

  return (
    <div>
      {/* XP card */}
      <div className="card rounded-3xl shadow-lg border p-6 sm:p-7 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl">{lvl.icon}</div>
            <div>
              <div className="font-display font-extrabold text-lg sm:text-xl" style={{color:'var(--text-main)'}}>{lvl.name}</div>
              <div className="text-xs font-bold" style={{color:'var(--text-soft)'}}>{profile.xp.toLocaleString()} {tx('totalXP')}</div>
            </div>
          </div>
          <div className="flex-1 min-w-[160px]">
            <div className="flex justify-between text-[11px] font-bold mb-1" style={{color:'var(--text-soft)'}}>
              <span>{lvl.name}</span><span>{nxt ? nxt.name : 'Max!'}</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{background:'var(--pill-bg)'}}>
              <div className="h-full rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--gold-deep)] transition-all duration-500"
                style={{width:`${pct}%`}}/>
            </div>
          </div>
          <div className="flex gap-3 font-mono text-xs">
            <div className="text-center rounded-xl px-3 py-2" style={{background:'var(--pill-bg)'}}>
              <div className="font-bold text-base" style={{color:'var(--text-main)'}}>{profile.bestStreak}</div>
              <div className="text-[10px]" style={{color:'var(--text-soft)'}}>{tx('bestStreak')}</div>
            </div>
            <div className="text-center rounded-xl px-3 py-2" style={{background:'var(--pill-bg)'}}>
              <div className="font-bold text-base" style={{color:'var(--text-main)'}}>{profile.totalCorrect}/{profile.totalAnswered}</div>
              <div className="text-[10px]" style={{color:'var(--text-soft)'}}>{tx('correct')}</div>
            </div>
            {bookmarks?.size > 0 && (
              <button onClick={onGoSaved}
                className="text-center rounded-xl px-3 py-2 transition hover:opacity-80"
                style={{ background: 'var(--pill-bg)' }}>
                <div className="font-bold text-base" style={{ color: 'var(--text-main)' }}>{bookmarks.size}</div>
                <div className="text-[10px]" style={{ color: 'var(--text-soft)' }}>saved 🔖</div>
              </button>
            )}
          </div>
        </div>

        {profile.subjectXP && Object.keys(profile.subjectXP).length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {SUBJECTS.filter(s=>s.key!=='mixed'&&profile.subjectXP?.[s.key]).map(s=>(
              <div key={s.key} className="flex items-center gap-1.5 rounded-full px-3 py-1" style={{background:'var(--pill-bg)'}}>
                <span className="text-sm">{s.icon}</span>
                <span className="font-mono font-bold text-[10px]" style={{color:'var(--text-soft)'}}>{s.label}</span>
                <span className="font-mono font-extrabold text-[10px] text-[var(--gold-deep)]">{profile.subjectXP[s.key]} XP</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Start quest */}
      <button onClick={onStartSetup}
        className="w-full path-dot bg-gradient-to-br from-[var(--violet)] to-[var(--violet-deep)] text-white rounded-3xl p-6 sm:p-7 text-left shadow-xl mb-5">
        <div className="text-4xl mb-2">🚀</div>
        <div className="font-display font-extrabold text-xl mb-1">{tx('startQuest')}</div>
        <div className="text-sm text-white/90 font-semibold">
          {questions.length.toLocaleString()} {tx('startQuestDesc')}
        </div>
      </button>

      {/* Quick links grid */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {quickLinks.map(({ icon, label, action, color }) => (
          <button key={label} onClick={action}
            className={`rounded-2xl p-3 text-left bg-gradient-to-br ${color} text-white shadow-md path-dot`}>
            <div className="text-2xl mb-1">{icon}</div>
            <div className="font-display font-bold text-xs">{label}</div>
          </button>
        ))}
      </div>

      {/* Subject quick stats - clicking launches that subject */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
        {SUBJECTS.filter(s=>s.key!=='mixed').map(s=>{
          const count  = questions.filter(q=>q.subject===s.key).length;
          const quests = profile.subjectQuests?.[s.key]||0;
          const pct    = profile.subjectAnswered?.[s.key] > 0
            ? Math.round((profile.subjectCorrect?.[s.key]||0)/(profile.subjectAnswered?.[s.key]||1)*100) : null;
          return (
            <button key={s.key} onClick={() => onStartSetup(s.key)}
              className={`rounded-2xl p-4 bg-gradient-to-br ${s.color} text-white text-left path-dot`}>
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="font-display font-bold text-sm">{s.label}</div>
              <div className="font-mono text-[10px] text-white/80">{count.toLocaleString()} Qs</div>
              <div className="font-mono text-[10px] text-white/80">
                {quests} {tx('questsDone')} {pct !== null ? `· ${pct}%` : ''}
              </div>
            </button>
          );
        })}
      </div>

      {/* Admin link (subtle) */}
      <button onClick={onGoAdmin} className="text-[10px] font-mono opacity-30 hover:opacity-60 mx-auto block mt-2" style={{color:'var(--text-soft)'}}>
        admin
      </button>
    </div>
  );
}
