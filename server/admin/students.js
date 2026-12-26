// Teacher-only: every student, and one student's scores over time.
//   GET         -> { students: [{ key, name, email, phone, attempts, average, last }] }
//   GET ?key=   -> { student, attempts: [{ quiz_id, title, submitted_at, score, max_score, status, level }] }
// Google sign-ins are grouped by email; typed names are grouped by name (and phone, when given).
import { requireAdmin } from '../_lib/auth.js';
import { db } from '../_lib/supabase.js';
import { placementResult } from '../_lib/placement.js';
import { setCors } from '../_lib/quiz-util.js';

const keyOf = (a) =>
  a.student_email
    ? a.student_email.toLowerCase()
    : `name:${a.student_name.trim().toLowerCase().replace(/\s+/g, ' ')}${a.student_phone ? '|' + a.student_phone.replace(/\D/g, '') : ''}`;

const percent = (a) =>
  a.status === 'graded' && Number(a.max_score) > 0 ? (Number(a.score) / Number(a.max_score)) * 100 : null;

function summarise(list) {
  const scores = list.map(percent).filter((p) => p !== null);
  const latest = list[list.length - 1];
  return {
    key: keyOf(latest),
    name: latest.student_name,
    email: latest.student_email || null,
    phone: latest.student_phone || null,
    attempts: list.length,
    average: scores.length ? Math.round(scores.reduce((s, p) => s + p, 0) / scores.length) : null,
    last: latest.submitted_at,
  };
}

export default async function handler(req, res) {
  setCors(res, 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const admin = await requireAdmin(req, res);
  if (!admin) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const all = (await db.select('quiz_attempts', 'select=*&order=submitted_at.asc&limit=50000')) || [];
    const groups = new Map();
    for (const a of all) {
      const k = keyOf(a);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(a);
    }
    const key = req.query?.key;
    if (!key) {
      const students = [...groups.values()].map(summarise).sort((a, b) => (a.last < b.last ? 1 : -1));
      return res.status(200).json({ students });
    }
    const list = groups.get(String(key));
    if (!list) return res.status(404).json({ error: 'Student not found.' });

    const quizzes = (await db.select('quizzes', 'select=*&limit=500')) || [];
    const byId = new Map(quizzes.map((q) => [q.id, q]));
    const attempts = [];
    for (const a of list) {
      const quiz = byId.get(a.quiz_id);
      let level = null;
      if (quiz?.levels && a.status === 'graded') {
        const questions = await db.select('quiz_questions', `select=*&quiz_id=eq.${quiz.id}`);
        const answers = await db.select('quiz_answers', `select=*&attempt_id=eq.${a.id}`);
        level = placementResult(quiz.levels, questions || [], answers || []).level;
      }
      attempts.push({
        id: a.id, quiz_id: a.quiz_id, title: quiz?.title || 'Deleted test', submitted_at: a.submitted_at,
        score: a.score, max_score: a.max_score, status: a.status, percent: percent(a), level,
      });
    }
    res.status(200).json({ student: summarise(list), attempts });
  } catch (err) {
    console.error('[admin/students]', err);
    res.status(500).json({ error: 'Could not load students.' });
  }
}
