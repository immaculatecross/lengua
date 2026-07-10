# Log

Append-only. One entry per session/cycle: what happened, what changed, what's next.

---

## 2026-07-10 — Scaffolded

Repo created by `mfactory-new` with artifacts, armed hooks, and CI gates. Placeholder `lint`/`typecheck`/`test` scripts fail deliberately until F-000 (toolchain) makes them real.

## 2026-07-10 — Define

Replaced stale Mora dogfood with Lengua. Wrote `PRODUCT.md`, `DECISIONS.md` (D-001…D-008), ordered `FEATURES.md` (F-000…F-007), and pinned `CONTRACTS/settings.md`. Next: GitHub repo + F-000 toolchain PR.

## 2026-07-10 — F-000 toolchain (builder)

Branch `feat/000-toolchain`: Next.js 15 app shell, ESLint, Vitest with full `src/` coverage, production build verified. D-009 landed (pronunciation findings via Realtime voice model). Gates: `npm run lint`, `typecheck`, `test`, `build` all green; coverage baseline 100%.
