import { createClient } from '@supabase/supabase-js';

const GROQ_API_KEY   = process.env.GROQ_API_KEY;
const SUPABASE_URL   = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY   = process.env.VITE_SUPABASE_ANON_KEY;

const SYSTEM_PROMPT =
  'You are an expert Nigerian secondary school tutor specialising in WAEC and JAMB ' +
  'examination preparation. When given a multiple-choice question and its correct answer, ' +
  'write a clear, concise explanation (3-4 sentences) suitable for a Nigerian SS3 student. ' +
  'Explain WHY the correct answer is right. Use simple English. ' +
  'Output only the explanation text, nothing else, no markdown, no preamble.';

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { questionId, question, options, subject } = req.body || {};

  if (!question || !options || !subject) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const supabase = SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

  // 1. Check Supabase cache first — if already explained, return immediately
  if (supabase && questionId) {
    try {
      const { data } = await supabase
        .from('scholarquest_explanations')
        .select('explanation')
        .eq('question_id', questionId)
        .maybeSingle();
      if (data?.explanation) {
        return res.status(200).json({ explanation: data.explanation, cached: true });
      }
    } catch {}
  }

  // 2. Not cached — call Groq
  if (!GROQ_API_KEY) {
    return res.status(500).json({ error: 'Groq API key not configured on server.' });
  }

  const correctOption = options.find(o => o[2]);
  if (!correctOption) {
    return res.status(400).json({ error: 'No correct option found.' });
  }

  const optsText = options
    .map(o => `${o[0].toUpperCase()}. ${o[1]}${o[2] ? ' (CORRECT)' : ''}`)
    .join('\n');

  const userPrompt =
    `Subject: ${subject.toUpperCase()}\n\n` +
    `Question: ${question}\n\n` +
    `Options:\n${optsText}\n\n` +
    `Correct answer: ${correctOption[1]}\n\n` +
    `Explain why this is the correct answer:`;

  let explanation = '';
  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user',   content: userPrompt },
        ],
        max_tokens: 250,
        temperature: 0.3,
      }),
    });

    if (!groqRes.ok) {
      const err = await groqRes.json().catch(() => ({}));
      throw new Error(err?.error?.message || `Groq returned ${groqRes.status}`);
    }

    const groqData = await groqRes.json();
    explanation = groqData?.choices?.[0]?.message?.content?.trim() || '';
  } catch (e) {
    return res.status(502).json({ error: `Could not generate explanation: ${e.message}` });
  }

  // 3. Save to Supabase cache so future students get it for free
  if (supabase && questionId && explanation) {
    try {
      await supabase.from('scholarquest_explanations').upsert(
        { question_id: questionId, explanation, subject, created_at: new Date().toISOString() },
        { onConflict: 'question_id' }
      );
    } catch {}
  }

  return res.status(200).json({ explanation, cached: false });
}
