# Put the site online (Vercel)

1. Get a MySQL database from a provider that allows encrypted connections from the internet.
2. On your computer, put its address in `.env` as `DATABASE_URL`, then run `npm run setup -- your@email.com`. It creates the tables and your account, and writes the first password to `first-login.txt`.
3. In Vercel, open Settings → Environment Variables and add:

   | Name                   | Value                                                                                     |
   | ---------------------- | ----------------------------------------------------------------------------------------- |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com`                                                                 |
   | `DATABASE_URL`         | The same MySQL address                                                                    |
   | `SESSION_SECRET`       | The value from your `.env`                                                                |
   | `SITE_ORIGINS`         | `https://your-domain.com` (with and without `www`, separated by a comma, if you use both) |
   | `RESEND_API_KEY`       | Optional: key from resend.com, to get enquiries by email                                  |
   | `MAIL_FROM`, `MAIL_TO` | Optional: sender (a domain checked at Resend) and your own address                        |

4. Put your real contact details in `config/site.config.ts`, set `demo` to `false`, and run `npm run check:release`.
5. Deploy. The form uses the admin only if `DATABASE_URL` was set **before** the build. The build stops if the database does not answer or has no tables.
6. Sign in at `/admin`, choose a password, turn on two-step sign-in, delete `first-login.txt`.
7. Send yourself a test enquiry.

Without steps 1 to 3 the website still works, but `/admin` cannot be used.

**After an update that changes the database:** run `npm run db:migrate` with the hosted `DATABASE_URL` before you deploy.

**Go back:** in Vercel, open Deployments, choose the last good one and press Promote.
