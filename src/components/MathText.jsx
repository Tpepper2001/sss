import katex from 'katex';
import 'katex/dist/katex.min.css';

function renderSegment(text, key) {
  // Render any remaining <sup>, <sub>, <u> inline HTML tags
  if (!/<(?:sup|sub|u)>/i.test(text)) return <span key={key}>{text}</span>;

  const parts = [];
  let remaining = text;
  let i = 0;

  while (remaining.length > 0) {
    const supOpen  = remaining.search(/<sup>/i);
    const subOpen  = remaining.search(/<sub>/i);
    const uOpen    = remaining.search(/<u>/i);

    const first = Math.min(
      supOpen  >= 0 ? supOpen  : Infinity,
      subOpen  >= 0 ? subOpen  : Infinity,
      uOpen    >= 0 ? uOpen    : Infinity,
    );

    if (first === Infinity) {
      parts.push(<span key={i++}>{remaining}</span>);
      break;
    }

    if (first > 0) {
      parts.push(<span key={i++}>{remaining.slice(0, first)}</span>);
      remaining = remaining.slice(first);
    }

    if (remaining.match(/^<sup>/i)) {
      const close = remaining.search(/<\/sup>/i);
      if (close < 0) { parts.push(<span key={i++}>{remaining}</span>); break; }
      parts.push(<sup key={i++}>{remaining.slice(5, close)}</sup>);
      remaining = remaining.slice(close + 6);
    } else if (remaining.match(/^<sub>/i)) {
      const close = remaining.search(/<\/sub>/i);
      if (close < 0) { parts.push(<span key={i++}>{remaining}</span>); break; }
      parts.push(<sub key={i++}>{remaining.slice(5, close)}</sub>);
      remaining = remaining.slice(close + 6);
    } else if (remaining.match(/^<u>/i)) {
      const close = remaining.search(/<\/u>/i);
      if (close < 0) { parts.push(<span key={i++}>{remaining}</span>); break; }
      parts.push(<u key={i++}>{remaining.slice(3, close)}</u>);
      remaining = remaining.slice(close + 4);
    } else {
      parts.push(<span key={i++}>{remaining[0]}</span>);
      remaining = remaining.slice(1);
    }
  }
  return <span key={key}>{parts}</span>;
}

export default function MathText({ text }) {
  if (!text) return null;

  // Split on LaTeX delimiters \(...\) and \[...\]
  const parts = text.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g);

  return (
    <>
      {parts.map((part, i) => {
        const inlineMath   = part.match(/^\\\(([\s\S]*)\\\)$/);
        const displayMath  = part.match(/^\\\[([\s\S]*)\\\]$/);
        if (inlineMath || displayMath) {
          const latex   = (inlineMath || displayMath)[1];
          const display = !!displayMath;
          try {
            const html = katex.renderToString(latex, { throwOnError: false, displayMode: display });
            return <span key={i} dangerouslySetInnerHTML={{ __html: html }} />;
          } catch {
            return <span key={i}>{part}</span>;
          }
        }
        return renderSegment(part, i);
      })}
    </>
  );
}
