import { useEffect, useRef, useState } from 'react';
import { Component } from 'react';
import Shell from './components/Shell';
import Auth from './screens/Auth';
import CreateProfile from './screens/CreateProfile';
import Home from './screens/Home';
import Setup from './screens/Setup';
import Quiz from './screens/Quiz';
import Results from './screens/Results';
import Review from './screens/Review';
import Leaderboard from './screens/Leaderboard';
import Badges from './screens/Badges';
import Settings from './screens/Settings';
import Groups from './screens/Groups';
import Search from './screens/Search';
import Stats from './screens/Stats';
import Admin from './screens/Admin';
import TopicQuiz from './screens/TopicQuiz';
import DailyChallenge from './screens/DailyChallenge';
import Saved from './screens/Saved';
import { useAuth } from './hooks/useAuth';
import { useProfile } from './hooks/useProfile';
import { useLeaderboard } from './hooks/useLeaderboard';
import { useSettings } from './hooks/useSettings';
import { useBookmarks } from './hooks/useBookmarks';
import { useSpacedRep } from './hooks/useSpacedRep';
import { useGroups } from './hooks/useGroups';
import { newBadges, shuffle, levelFor } from './constants';
import { filterByTopic } from './syllabus';
import { supabase } from './supabaseClient';
import { t } from './i18n/translations';

class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(e) { return { error: e }; }
  render() {
    if (this.state.error) return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 48 }}>😕</div>
        <h2 style={{ fontFamily: 'sans-serif', marginTop: 16 }}>Something went wrong</h2>
        <p style={{ color: '#666', fontSize: 14 }}>{this.state.error.message}</p>
        <button onClick={() => window.location.reload()}
          style={{ marginTop: 20, padding: '12px 24px', background: '#7C5CFC', color: '#fff', border: 'none', borderRadius: 16, fontWeight: 700, cursor: 'pointer' }}>
          Reload app
        </button>
      </div>
    );
    return this.props.children;
  }
}

