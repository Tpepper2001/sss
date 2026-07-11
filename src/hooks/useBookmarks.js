import { useCallback, useState } from 'react';

const KEY = 'scholarquest_bookmarks_v1';

function load() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); }
  catch { return new Set(); }
}
function save(s) {
  try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch {}
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(load);

  const toggle = useCallback((id) => {
    setBookmarks(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      save(next);
      return next;
    });
  }, []);

  const isBookmarked = useCallback((id) => bookmarks.has(id), [bookmarks]);

  return { bookmarks, toggle, isBookmarked };
}
