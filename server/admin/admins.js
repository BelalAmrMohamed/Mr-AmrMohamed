// Admin management. Every admin can see the list; only owners can change it.
//   GET            -> { admins: [...], me, canManage }
//   POST {email, label}
//   DELETE ?email=
import { requireAdmin } from '../_lib/auth.js';
import { db } from '../_lib/supabase.js';

const byEmail = (email) => `email=eq.${encodeURIComponent(email)}`;

export default async function handler(req, res) {
  const admin = await requireAdmin(req, res);
  if (!admin) return;
  const me = admin.email.toLowerCase();
  try {
    const admins = (await db.select('admin_emails', 'select=*&order=added_at.asc')) || [];
    const canManage = !!admins.find((a) => a.email === me)?.is_owner;

    if (req.method === 'GET') {
      return res.status(200).json({
        me,
        canManage,
        admins: admins.map((a) => ({ email: a.email, label: a.label, added_at: a.added_at, added_by: a.added_by || null, is_owner: !!a.is_owner })),
      });
    }
    if (req.method !== 'POST' && req.method !== 'DELETE') return res.status(405).json({ error: 'Method not allowed' });
    if (!canManage) return res.status(403).json({ error: 'Only an owner can add or remove admins.' });

    if (req.method === 'POST') {
      const email = String(req.body?.email || '').trim().toLowerCase();
      if (email.length > 254 || !/^[^\s@,()]+@[^\s@,()]+\.[^\s@,()]+$/.test(email)) {
        return res.status(400).json({ error: 'Enter a valid email address.' });
      }
      if (admins.some((a) => a.email === email)) return res.status(409).json({ error: 'That email is already an admin.' });
      const label = String(req.body?.label || '').trim().slice(0, 80) || null;
      await db.insert('admin_emails', [{ email, label, added_by: me, is_owner: false, added_at: new Date().toISOString(), notifications_seen_at: new Date().toISOString() }]);
      return res.status(200).json({ ok: true });
    }

    const email = String(req.query?.email || '').toLowerCase();
    const target = admins.find((a) => a.email === email);
    if (!target) return res.status(404).json({ error: 'That admin was not found.' });
    if (email === me) return res.status(400).json({ error: 'You cannot remove yourself.' });
    if (target.is_owner) return res.status(400).json({ error: 'An owner cannot be removed here.' });
    // Also revoke the Claude connector token if this person created it, before removing them.
    await db.delete('mcp_tokens', `created_by=ilike.${encodeURIComponent(email.replace(/[\\%_]/g, '\\$&'))}`);
    await db.delete('admin_emails', byEmail(email));
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[admin/admins]', err);
    res.status(500).json({ error: 'Could not update the admins.' });
  }
}
