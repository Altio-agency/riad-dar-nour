# Testing

| Command                 | What it checks                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `npm run check`         | Types, code rules, format, translations, leaked secrets, database copies, unit and API tests (80% coverage or more) |
| `npm run build`         | The production build                                                                                                |
| `npm run test:e2e`      | A real browser, desktop and phone: every page in every language, accessibility, forms, the admin. Build first.      |
| `npm run audit:prod`    | Known security problems in the packages                                                                             |
| `npm run check:all`     | All of the above                                                                                                    |
| `npm run check:release` | No example contact details left. It fails until you enter your own.                                                 |

The API tests use a temporary SQLite database. The browser tests use `.next/e2e.db`. Neither sends mail or touches your real database.

`tests/api/access.test.ts` walks through every API address. A new address is tested automatically: without a sign-in, as staff, without the CSRF token and from another site.

**Not covered:** the tests run on SQLite, not on a real MySQL server. Before launch, try the admin once on your hosted database.

**Windows:** if the unit tests stop with `reading 'config'`, open the folder with a capital drive letter (`D:\`, not `d:\`).
