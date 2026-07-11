import { useCallback, useEffect, useState } from 'react';

const SETTINGS_KEY = 'scholarquest_settings_v1';

const DEFAULTS = {
  lang: 'en',
  darkMode: false,
  fontSize: 'md',
  sound: true,
  haptic: true,
  notifications: false,
  repeatQuestions: true,  // when false, already-answered questions are excluded from new quizzes
};

function load() {
  try {
    const v = localStorage.getItem(SETTINGS_KEY);
    return v ? { ...DEFAULTS, ...JSON.parse(v) } : DEFAULTS;
  } catch { return DEFAULTS; }
}

function save(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch {}
}

export function useSettings() {
  const [settings, setSettings] = useState(load);

  const update = useCallback((patch) => {
    setSettings(prev => {
      const next = { ...prev, ...patch };
      save(next);
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
  }, [settings.darkMode]);

  useEffect(() => {
    document.documentElement.classList.remove('text-sm-app', 'text-md-app', 'text-lg-app');
    document.documentElement.classList.add(`text-${settings.fontSize}-app`);
  }, [settings.fontSize]);

  const playSound = useCallback((type) => {
    if (!settings.sound) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      if (type === 'correct') {
        osc.frequency.setValueAtTime(523, ctx.currentTime);
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'wrong') {
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'complete') {
        [523, 659, 784].forEach((f, i) => {
          const o2 = ctx.createOscillator();
          const g2 = ctx.createGain();
          o2.connect(g2); g2.connect(ctx.destination);
          o2.frequency.value = f;
          g2.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.12);
          g2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.25);
          o2.start(ctx.currentTime + i * 0.12);
          o2.stop(ctx.currentTime + i * 0.12 + 0.25);
        });
      }
    } catch {}
  }, [settings.sound]);

  const vibrate = useCallback((pattern) => {
    if (!settings.haptic) return;
    try { navigator.vibrate?.(pattern); } catch {}
  }, [settings.haptic]);

  return { settings, update, playSound, vibrate };
}
