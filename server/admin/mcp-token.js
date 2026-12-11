// Teacher-only: POST creates a new connector token (replacing the old one), DELETE revokes it.
import { createHash, randomBytes } from 'node:crypto';
import { requireAdmin } from '../_lib/auth.js';
import { db } from '../_lib/supabase.js';

export default async function handler(req, res) {
  const admin = await requireAdmin(req, res);
  if (!admin) return;
  try {
    if (req.method === 'DELETE') {
      await db.delete('mcp_tokens', 'id=eq.1');
      return res.status(200).json({ ok: true });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const token = 'amr_' + randomBytes(32).toString('hex');
    const token_hash = createHash('sha256').update(token).digest('hex');
    await db.upsert('mcp_tokens', [{ id: 1, token_hash, created_by: admin.email, created_at: new Date().toISOString() }], 'id');
    res.status(200).json({ token });
  } catch (err) {
    console.error('[admin/mcp-token]', err);
    res.status(500).json({ error: 'Could not update the token.' });
  }
}
