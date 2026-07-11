import { useCallback, useState } from 'react';

const SRS_KEY  = 'scholarquest_srs_v1';
const SEEN_KEY = 'scholarquest_seen_v1';

function loadMap(key) {
  try { return JSON.parse(localStorage.getItem(key) || '{}'); }
  catch { return {}; }
}
function loadSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); }
  catch { return new Set(); }
}
function saveMap(key, m) {
  try { localStorage.setItem(key, JSON.stringify(m)); } catch {}
}
function saveSet(key, s) {
  try { localStorage.setItem(key, JSON.stringify([...s])); } catch {}
}

export function useSpacedRep() {
  const [wrongMap, setWrongMap] = useState(() => loadMap(SRS_KEY));
  const [seenIds, setSeenIds]   = useState(() => loadSet(SEEN_KEY));

  const recordResult = useCallback((id, correct) => {
    setSeenIds(prev => {
      const next = new Set(prev);
      next.add(id);
      saveSet(SEEN_KEY, next);
      return next;
    });
    setWrongMap(prev => {
      const next = { ...prev };
      if (correct) {
        if (next[id]) { next[id] = Math.max(0, next[id] - 1); if (!next[id]) delete next[id]; }
      } else {
        next[id] = Math.min((next[id] || 0) + 1, 4);
      }
      saveMap(SRS_KEY, next);
      return next;
    });
  }, []);

  const getWeightedPool = useCallback((questions) => {
    const pool = [];
    for (const q of questions) {
      pool.push(q);
      const extra = wrongMap[q.id] || 0;
      for (let i = 0; i < extra; i++) pool.push(q);
    }
    return pool;
  }, [wrongMap]);

  const filterUnseen = useCallback((questions) => {
    const unseen = questions.filter(q => !seenIds.has(q.id));
    return unseen.length > 0 ? unseen : questions;
  }, [seenIds]);

  const clearSeen = useCallback(() => {
    setSeenIds(new Set());
    saveSet(SEEN_KEY, new Set());
  }, []);

  return { wrongMap, seenIds, recordResult, getWeightedPool, filterUnseen, clearSeen };
}
