# archmap-demo

> A sample project showing how [archmap](https://github.com/matiasxth/archmap) gives AI agents architectural context.

## The problem

AI coding agents (Claude, Codex, Cursor) don't understand your codebase architecture. They see files and functions, but not module boundaries, dependency rules, or implicit contracts. They break things because they don't know which patterns to respect.

## The solution

```bash
npx archmap init
```

One command. archmap scans your project and generates a machine-readable architecture map that any AI agent can consume.

## This demo project

A small TypeScript API with 5 modules:

```
src/
  api/        → HTTP routes (depends on auth, services)
  auth/       → Authentication (depends on db, utils)
  db/         → Database layer (depends on utils)
  services/   → Business logic (depends on auth, db)
  utils/      → Shared utilities (no dependencies)
```

## What archmap detects

After running `npx archmap init`, archmap generated:

### Modules and dependencies

| Module | Exports | Internal Deps | Layer |
|--------|---------|---------------|-------|
| `src/api` | 2 | auth, services | 1 (outermost) |
| `src/services` | 1 | auth, db | 2 |
| `src/auth` | 6 | db, utils | 3 (core) |
| `src/db` | 3 | utils | 3 (core) |
| `src/utils` | 2 | none | 3 (core) |

### Conventions detected

- `api → auth` is one-directional (api imports auth, auth does NOT import api)
- `api` imports from 2/4 modules but NOT from `db` — selective absence suggesting intentional boundary
- `auth` is a stable core module (3 dependents)

### For AI agents

The generated `.archmap/SUMMARY.md` tells agents:

1. **Which module they're working in** and what it exports
2. **What conventions to follow** (directional dependencies, naming patterns)
3. **What they must NOT do** (violate boundaries, introduce reverse deps)
4. **What files change together** (implicit contracts from git history)

## Try it

```bash
# Clone this repo
git clone https://github.com/matiasxth/archmap-demo

# Run archmap
npx archmap init

# See the results
cat .archmap/SUMMARY.md

# View interactively
npx archmap show

# List rules by tier
npx archmap rules
```

## Before archmap

> Agent: "I need to add a feature to the user service..."
> *Agent imports directly from db, bypasses auth, creates circular dependency*

## After archmap

> Agent reads SUMMARY.md:
> - "src/services depends on src/auth and src/db"
> - "src/api → src/auth is one-directional — do NOT introduce reverse dependency"
> - "src/auth is a stable core (3 dependents) — changes ripple widely"
>
> Agent follows the architecture. No breakage.

## Learn more

- [archmap on npm](https://www.npmjs.com/package/archmap)
- [archmap on GitHub](https://github.com/matiasxth/archmap)