function AppInner() {
  const { session, signUp, signIn, signOut } = useAuth();
  const { profile, loading: profileLoading, createProfile, updateProfile } = useProfile(session);
  const { entries, loading: lbLoading, fetchLeaderboard, submitScore } = useLeaderboard();
  const { settings, update: updateSettings, playSound, vibrate } = useSettings();
  const { bookmarks, toggle: toggleBookmark } = useBookmarks();
  const { recordResult, getWeightedPool, filterUnseen, clearSeen } = useSpacedRep();
  const { groups, loading: groupsLoading, error: groupsError, fetchGroups, createGroup, joinGroup, fetchGroupLeaderboard, updateMemberXP } = useGroups(session, profile);

  const [questions, setQuestions]   = useState(null);
  const [screen, setScreen]         = useState('home');
  const [pendingSubject, setPendingSubject] = useState(null);
  const [prevScreen, setPrevScreen] = useState(null);
  const [sessionQuestions, setSessionQ] = useState(null);
  const [sessionConfig, setSessionCfg]  = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [slideDir, setSlideDir]     = useState('right');
  const touchStartX = useRef(null);

  const lang = settings.lang || 'en';
  const tx   = k => t(lang, k);

  useEffect(() => {
    fetch('/questions.json').then(r => r.json()).then(setQuestions).catch(console.error);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code   = params.get('join');
    if (code && session?.user && profile) {
      window.history.replaceState({}, '', '/');
      joinGroup(code);
    }
  }, [session, profile]); // eslint-disable-line

  useEffect(() => {
    if (profile) setScreen('home');
  }, [profile?.name]); // eslint-disable-line

  useEffect(() => {
    const handler = e => {
      if (screen !== 'quiz') return;
      const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      if (e.key in map) {
        const btns = document.querySelectorAll('.option-btn:not([disabled])');
        btns[map[e.key]]?.click();
      }
      if (e.key === 'Enter' || e.key === ' ') document.getElementById('next-btn')?.click();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [screen]);

  useEffect(() => {
    const onStart = e => { touchStartX.current = e.touches[0].clientX; };
    const onEnd   = e => {
      if (touchStartX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > 60 && screen !== 'quiz' && dx > 0 && prevScreen) go(prevScreen);
      touchStartX.current = null;
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => { window.removeEventListener('touchstart', onStart); window.removeEventListener('touchend', onEnd); };
  }, [screen, prevScreen]); // eslint-disable-line

  function go(s, dir = 'right') {
    setSlideDir(dir);
    setPrevScreen(screen);
    setScreen(s);
  }

  if (session === undefined || !questions) return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 py-24 text-center">
      <div className="font-display font-bold text-lg" style={{ color: 'var(--text-soft)' }}>{tx('loading')}</div>
    </div>
  );

  if (session === null) return (
    <Shell profile={null} showProfile={false} settings={settings} onLogoClick={() => {}}>
      <Auth signUp={signUp} signIn={signIn} lang={lang} />
    </Shell>
  );

  if (profileLoading) return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 py-24 text-center">
      <div className="font-display font-bold text-lg" style={{ color: 'var(--text-soft)' }}>{tx('loadingQuest')}</div>
    </div>
  );

  if (!profile) return (
    <Shell profile={null} showProfile={false} settings={settings} onLogoClick={() => {}}>
      <CreateProfile email={session.user.email} onCreate={createProfile} onSignOut={signOut} lang={lang} />
    </Shell>
  );

  function handleLaunch(payload) {
    const isWrapped = 'config' in payload;
    const config    = isWrapped ? payload.config   : payload;
    const qs        = isWrapped ? payload.questions : null;
    const isDaily   = isWrapped ? payload.isDaily   : false;
    const dailySeed = isWrapped ? payload.dailySeed : null;

    const { subject, count, topicId, exam, ratios } = config;
    let pool;
    if (qs) {
      pool = qs;
    } else if (topicId) {
      pool = filterByTopic(questions, subject, topicId, exam || 'jamb');
    } else if (subject === 'mixed' && ratios) {
      // Build proportional mixed pool from ratios
      const totalWeight = Object.values(ratios).reduce((s,v)=>s+v,0) || 1;
      const perSubject  = {};
      Object.entries(ratios).forEach(([s,w]) => {
        perSubject[s] = Math.round((w / totalWeight) * count);
      });
      // Adjust for rounding errors
      let assigned = Object.values(perSubject).reduce((s,v)=>s+v,0);
      const keys   = Object.keys(perSubject).filter(k=>perSubject[k]>0);
      while (assigned < count && keys.length) perSubject[keys[assigned++ % keys.length]]++;
      while (assigned > count && keys.length) { const k=keys[(assigned--)%keys.length]; if(perSubject[k]>0) perSubject[k]--; }

      pool = [];
      Object.entries(perSubject).forEach(([s,n]) => {
        if (n <= 0) return;
        const sq = shuffle(questions.filter(q=>q.subject===s));
        pool.push(...sq.slice(0, n));
      });
      shuffle(pool);
    } else {
      pool = subject === 'mixed' ? questions : questions.filter(q => q.subject === subject);
    }

    // Filter out previously answered questions if the setting is off
    if (!settings.repeatQuestions && !qs && !isDaily) {
      pool = filterUnseen(pool);
    }

    pool = getWeightedPool(pool);
    setSessionQ(shuffle(pool).slice(0, qs ? qs.length : Math.min(count, pool.length)));
    setSessionCfg({ ...config, isDaily, dailySeed });
    go('quiz', 'right');
  }

  function handleQuizFinish({ correct, total, xpEarned, sessionBestStreak, sessionLog }) {
    const before = profile;
    const subj   = sessionConfig?.subject || 'mixed';
    const next   = { ...profile };

    if (subj !== 'mixed') {
      next.subjectQuests   = { ...profile.subjectQuests,   [subj]: (profile.subjectQuests?.[subj]   || 0) + 1 };
      next.subjectXP       = { ...profile.subjectXP,       [subj]: (profile.subjectXP?.[subj]       || 0) + xpEarned };
      next.subjectCorrect  = { ...profile.subjectCorrect,  [subj]: (profile.subjectCorrect?.[subj]   || 0) + correct };
      next.subjectAnswered = { ...profile.subjectAnswered, [subj]: (profile.subjectAnswered?.[subj]  || 0) + total };
    } else {
      const bySj = {};
      sessionLog.forEach(e => {
        const s = e.subject || 'unknown';
        if (!bySj[s]) bySj[s] = { c: 0, a: 0 };
        bySj[s].a++;
        if (e.correct) bySj[s].c++;
      });
      const nSQ = { ...profile.subjectQuests }, nSX = { ...profile.subjectXP },
            nSC = { ...profile.subjectCorrect }, nSA = { ...profile.subjectAnswered };
      Object.entries(bySj).forEach(([s, { c, a }]) => {
        nSQ[s] = (nSQ[s] || 0) + 1;
        nSC[s] = (nSC[s] || 0) + c;
        nSA[s] = (nSA[s] || 0) + a;
      });
      next.subjectQuests = nSQ; next.subjectXP = nSX;
      next.subjectCorrect = nSC; next.subjectAnswered = nSA;
    }

    if (sessionConfig?.isDaily) {
      next.dailyChallenges    = (profile.dailyChallenges || 0) + 1;
      next.lastDailyChallenge = String(sessionConfig.dailySeed);
    }

    sessionLog.forEach(e => { if (e.questionId) recordResult(e.questionId, e.correct); });

    const earned = newBadges(before, next);
    next.badges  = profile.badges.concat(earned.map(b => b.id));

    updateProfile(next);
    setLastResult({ correct, total, xpEarned, sessionBestStreak, earnedBadges: earned, sessionLog });
    submitScore(next, session);
    groups.forEach(grp => updateMemberXP(grp.id, next.xp, levelFor(next.xp).name));
    playSound('complete');
    go('results', 'right');
  }

  async function handleDeleteAccount() {
    if (!session?.user) return;
    await supabase.from('scholarquest_profiles').delete().eq('user_id', session.user.id);
    await supabase.from('scholarquest_leaderboard').delete().eq('user_id', session.user.id);
    await signOut();
  }

  async function handleFlag(questionId, questionText, reason) {
    try {
      await supabase.from('scholarquest_flags').insert({
        question_id: questionId, question_text: questionText,
        reason, reported_by: session.user.id,
      });
    } catch {}
  }

  return (
    <Shell profile={profile} settings={settings}
      showProfile={screen !== 'quiz' && screen !== 'auth' && screen !== 'createProfile'}
      onLogoClick={() => go('home', 'left')}
      onProfileClick={() => go('settings', 'right')}
      onSignOut={signOut}
      onSearch={() => go('search', 'right')}
      lang={lang}>

      <div key={screen} className={screen !== 'home' ? (slideDir === 'right' ? 'slide-in-right' : 'slide-in-left') : ''}>

        {screen === 'home' && <Home profile={profile} questions={questions} bookmarks={bookmarks}
          onStartSetup={(subject) => { setPendingSubject(subject || null); go('setup'); }}
          onGoLeaderboard={() => go('leaderboard')}
          onGoBadges={() => go('badges')} onGoStats={() => go('stats')}
          onGoGroups={() => go('groups')} onGoDaily={() => go('daily')}
          onGoSearch={() => go('search')} onGoAdmin={() => go('admin')}
          onGoTopic={() => go('topic')} onGoSaved={() => go('saved')} lang={lang} />}

        {screen === 'setup' && <Setup questions={questions} initialSubject={pendingSubject} onBack={() => go('home', 'left')} onLaunch={handleLaunch} lang={lang} />}

        {screen === 'quiz' && sessionQuestions && <Quiz questions={sessionQuestions} config={sessionConfig}
          profile={profile} updateProfile={updateProfile}
          bookmarks={bookmarks} onToggleBookmark={toggleBookmark}
          playSound={playSound} vibrate={vibrate} onFlag={handleFlag}
          onQuit={() => go('home', 'left')} onFinish={handleQuizFinish} lang={lang} />}

        {screen === 'results' && lastResult && <Results result={lastResult} profile={profile}
          onPlayAgain={() => go('setup', 'right')} onGoHome={() => go('home', 'left')}
          onGoLeaderboard={() => go('leaderboard', 'right')} onReview={() => go('review', 'right')} lang={lang} />}

        {screen === 'review' && lastResult && <Review sessionLog={lastResult.sessionLog} onBack={() => go('results', 'left')} lang={lang} />}

        {screen === 'leaderboard' && <Leaderboard profile={profile} entries={entries} loading={lbLoading}
          fetchLeaderboard={fetchLeaderboard} onBack={() => go('home', 'left')} lang={lang} />}

        {screen === 'badges' && <Badges profile={profile} onBack={() => go('home', 'left')} lang={lang} />}

        {screen === 'settings' && <Settings profile={profile} settings={settings}
          onUpdate={updateSettings} onUpdateProfile={p => updateProfile(prev => ({ ...prev, ...p }))}
          onSignOut={signOut} onDeleteAccount={handleDeleteAccount}
          onClearSeen={clearSeen}
          onBack={() => go('home', 'left')} lang={lang} />}

        {screen === 'groups' && <Groups groups={groups} loading={groupsLoading} error={groupsError}
          onFetch={fetchGroups} onCreateGroup={createGroup} onJoinGroup={joinGroup}
          onFetchLeaderboard={fetchGroupLeaderboard}
          profile={profile} onBack={() => go('home', 'left')} lang={lang} />}

        {screen === 'search' && <Search questions={questions} bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark} onBack={() => go(prevScreen || 'home', 'left')} lang={lang} />}

        {screen === 'stats' && <Stats profile={profile} onBack={() => go('home', 'left')} lang={lang} />}

        {screen === 'daily' && <DailyChallenge questions={questions} profile={profile}
          onLaunch={handleLaunch} onBack={() => go('home', 'left')} lang={lang} />}

        {screen === 'topic' && <TopicQuiz questions={questions} onBack={() => go('home', 'left')} onLaunch={handleLaunch} />}

        {screen === 'saved' && (
          <Saved questions={questions} bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onLaunch={handleLaunch}
            onBack={() => go('home', 'left')} />
        )}

        {screen === 'admin' && <Admin onBack={() => go('home', 'left')} />}

      </div>
    </Shell>
  );
}

export default function App() {
  return <ErrorBoundary><AppInner /></ErrorBoundary>;
}
