export const SUBJECTS = [
  { key:'physics',     label:'Physics',     icon:'⚡', color:'from-[var(--violet)] to-[var(--violet-deep)]' },
  { key:'mathematics', label:'Mathematics', icon:'📐', color:'from-[#FF6B6B] to-[#E24C4C]' },
  { key:'english',     label:'English',     icon:'📝', color:'from-[var(--mint)] to-[var(--mint-deep)]' },
  { key:'biology',     label:'Biology',     icon:'🧬', color:'from-[#06B6D4] to-[#0891B2]' },
  { key:'chemistry',   label:'Chemistry',   icon:'🧪', color:'from-[var(--gold)] to-[var(--gold-deep)]' },
  { key:'mixed',       label:'Mixed',       icon:'🌪️', color:'from-[#8B5CF6] to-[#7C3AED]' },
];

export const LANGUAGES = [
  { code:'en', label:'English', flag:'🇬🇧' },
  { code:'yo', label:'Yoruba',  flag:'🇳🇬' },
  { code:'ig', label:'Igbo',    flag:'🇳🇬' },
  { code:'ha', label:'Hausa',   flag:'🇳🇬' },
];

export const TIMER_OPTIONS = [
  { label:'No timer',   seconds:0   },
  { label:'15 seconds', seconds:15  },
  { label:'30 seconds', seconds:30  },
  { label:'45 seconds', seconds:45  },
  { label:'1 minute',   seconds:60  },
  { label:'2 minutes',  seconds:120 },
  { label:'3 minutes',  seconds:180 },
];

export const TIMER_ACTIONS = [
  { key:'auto_next',  label:'Move to next question automatically' },
  { key:'mark_wrong', label:'Mark as wrong and move on'           },
  { key:'warn_only',  label:'Just warn — let them still answer'   },
  { key:'end_quiz',   label:'End the entire quiz'                 },
];

export const LEVELS = [
  { name:'Curious Explorer',    min:0,    icon:'🔭' },
  { name:'Bright Investigator', min:60,   icon:'🔍' },
  { name:'Sharp Analyst',       min:160,  icon:'📐' },
  { name:'Physics Whiz',        min:360,  icon:'⚡' },
  { name:'Master Scholar',      min:700,  icon:'🏆' },
  { name:'Grand Physicist',     min:1400, icon:'🌟' },
  { name:'Legendary Genius',    min:2600, icon:'👑' },
];

export const AVATARS = ['🦉','🚀','🦊','🐢','🐝','🦁','🐬','🤖','🧑‍🚀','👩‍🔬','🧠','⭐'];

export const ENCOURAGE_CORRECT = ['Brilliant work!','You nailed it!','Sharp thinking!','Excellent!','Way to go!','Spot on!','Superb!',"That's the spirit!"];
export const ENCOURAGE_WRONG   = ['Good try — keep going!',"So close, next one is yours!","Not quite, but you're learning!",'Shake it off, try the next one!','Nice effort — onward!'];

export const BADGE_DEFS = [
  { id:'first_spark',      name:'First Spark',        icon:'✨', desc:'Answer your first question correctly',   check:p=>p.totalCorrect>=1 },
  { id:'hot_streak',       name:'Hot Streak',          icon:'🔥', desc:'Get a streak of 5 in a row',            check:p=>p.bestStreak>=5 },
  { id:'lightning_streak', name:'Lightning Streak',    icon:'⚡', desc:'Get a streak of 10 in a row',           check:p=>p.bestStreak>=10 },
  { id:'half_century',     name:'Half Century',        icon:'🥈', desc:'Answer 50 questions correctly',         check:p=>p.totalCorrect>=50 },
  { id:'century_club',     name:'Century Club',        icon:'🥇', desc:'Answer 100 questions correctly',        check:p=>p.totalCorrect>=100 },
  { id:'marathoner',       name:'Quiz Marathoner',     icon:'🏃', desc:'Answer 200 questions total',            check:p=>p.totalAnswered>=200 },
  { id:'physics_ace',      name:'Physics Ace',         icon:'⚡', desc:'Complete 5 Physics quests',             check:p=>(p.subjectQuests?.physics||0)>=5 },
  { id:'math_ace',         name:'Maths Ace',           icon:'📐', desc:'Complete 5 Maths quests',               check:p=>(p.subjectQuests?.mathematics||0)>=5 },
  { id:'english_ace',      name:'English Ace',         icon:'📝', desc:'Complete 5 English quests',             check:p=>(p.subjectQuests?.english||0)>=5 },
  { id:'biology_ace',      name:'Biology Ace',         icon:'🧬', desc:'Complete 5 Biology quests',             check:p=>(p.subjectQuests?.biology||0)>=5 },
  { id:'chemistry_ace',    name:'Chemistry Ace',       icon:'🧪', desc:'Complete 5 Chemistry quests',           check:p=>(p.subjectQuests?.chemistry||0)>=5 },
  { id:'all_rounder',      name:'All-Rounder',         icon:'🌟', desc:'Complete a quest in every subject',     check:p=>SUBJECTS.filter(s=>s.key!=='mixed').every(s=>(p.subjectQuests?.[s.key]||0)>=1) },
  { id:'daily_1',          name:'Daily Challenger',    icon:'📅', desc:'Complete your first daily challenge',   check:p=>(p.dailyChallenges||0)>=1 },
  { id:'bookworm',         name:'Bookworm',            icon:'🔖', desc:'Bookmark 10 questions',                 check:p=>(p.bookmarkCount||0)>=10 },
];

export function defaultProfile() {
  return {
    name:'', avatar:'🦉', xp:0, totalCorrect:0, totalAnswered:0,
    bestStreak:0, badges:[], subjectQuests:{}, subjectXP:{},
    subjectCorrect:{}, subjectAnswered:{},
    dailyChallenges:0, bookmarkCount:0,
    lastDailyChallenge:'', createdAt:Date.now(),
  };
}

export function levelFor(xp) {
  let cur = LEVELS[0];
  for (const l of LEVELS) if (xp >= l.min) cur = l;
  return cur;
}
export function nextLevel(xp) {
  for (const l of LEVELS) if (xp < l.min) return l;
  return null;
}
export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}
export function pick(arr) { return arr[Math.floor(Math.random()*arr.length)]; }
export function newBadges(old, next) {
  return BADGE_DEFS.filter(b => !old.badges.includes(b.id) && b.check(next));
}
