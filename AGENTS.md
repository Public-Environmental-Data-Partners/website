# Agent instructions

Guidance for any AI coding agent working in this repository. `CLAUDE.md` files
only point here. Area-specific notes live in nested files (for example
`apps/web/AGENTS.md`).

## Where changes go

Decide this before editing anything, and tell the human which option applies.

| Change | Where |
| --- | --- |
| Docs only: `docs/`, ADRs, release notes, READMEs, agent instruction files | Directly on `main` |
| Anything that can affect the build or the site: `apps/web`, `apps/studio`, dependencies, CI, config | New branch from `main`, then a PR |
| Either of the above while the main checkout has uncommitted work or another task is in progress | New git worktree, then the same rule (commit on `main` or open a PR) |

Rules that always apply:

- Do not commit until the human has reviewed and approved the change.
- Always ask before any push, to `main`, a branch, or anywhere else. Push only
  after the human says yes. Opening a PR counts as a push.
- Never mix unrelated changes into a commit. Leave the human's uncommitted work
  alone.
- Direct pushes to `main` bypass the required PR, review, and CI checks
  (`build`, `e2e`), so keep them to docs-only changes.

### Worktree setup

New worktrees do not have dependencies or env files. From the worktree root:

```bash
pnpm install
cp "<main checkout>/apps/web/.env.local" apps/web/.env.local
cp "<main checkout>/apps/studio/.env" apps/studio/.env
```

Env files are gitignored. Never print or commit their contents. Remove the
worktree (and its branch, if merged) once the work has landed, after asking.

## How to work with the human

- Ask before assuming. If a request has more than one reasonable reading
  (what, which thing, or what scope), state the ambiguity in one or two
  sentences, ask one clarifying question, and wait. A likely reading is still
  an assumption.
- Multi-step work. When a solution has more than one step, ask whether to do
  all of the steps or walk through them one at a time. Wait for the answer
  before starting.
- When a change is ready, report where it is (branch or worktree), what
  changed, and manual steps the human can use to test it.

## Repo conventions

- Monorepo managed with pnpm (`pnpm` only, from the repo root). Node and pnpm
  versions are pinned in `.nvmrc` and `package.json`.
- Apps: `apps/web` (Next.js site) and `apps/studio` (Sanity Studio).
- Commits and PR titles use Conventional Commits with a scope, for example
  `feat(web): ...`, `fix(studio): ...`, `docs(ops): ...`, `chore(deps): ...`.
  Release notes are generated from them (`cliff.toml`, `docs/ops/releases.md`).
- PRs target `main` and are squash merged. Merging to `main` deploys the site.
- Checks CI runs (`.github/workflows/ci.yml`):

  ```bash
  pnpm install --frozen-lockfile
  pnpm --filter web test
  pnpm build
  pnpm lint:all
  pnpm format:check:all
  pnpm --filter web test:e2e
  ```

## Docs

Read the relevant docs before changing an area:

- `docs/architecture/`: layout system, responsive UI, CSS, article
  components, news and updates, analytics, error monitoring
- `docs/content-terminology.md`: field and role names
- `docs/decisions/`: ADRs (dependency upgrades, testing, data catalog, and more)
- `docs/ops/`: releases, Studio environments, imports

Markdown style for files under `docs/`:

- Do not use bold (`**...**` or `__...__`). Use plain prose, headings, or
  backticks for code and identifiers.
- Do not use em dashes or en dashes. Use a colon, comma, parentheses, or a
  period instead.

## Skills

Task workflows live in `.agents/skills/<name>/SKILL.md`:

- `implement-figma-section`: build pages and sections from Figma mocks.
- `quarterly-platform-updates`: quarterly Node, pnpm, Next.js, React, and
  Sanity review.
