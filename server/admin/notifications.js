// In-app notifications, built from test submissions. Each admin has their own "read up to" time.
//   GET         -> { items: [newest 20], unread, pending }
//   POST {upTo} -> mark everything up to that time as read
import { requireAdmin } from '../_lib/auth.js';
import { db } from '../_lib/supabase.js';

export default async function handler(req, res) {
  const admin = await requireAdmin(req, res);
  if (!admin) return;
  const mine = `email=eq.${encodeURIComponent(admin.email.toLowerCase())}`;
  try {
    if (req.method === 'POST') {
      const t = Date.parse(req.body?.upTo);
      if (!Number.isFinite(t)) return res.status(400).json({ error: 'Bad request.' });
      await db.update('admin_emails', mine, { notifications_seen_at: new Date(Math.min(t, Date.now())).toISOString() });
      return res.status(200).json({ ok: true });
    }
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

    const [me, attempts, waiting] = await Promise.all([
      db.select('admin_emails', `select=*&${mine}&limit=1`),
      db.select('quiz_attempts', 'select=id,quiz_id,student_name,score,max_score,status,submitted_at&order=submitted_at.desc&limit=100'),
      db.select('quiz_attempts', 'select=id&status=eq.pending&limit=10000'),
    ]);
    const seen = Date.parse(me?.[0]?.notifications_seen_at) || 0;
    const isNew = (a) => Date.parse(a.submitted_at) > seen;
    const latest = (attempts || []).slice(0, 20);
    const ids = [...new Set(latest.map((a) => a.quiz_id))];
    const quizzes = ids.length ? await db.select('quizzes', `select=id,title&id=in.(${ids.join(',')})`) : [];
    const titles = new Map((quizzes || []).map((q) => [q.id, q.title]));
    res.status(200).json({
      unread: (attempts || []).filter(isNew).length,
      pending: (waiting || []).length,
      items: latest.map((a) => ({
        id: a.id, quiz_id: a.quiz_id, title: titles.get(a.quiz_id) || 'a test', name: a.student_name,
        score: a.score, max_score: a.max_score, status: a.status, submitted_at: a.submitted_at, unread: isNew(a),
      })),
    });
  } catch (err) {
    console.error('[admin/notifications]', err);
    res.status(500).json({ error: 'Could not load notifications.' });
  }
}
