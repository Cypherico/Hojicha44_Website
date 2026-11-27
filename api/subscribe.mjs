import { createSignupHandler } from '../lib/signup.mjs';

let sql;
export default createSignupHandler(async email => {
  if (!process.env.DATABASE_URL) throw new Error('Database not configured');
  if (!sql) {
    const { neon } = await import('@neondatabase/serverless');
    sql = neon(process.env.DATABASE_URL);
  }
  await sql`INSERT INTO public.subscribers (email) VALUES (${email}) ON CONFLICT (email) DO NOTHING`;
});
