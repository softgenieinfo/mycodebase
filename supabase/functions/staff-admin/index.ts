// Supabase Edge Function: staff-admin
// Lets the owner / admins create staff logins with a password, reset passwords,
// switch people on/off and remove them. Runs with the service key on Supabase's
// servers; the browser never sees that key.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const ROLES = ['owner', 'admin', 'editor', 'sales'];
const emailOk = (e: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) && e.length <= 160;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  try {
    const url = Deno.env.get('SUPABASE_URL')!;
    const anon = Deno.env.get('SUPABASE_ANON_KEY')!;
    const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const authHeader = req.headers.get('Authorization') || '';

    // who is calling?
    const caller = createClient(url, anon, { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false } });
    const { data: { user } } = await caller.auth.getUser();
    const { data: myRole } = await caller.rpc('admin_role');
    if (!user || !['owner', 'admin'].includes(myRole)) return json({ error: 'Only the owner or an admin can manage staff.' }, 403);
    const me = (user.email || '').toLowerCase();

    const adm = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
    const body = await req.json().catch(() => ({}));
    const action = String(body.action || '');
    const email = String(body.email || '').trim().toLowerCase();

    const findUser = async (e: string) => {
      for (let page = 1; page < 50; page++) {
        const { data, error } = await adm.auth.admin.listUsers({ page, perPage: 200 });
        if (error) throw error;
        const u = data.users.find((x) => (x.email || '').toLowerCase() === e);
        if (u) return u;
        if (data.users.length < 200) return null;
      }
      return null;
    };
    const target = async () => (await adm.from('admins').select('*').eq('email', email).maybeSingle()).data;
    const log = (act: string, detail: string) => adm.from('activity_log').insert({ actor: me, action: act, entity: 'team', entity_id: email, detail });
    const guard = async () => {
      const t = await target();
      if (t && t.role === 'owner' && myRole !== 'owner') throw new Error('Only the owner can change another owner.');
      return t;
    };

    if (action === 'list') {
      const { data: team } = await adm.from('admins').select('*').order('created_at');
      const out = [];
      for (const t of team || []) {
        const u = await findUser(t.email);
        out.push({ ...t, has_login: !!u, last_sign_in_at: u?.last_sign_in_at || null, confirmed: !!u?.email_confirmed_at });
      }
      return json({ team: out });
    }

    if (!emailOk(email)) return json({ error: 'Please enter a valid email.' }, 400);

    if (action === 'create') {
      const role = String(body.role || 'editor');
      const name = String(body.name || '').slice(0, 80);
      const phone = String(body.phone || '').slice(0, 20);
      const password = String(body.password || '');
      if (!ROLES.includes(role)) return json({ error: 'Unknown role.' }, 400);
      if (role === 'owner' && myRole !== 'owner') return json({ error: 'Only the owner can create another owner.' }, 403);
      if (password.length < 8) return json({ error: 'Password must be at least 8 characters.' }, 400);
      await guard();
      let u = await findUser(email);
      if (u) {
        const { error } = await adm.auth.admin.updateUserById(u.id, { password, email_confirm: true, ban_duration: 'none', user_metadata: { name } });
        if (error) throw error;
      } else {
        const { data, error } = await adm.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { name } });
        if (error) throw error;
        u = data.user;
      }
      const { error: e2 } = await adm.from('admins').upsert({ email, name, role, phone, active: true });
      if (e2) throw e2;
      await log('insert', `${name || email} as ${role}`);
      return json({ ok: true });
    }

    if (action === 'update') {
      const t = await guard();
      if (!t) return json({ error: 'Not on the team.' }, 404);
      const role = String(body.role || t.role);
      if (!ROLES.includes(role)) return json({ error: 'Unknown role.' }, 400);
      if (role === 'owner' && myRole !== 'owner') return json({ error: 'Only the owner can make someone an owner.' }, 403);
      if (email === me && role !== myRole) return json({ error: 'You cannot change your own role.' }, 400);
      const { error } = await adm.from('admins').update({ role, name: String(body.name ?? t.name).slice(0, 80), phone: String(body.phone ?? t.phone).slice(0, 20) }).eq('email', email);
      if (error) throw error;
      await log('update', `${t.name || email} → ${role}`);
      return json({ ok: true });
    }

    if (action === 'set_password') {
      const password = String(body.password || '');
      if (password.length < 8) return json({ error: 'Password must be at least 8 characters.' }, 400);
      const t = await guard();
      if (!t) return json({ error: 'Not on the team.' }, 404);
      const u = await findUser(email);
      if (!u) {
        const { error } = await adm.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { name: t.name } });
        if (error) throw error;
      } else {
        const { error } = await adm.auth.admin.updateUserById(u.id, { password, email_confirm: true });
        if (error) throw error;
      }
      await log('update', `new password for ${t.name || email}`);
      return json({ ok: true });
    }

    if (action === 'set_active') {
      const active = !!body.active;
      if (email === me) return json({ error: 'You cannot switch yourself off.' }, 400);
      const t = await guard();
      if (!t) return json({ error: 'Not on the team.' }, 404);
      const { error } = await adm.from('admins').update({ active }).eq('email', email);
      if (error) throw error;
      const u = await findUser(email);
      if (u) await adm.auth.admin.updateUserById(u.id, { ban_duration: active ? 'none' : '876000h' });
      await log('update', `${t.name || email} ${active ? 'switched on' : 'switched off'}`);
      return json({ ok: true });
    }

    if (action === 'remove') {
      if (email === me) return json({ error: 'You cannot remove yourself.' }, 400);
      const t = await guard();
      await adm.from('admins').delete().eq('email', email);
      const u = await findUser(email);
      if (u) await adm.auth.admin.deleteUser(u.id);
      await log('delete', `${t?.name || email}`);
      return json({ ok: true });
    }

    return json({ error: 'Unknown action.' }, 400);
  } catch (e) {
    return json({ error: (e as Error).message || 'Something went wrong' }, 400);
  }
});
