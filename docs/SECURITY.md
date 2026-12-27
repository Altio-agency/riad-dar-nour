# Security

## How the admin is protected

- Passwords are stored with argon2id. The minimum is 12 characters.
- Five wrong attempts lock an account for 15 minutes. The answer is the same for a wrong password, an unknown email, a wrong code and a locked account.
- Two-step sign-in with an authenticator app. Each code works once. Its key is encrypted in the database.
- The session cookie cannot be read by scripts, is sent only to this site and only over HTTPS. The database holds only its hash. A session ends after 2 quiet hours, or after 12 hours.
- Every change needs a CSRF token and must come from an address in `SITE_ORIGINS`.
- The server checks the role on every request. Staff see enquiries only. Owners see everything.
- Every important action is written to the history. IP addresses are stored only as keyed hashes.
- The server does not start online with a weak `SESSION_SECRET`.

## Limits for one address

| What              | Limit            |
| ----------------- | ---------------- |
| Sign-in, password | 20 in 15 minutes |
| Enquiry form      | 12 an hour       |
| Public reading    | 120 a minute     |
| Admin             | 600 a minute     |
| Everything        | 400 a minute     |
| Size of a request | 100 KB           |

## When something goes wrong

- **Lost password or phone:** `npm run setup -- owner@example.com --reset`, with the right `DATABASE_URL` in `.env`. It writes a new first password, turns two-step sign-in off and ends all sessions of that person.
- **Leaked `SESSION_SECRET`:** set a new one and deploy. Two-step keys can then no longer be read: reset each account that uses them. Also delete the rows of the `Session` table.
- **Somebody leaves the team:** delete the account under Team. Their sessions end at once.

## What you still have to do

- Decide how long you keep enquiries, write it on the privacy page, and delete old ones. Nothing is deleted automatically.
- Set up backups of the database at your provider, and test one.
- Have a lawyer check the legal pages.

## Report a problem

Write to the address on the contact page. Please do not publish the problem before it is solved.
