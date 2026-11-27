-- Run once in the Neon SQL editor on the production database.
CREATE TABLE IF NOT EXISTS public.subscribers (
  email text PRIMARY KEY CHECK (char_length(email) BETWEEN 3 AND 254),
  created_at timestamptz NOT NULL DEFAULT now()
);
