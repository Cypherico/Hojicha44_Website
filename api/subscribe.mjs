// Self-contained signup function: no local helper needed at runtime.
const success = 'You’re on the list. Thanks for signing up!';
const unavailable = 'Signup is unavailable right now. Please try again later.';

export function createSignupHandler(save) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    const reply = (status, ok, message) => res.status(status).json({ ok, message });
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return reply(405, false, 'Method not allowed.');
    }
    // Discourage cross-site browser submissions; not a substitute for rate limiting.
    if (req.headers.origin) {
      try {
        const origin = new URL(req.headers.origin);
        if (origin.host !== req.headers.host || !['http:', 'https:'].includes(origin.protocol)) {
          return reply(403, false, 'Request not allowed.');
        }
      } catch { return reply(403, false, 'Request not allowed.'); }
    }
    if (Number(req.headers['content-length'] || 0) > 4096) return reply(413, false, 'Request too large.');
    const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (type !== 'application/x-www-form-urlencoded') return reply(415, false, 'Unsupported request.');
    let body = req.body;
    if (Buffer.isBuffer(body)) body = body.toString('utf8');
    if (typeof body === 'string') {
      if (Buffer.byteLength(body) > 4096) return reply(413, false, 'Request too large.');
      body = Object.fromEntries(new URLSearchParams(body));
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400, false, 'Invalid request.');
    if (body['bot-field']) return reply(200, true, success);
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, false, 'Please enter a valid email address.');
    try {
      // Identical success for a new or existing address to avoid exposing membership.
      await save(email);
      return reply(200, true, success);
    } catch {
      // Do not log addresses, connection strings, or database error contents.
      return reply(503, false, unavailable);
    }
  };
}


let sql;
export default createSignupHandler(async email => {
  if (!process.env.DATABASE_URL) throw new Error('Database not configured');
  if (!sql) {
    const { neon } = await import('@neondatabase/serverless');
    sql = neon(process.env.DATABASE_URL);
  }
  await sql`INSERT INTO public.subscribers (email) VALUES (${email}) ON CONFLICT (email) DO NOTHING`;
});
