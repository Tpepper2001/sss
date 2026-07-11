import { useMemo, useState } from 'react';
import MathText from '../components/MathText';
import { t } from '../i18n/translations';
import { SUBJECTS } from '../constants';

export default function Search({ questions, bookmarks, onToggleBookmark, onBack, lang }) {
  const [query, setQuery]     = useState('');
  const [subject, setSubject] = useState('all');
  const tx = k => t(lang, k);

  const results = useMemo(() => {
    if (!query.trim() && subject === 'all') return [];
    const q = query.toLowerCase().trim();
    return questions.filter(item => {
      const matchSubj = subject === 'all' || item.subject === subject;
      const matchQ    = !q || item.q.toLowerCase().includes(q) ||
        item.o.some(o => o[1].toLowerCase().includes(q));
      return matchSubj && matchQ;
    }).slice(0, 50);
  }, [query, subject, questions]);

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <button onClick={onBack} className="text-sm font-bold mb-4" style={{ color: 'var(--text-soft)' }}>← Back</button>
      <div className="card rounded-3xl shadow-lg border p-5 mb-4">
        <input autoFocus value={query} onChange={e => setQuery(e.target.value)}
          placeholder={tx('search')}
          className="w-full px-4 py-3 rounded-2xl border-2 outline-none font-semibold text-lg transition mb-3"
          style={{ borderColor: 'var(--input-border)', background: 'var(--pill-bg)', color: 'var(--text-main)' }} />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setSubject('all')}
            className={`px-3 py-1.5 rounded-xl border-2 font-bold text-xs transition
              ${subject==='all' ? 'border-[var(--violet)] text-[var(--violet)]' : 'border-[var(--input-border)]'}`}>
            All
          </button>
          {SUBJECTS.filter(s => s.key !== 'mixed').map(s => (
            <button key={s.key} onClick={() => setSubject(s.key)}
              className={`px-3 py-1.5 rounded-xl border-2 font-bold text-xs transition
                ${subject===s.key ? 'border-[var(--violet)] text-[var(--violet)]' : 'border-[var(--input-border)]'}`}>
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>

      {query.trim() === '' && subject === 'all' && (
        <p className="text-center text-sm py-8" style={{ color: 'var(--text-soft)' }}>Type above to search {questions.length.toLocaleString()} questions.</p>
      )}

      {(query.trim() || subject !== 'all') && results.length === 0 && (
        <p className="text-center text-sm py-8" style={{ color: 'var(--text-soft)' }}>{tx('noResults')}</p>
      )}

      <div className="space-y-3">
        {results.map(item => {
          const bm = bookmarks.has(item.id);
          const correct = item.o.find(o => o[2]);
          return (
            <div key={item.id} className="card rounded-2xl border p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex gap-2 flex-wrap">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full font-bold capitalize"
                    style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
                    {item.subject}
                  </span>
                  {item.label && <span className="font-mono text-[10px] px-2 py-0.5 rounded-full font-bold"
                    style={{ background: 'var(--pill-bg)', color: 'var(--text-soft)' }}>
                    {item.label}
                  </span>}
                </div>
                <button onClick={() => onToggleBookmark(item.id)}
                  className="text-lg flex-shrink-0" title={bm ? 'Remove bookmark' : 'Bookmark'}>
                  {bm ? '🔖' : '🔍'}
                </button>
              </div>
              <p className="font-semibold text-sm mb-2"><MathText text={item.q} /></p>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-soft)' }}>
                ✓ {correct ? <MathText text={correct[1]} /> : '—'}
              </div>
            </div>
          );
        })}
        {results.length === 50 && (
          <p className="text-center text-xs py-3" style={{ color: 'var(--text-soft)' }}>Showing first 50 results — refine your search for more.</p>
        )}
      </div>
    </div>
  );
}
