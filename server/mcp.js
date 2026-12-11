// Remote MCP server (stateless Streamable HTTP) so the teacher can build quizzes from Claude.
// Auth: "Authorization: Bearer <token from /admin/quizzes>". No access to student results; no delete.
import { createHash } from 'node:crypto';
import { getBearerToken } from './_lib/auth.js';
import { db } from './_lib/supabase.js';
import { isUuid } from './_lib/quiz-util.js';
import { listQuizzes, getQuiz, saveQuiz } from './admin/quizzes.js';

const str = { type: 'string' };
const obj = (properties, required = []) => ({ type: 'object', properties, required });

const TOOLS = [
  { name: 'list_tests', description: 'List all quizzes and placement tests.', inputSchema: obj({}), annotations: { readOnlyHint: true } },
  { name: 'get_test', description: 'Get one test with its questions and correct answers.', inputSchema: obj({ id: str }, ['id']), annotations: { readOnlyHint: true } },
  {
    name: 'save_test',
    description:
      'Create a draft (omit id) or edit a test (pass id). Multiple choice only. When editing, omitted settings are kept; if "questions" is sent it REPLACES the whole list, so call get_test first and keep each question id. Order questions from easiest to hardest. Write __word__ to underline a word.',
    inputSchema: obj({
      id: str,
      title: str,
      description: str,
      time_limit_minutes: { type: ['integer', 'null'] },
      placement: { type: 'boolean', description: 'true = placement test giving a CEFR level (default for new tests)' },
      thresholds: { ...obj({ A2: { type: 'integer' }, B1: { type: 'integer' }, B2: { type: 'integer' }, C1: { type: 'integer' }, C2: { type: 'integer' } }), description: 'Minimum total % per level, strictly increasing' },
      questions: {
        type: 'array',
        items: obj(
          {
            id: str,
            prompt: str,
            options: { type: 'array', items: str, minItems: 2, maxItems: 10 },
            answer: { type: 'integer', description: 'Zero-based index of the correct option' },
            skill: { type: 'string', enum: ['grammar_vocab', 'critical', 'inference'] },
            passage: str,
            points: { type: 'number' },
            explanation: str,
          },
          ['prompt', 'options', 'answer']
        ),
      },
    }),
  },
  { name: 'set_published', description: 'Open (true) or close (false) a test for students. Ask the user before publishing.', inputSchema: obj({ id: str, published: { type: 'boolean' } }, ['id', 'published']) },
];

const summary = (q) => ({ id: q.id, title: q.title, published: q.is_published, placement: !!q.levels, link_path: `/quiz/take?c=${q.code}` });

async function load(id) {
  const data = isUuid(id) ? await getQuiz(id) : null;
  if (!data) throw new Error('Test not found.');
  return data;
}

function toRow(q, old) {
  // Questions the tool cannot express (essay, true/false, multi) are kept as they are.
  if (old && old.type !== 'single') return old;
  const options = (q.options || []).map((text, i) => {
    const prev = old?.options?.find((o) => o.text === text);
    return { id: prev?.id || `m${Date.now().toString(36)}${i}`, text };
  });
  return { ...old, ...q, type: 'single', options, correct: options[q.answer]?.id };
}

async function saveTest(a) {
  const current = a.id ? await load(a.id) : null;
  const quiz = current ? { ...current.quiz } : { identity_mode: 'name_only', reveal: 'none' };
  for (const k of ['title', 'description', 'time_limit_minutes']) if (a[k] !== undefined) quiz[k] = a[k];
  const placement = a.placement ?? (current ? !!quiz.levels : true);
  quiz.levels = placement ? a.thresholds || quiz.levels || {} : null;

  let questions = current?.questions || [];
  if (a.questions) {
    const byId = new Map(questions.map((q) => [q.id, q]));
    const next = a.questions.map((q) => toRow(q, byId.get(q.id)));
    const kept = new Set(next.map((q) => q.id));
    if (current && questions.some((q) => !kept.has(q.id))) {
      const attempts = await db.select('quiz_attempts', `select=id&quiz_id=eq.${a.id}&limit=1`);
      if (attempts?.length) throw new Error('Students have already taken this test, so questions cannot be removed from here. Keep every question id, or use the website.');
    }
    questions = next;
  }
  const out = await saveQuiz({ quiz, questions }, { email: 'claude-connector' });
  if (out.error) throw new Error(out.error);
  return { ...summary(out.data.quiz), question_count: out.data.questions.length };
}

async function callTool(name, a = {}) {
  if (name === 'list_tests') return (await listQuizzes()).map((q) => ({ ...summary(q), questions: q.question_count }));
  if (name === 'get_test') {
    const { quiz, questions } = await load(a.id);
    return {
      ...summary(quiz),
      description: quiz.description,
      time_limit_minutes: quiz.time_limit_minutes,
      thresholds: quiz.levels,
      questions: questions.map((q) => ({
        id: q.id,
        type: q.type,
        prompt: q.prompt,
        options: q.options?.map((o) => o.text),
        answer: q.type === 'single' ? q.options.findIndex((o) => o.id === q.correct) : undefined,
        skill: q.skill || undefined,
        passage: q.passage || undefined,
        points: Number(q.points),
        explanation: q.explanation || undefined,
      })),
    };
  }
  if (name === 'save_test') return saveTest(a);
  if (name === 'set_published') {
    await load(a.id);
    await db.update('quizzes', `id=eq.${a.id}`, { is_published: a.published === true, updated_at: new Date().toISOString() });
    return summary((await load(a.id)).quiz);
  }
  throw new Error('Unknown tool.');
}

async function authorised(req) {
  const token = getBearerToken(req);
  if (!token) return false;
  const hash = createHash('sha256').update(token).digest('hex');
  return !!(await db.select('mcp_tokens', `select=id&token_hash=eq.${hash}&limit=1`))?.length;
}

export default async function handler(req, res) {
  try {
    if (!(await authorised(req))) return res.status(401).json({ error: 'Invalid or missing token.' });
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const { id, method, params } = req.body || {};
    if (id === undefined) return res.status(202).end();
    const reply = (result) => res.status(200).json({ jsonrpc: '2.0', id, result });

    if (method === 'initialize') {
      return reply({ protocolVersion: params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'mr-amr-tests', version: '1.0.0' } });
    }
    if (method === 'ping') return reply({});
    if (method === 'tools/list') return reply({ tools: TOOLS });
    if (method === 'tools/call') {
      try {
        const out = await callTool(params?.name, params?.arguments);
        return reply({ content: [{ type: 'text', text: JSON.stringify(out) }] });
      } catch (err) {
        console.error('[mcp]', err);
        const text = String(err.message).startsWith('Supabase') ? 'Database error.' : err.message;
        return reply({ isError: true, content: [{ type: 'text', text }] });
      }
    }
    res.status(200).json({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } });
  } catch (err) {
    console.error('[mcp]', err);
    res.status(500).json({ error: 'Server error.' });
  }
}
