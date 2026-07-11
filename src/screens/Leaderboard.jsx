import { useEffect, useState } from 'react';
import { SUBJECTS } from '../constants';
import { t } from '../i18n/translations';

const MEDALS = ['🥇','🥈','🥉'];

export default function Leaderboard({ profile, entries, loading, fetchLeaderboard, onBack, lang }) {
  const [tab, setTab] = useState('alltime');
  const tx = k => t(lang, k);
  useEffect(() => { fetchLeaderboard(); }, []); // eslint-disable-line

  const now = Date.now();
  const weekMs = 7*24*60*60*1000;
  const weeklyEntries = entries.filter(e => e.updated_at && (now - new Date(e.updated_at).getTime()) < weekMs)
    .sort((a,b)=>b.xp-a.xp).slice(0,20);

  return (
    <div className="max-w-lg mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{color:'var(--text-soft)'}}>{tx('backToMapBtn')}</button>
      <div className="card rounded-3xl shadow-lg border p-6 sm:p-7">
        <h2 className="font-display font-extrabold text-2xl mb-1">{tx('leaderboardTitle')}</h2>
        <p className="text-xs font-semibold mb-4" style={{color:'var(--text-soft)'}}>{tx('leaderboardDesc')}</p>

        <div className="flex bg-[var(--pill-bg)] rounded-2xl p-1 mb-5 gap-1">
          {[['alltime',tx('allTime')],['weekly',tx('weekly')]].map(([k,l])=>(
            <button key={k} onClick={()=>setTab(k)}
              className={`flex-1 py-2 rounded-xl font-display font-bold text-xs transition
                ${tab===k?'bg-white shadow text-[var(--violet)]':''}`}
              style={tab!==k?{color:'var(--text-soft)'}:{}}>
              {l}
            </button>
          ))}
        </div>

        {loading && <div className="text-center py-8 text-sm font-bold" style={{color:'var(--text-soft)'}}>{tx('loadingScores')}</div>}

        {!loading && (() => {
          const list = tab==='weekly' ? weeklyEntries : entries;
          if (!list.length) return <div className="text-center py-8 text-sm font-bold" style={{color:'var(--text-soft)'}}>{tx('noExplorers')}</div>;
          return (
            <div className="space-y-2">
              {list.map((e,i)=>(
                <div key={e.name+i}
                  className={`flex items-center gap-3 p-3 rounded-2xl ${e.name===profile.name?'border-2 border-[var(--violet)]':''}`}
                  style={{background:'var(--pill-bg)'}}>
                  <div className="w-7 text-center font-mono font-extrabold text-sm">{MEDALS[i]||i+1}</div>
                  <div className="text-xl">{e.avatar||'🦉'}</div>
                  <div className="flex-1">
                    <div className="font-display font-bold text-sm" style={{color:'var(--text-main)'}}>{e.name}</div>
                    <div className="text-[10px] font-bold" style={{color:'var(--text-soft)'}}>{e.level||''}</div>
                  </div>
                  <div className="font-mono font-extrabold text-sm text-[var(--gold-deep)]">{e.xp} XP</div>
                </div>
              ))}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
