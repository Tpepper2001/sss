import { t } from '../i18n/translations';

export default function Shell({ profile, showProfile=true, settings={}, onLogoClick, onProfileClick, onSignOut, onSearch, children, lang='en' }) {
  const tx = k => t(lang, k);
  const dark = settings?.darkMode;

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 pb-16">
      <div className="bg-orb floaty" style={{width:280,height:280,background:'var(--gold)',top:-60,left:-60}} />
      <div className="bg-orb floaty" style={{width:220,height:220,background:'var(--violet)',top:200,right:-80,animationDelay:'1s'}} />
      <div className="bg-orb floaty" style={{width:180,height:180,background:'var(--mint)',bottom:0,left:'10%',animationDelay:'2s'}} />

      <header className="pt-6 pb-4 flex items-center justify-between relative gap-3">
        <div className="flex items-center gap-2 cursor-pointer flex-shrink-0" onClick={onLogoClick}>
          <div className="text-3xl">🧪</div>
          <div>
            <div className="font-display font-extrabold text-xl sm:text-2xl leading-none" style={{color:'var(--text-main)'}}>{tx('appName')}</div>
            <div className="text-[10px] font-bold tracking-wide hidden sm:block" style={{color:'var(--text-soft)'}}>{tx('appSub')}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {onSearch && (
            <button onClick={onSearch} className="w-9 h-9 flex items-center justify-center rounded-xl border-2 font-bold text-sm transition"
              style={{borderColor:'var(--input-border)',background:'var(--card-bg)',color:'var(--text-main)'}}>🔍</button>
          )}
          {showProfile && profile?.name && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-2xl shadow-sm border cursor-pointer"
                style={{background:'var(--card-bg)',borderColor:'var(--card-border)'}}
                onClick={onProfileClick}>
                <span className="text-xl">{profile.avatar}</span>
                <div className="text-left leading-tight hidden sm:block">
                  <div className="font-display font-bold text-sm" style={{color:'var(--text-main)'}}>{profile.name}</div>
                  <div className="font-mono text-[10px] font-bold text-[var(--gold-deep)]">{profile.xp} XP</div>
                </div>
              </div>
              <button onClick={onSignOut} className="text-[11px] font-bold px-2 py-2"
                style={{color:'var(--text-soft)'}}>
                {tx('signOut')}
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="relative">{children}</main>
    </div>
  );
}
