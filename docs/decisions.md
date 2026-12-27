# Decisions

Where this project differs from the house playbook, or where the playbook left a choice open. All dated 2026-12-27.

| Decision                                                                                              | Why                                                                                                                                                          |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hosted on Vercel, not a static export                                                                 | The site is already online there. Vercel also runs the admin API.                                                                                            |
| Spanish stays, next to English, French and Arabic                                                     | Decided by the owner.                                                                                                                                        |
| Tailwind and Framer Motion replaced by SCSS Modules                                                   | Playbook rule. Less JavaScript, and scroll effects no longer need a script.                                                                                  |
| One project instead of separate web and API folders                                                   | One deploy on Vercel. The API is a separate Express app in `server/`, served by `pages/api/[...path].ts`, so it can move out later.                          |
| SQLite on your computer, MySQL online                                                                 | Files on Vercel are not kept between requests, so SQLite cannot be used there. The server refuses that setup.                                                |
| Two Prisma schemas                                                                                    | Prisma allows one database type per schema. `prisma/sqlite` is the source; `npm run db:sync` writes the MySQL copy and `npm run check` fails if they differ. |
| Prisma 7, not 8                                                                                       | Version 8 is a major change. Move on purpose, not during this work.                                                                                          |
| The admin edits prices, visibility and offer dates                                                    | Texts and photos exist in four languages and stay in `data/`, where they are reviewed.                                                                       |
| Prices are whole euros                                                                                | The website shows no cents, so the admin refuses them.                                                                                                       |
| A changed room price removes the comparison price                                                     | The booking-site price was only checked against the original price. A wrong comparison would mislead guests.                                                 |
| Without a database the site uses `data/`; with one that does not answer, it keeps the last good pages | Falling back to the files would show old prices or hidden rooms. A build also stops, so the version online stays.                                            |
| Public pages refresh after 5 minutes                                                                  | Pages stay fast because they are prepared in advance, and changes still appear soon.                                                                         |
| The admin is in English only                                                                          | It is for the team. Guests never see it.                                                                                                                     |
| Rate limits are counted in the database                                                               | Vercel runs several copies of the server, which share no memory.                                                                                             |
| Photos also in AVIF                                                                                   | Smaller than WebP. Browsers without AVIF get WebP.                                                                                                           |
| Styles inside the page (`inlineCss`)                                                                  | Faster first view on phones. It is an experimental Next.js option: check it at each Next.js update.                                                          |
| `'unsafe-inline'` for scripts in the content policy                                                   | Pages are prepared in advance, so scripts cannot carry a one-time code.                                                                                      |
| Demo reviews are labelled as samples, no ratings are shown                                            | Reviews must be real. Replace them in `data/reviews.ts`, then set `reviewsAreSamples` to `false`.                                                            |

## Targets not met

| Target                              | Now                                              |
| ----------------------------------- | ------------------------------------------------ |
| Lighthouse performance 95 on phones | Home 86, rooms 92 (measured on a local server)   |
| Home page JavaScript under 150 KB   | 164 KB. About 125 KB of it is React and Next.js. |
