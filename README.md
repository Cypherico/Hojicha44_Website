# Cypherico — V2.28, Vercel + PostgreSQL

V2.28 builds on V2.27 with serif display headings, refined tracking, and harmonised supporting typography. The supplied Actuation logo and favicon are unchanged. All animation and rendering scripts are unchanged. The signup form now posts to a Vercel Node.js function, which inserts a normalized email and database-generated signup timestamp into a private Neon Postgres table. No mail is sent, no newsletter provider is used, and no IP address is stored by the application. Hosting providers may separately retain request logs. The database survives redeployments.

## Deploy

1. Extract this ZIP. Create a separate GitHub repository (private if desired) and commit the entire extracted folder, including `api`, `lib`, `db`, `public`, `package.json`, and `vercel.json`. Do not commit credentials. `public` is the website output, not the project root for Vercel.
2. Import that repository at https://vercel.com/new. Use framework preset Other, project root the extracted repository root, output directory `public` (configured in `vercel.json`), and the default dependency install. The build command downloads the Switzer webfont. Deploy; until the database is configured, signups return an error, not a fake success.
3. In the Vercel dashboard, install/connect Neon via https://vercel.com/marketplace/neon and select this project and production environment. Choose a nearby region if available. Confirm `DATABASE_URL` is present in project Settings > Environment Variables. If connecting manually, paste the Neon connection string as `DATABASE_URL` (server-side only). Never put it in public JavaScript or GitHub. Use a separate database/branch for previews if enabling preview signups.
4. Open the Neon SQL Editor for the production database, paste and execute `db/schema.sql`. This is a one-time schema initialization. Do not skip it.
5. Redeploy the Vercel project to activate the environment variable. Open your deployed site, scroll to Coming soon, and submit an email you control. Verify it appears in Neon Tables > subscribers, or run `SELECT email, created_at FROM public.subscribers ORDER BY created_at DESC;` in the SQL editor. Submit it twice; only one row should exist. Delete the test address when finished.

## Manage and export

Use the authenticated Neon dashboard to view the table; use its table/SQL editor export if available or a PostgreSQL client with CSV export. For instance, in `psql` connected privately to your database run `\copy (SELECT email, created_at FROM public.subscribers ORDER BY created_at DESC) TO 'subscribers.csv' CSV HEADER` (client-side export). Keep the export private. No public read/list endpoint is provided.

## Production notes

- No confirmation emails or mailing-list system: addresses are not verified. Before sending announcements later, implement unsubscribe handling, consent management and appropriate privacy disclosures. Use the list only for the development/release updates described on the form.
- Basic validation, same-origin checking, a honeypot, and unique constraint are included. These do not stop determined automated submissions. Configure a Vercel Firewall rate-limit rule for POST `/api/subscribe` where available, or add CAPTCHA/rate limiting before a public launch. No IP address is persisted by this app.
- For stronger least privilege, use a database role limited to inserting into the subscribers table (and the column access needed by the conflict constraint). Keep database admin credentials separate. Enable access controls and protect your Vercel and Neon accounts.
- `npm install` then `npm test` runs the local request-handler tests with simulated storage. Actual Neon/Vercel integration needs a real account and database and was not tested here.
- The Vercel package supersedes earlier Netlify deployment instructions in `WEBSITE-HISTORY.txt`. All animation assets are carried forward from the earlier build. `QA.txt` documents the prior visual tests; this release does not claim new visual testing.

## V2.27 deployment note

The supplied V2.26 ZIP did not contain the earlier self-contained signup hotfix or an Analytics script. V2.27 restores that hotfix and includes the standard Vercel HTML Analytics route `/_vercel/insights/script.js`. If your live project uses a unique Analytics path, keep that exact path instead. No database migration is required. If your live backend already works, you may leave it untouched and apply only the three new SVG assets and branding edits to `public/index.html`.

### Website fonts

Nimbus Sans and IBM Plex Mono are included in `public/assets/fonts/`.
Vercel runs `sh scripts/bundle-fonts.sh` to download Switzer directly from [Fontshare](https://www.fontshare.com/fonts/switzer) and serve it with the site. The font stays out of Git. Run the same command from the repository root to bundle Switzer for a local preview. Without the file, body copy falls back to Nimbus Sans.
