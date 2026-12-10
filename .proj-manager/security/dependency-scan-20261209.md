# Dependency security scan — 2026-12-09

- Initial `npm ci` / `npm audit`: 18 advisories (2 critical, 8 high, 8 moderate).
- Applied `npm audit fix`, then upgraded `next` and `eslint-config-next` together to `16.5.1` to resolve remaining Next.js advisories.
- Final `npm audit --json`: 0 vulnerabilities (0 critical, 0 high, 0 moderate, 0 low).
- Production static publish verification completed for GitHub Pages (`BASE_PATH=/heyids200`) and the custom domain (`SITE_URL=https://heyids.com.tw`) with `SKIP_PUSH=1`; each generated 9 pages and saved a local SQLite backup.
- Full `npm run lint` currently scans generated `_site` artifacts and reports thousands of generated-file warnings plus pre-existing admin UI errors in `AdminClient.tsx`, `CalcEditor.tsx`, and `PageBuilder.tsx`. Focused lint for modified UI files passed before the dependency upgrade; the production build and static publish succeeded after the upgrade.
