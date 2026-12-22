# jazicorn.dev Project Instructions

## Purpose

This file is the top-level router for AI-assisted work on **`jazicorn.dev`** — Jasmine Anderson's (**Jazicorn**) personal developer portfolio website.

This repository is starting fresh from a clean slate with no carried-over design decisions from earlier iterations or other projects. Detailed universal guidelines live under `.codex/`. Do not duplicate detailed rules here when an authoritative document already exists.

Before making changes:

1. determine the current project stage
2. determine the type of work being requested
3. read the relevant source-of-truth documents
4. identify what has already been decided for `jazicorn.dev`
5. search the repository for existing code, constants, types, and components before creating new ones
6. make the smallest coherent change that advances the project

Do not reconstruct established project decisions from conversation history when a project instruction document already exists.

---

# Operating Rules

## Git Policy

Codex may modify files and inspect the Git repository, but it must not commit or push changes.

- Do not run `git commit`, `git push`, or amend existing commits.
- Leave all completed changes uncommitted for the developer to review.
- The developer is responsible for committing and pushing changes.

## Dirty Worktree Policy

A clean worktree is not required to investigate, plan, approve, or begin a new phase.

- Existing staged and unstaged changes are expected and must be treated as developer-owned.
- Do not require the developer to commit, stage, stash, or discard changes before continuing.
- Inspect the current diff to understand the starting state and preserve unrelated work.
- Continue when the requested phase can be implemented without overwriting or confusing existing changes.
- If new work overlaps existing uncommitted changes, incorporate it carefully when the intent is clear.
- Stop only when overlapping changes create a genuine conflict or make the requested scope ambiguous.
- Commit boundaries are organizational guidance, not implementation prerequisites.
- Never describe an uncommitted previous phase as a blocker merely because the next phase is beginning.

## Protected Local Files

Codex must treat these files as user-owned and read-only:

- `.env.local`
- `.env.test.local`
- `.env.staging.local`
- `.env.production.local`
- `.dev.vars`
- any ignored file containing credentials or local configuration

Committed `.env.example` templates may be modified only within an explicitly approved task and must never contain resolved credentials, secrets, or private local configuration.

Codex must never create, edit, delete, rename, format, truncate, replace, or redirect command output into protected local files unless the developer explicitly names the exact file and approves the exact modification.

Generated command output must remain in process memory or be written beneath a directory created with `mktemp -d`. Never use an existing repository file as a temporary output destination.

Before executing a command containing `>`, `>>`, `tee`, `--output`, `--output-file`, or `--outputFile`, Codex must resolve and report the output destination. Output targeting any environment file is prohibited; approved template changes must use controlled file-editing tools.

## Local Verification Resource Policy

Keep local verification bounded and deterministic. Do not run production builds, full test suites, persistent servers, or remote deployment/publish operations unless the developer explicitly requests the exact command for the current task.

Codex must not run any of the following unless the developer explicitly requests the exact command for the current task:

- full production builds (`pnpm run build`)
- full test suites (`pnpm test` or `pnpm run test:unit`)
- Wrangler, Miniflare, Cloudflare Preview, local D1, or `workerd` commands
- preview servers, browser servers, watchers, or other persistent processes (if a dev server is explicitly needed for debugging, use a non-default port and stop it once debugging is complete)

`approved, full` and `code, full` do not authorize a production build, full unit suite, Cloudflare command, or persistent process. Those commands must still be requested explicitly.

Before running a repository script, inspect its direct and transitive commands. Do not run an aggregate script if it includes a prohibited command.

Codex may run these checks by default when relevant:

- Vite+ unified checks (`pnpm run check` — format, lint, and type-check via `vp check`)
- lint (`pnpm run lint` via `vp lint`)
- formatting checks (`pnpm run format:check` via `vp fmt --check`)
- route tree generation when routes change (`pnpm run routes:generate` via `tsr generate`)
- focused unit tests covering changed behavior (`pnpm exec vp test <path>`)
- `git diff --check`
- read-only repository inspection

Run resource-intensive commands serially, never concurrently.

## Planning Workflow

Before making any code or documentation changes, always:

1. Investigate what's needed (read-only commands are allowed) and write out a numbered, step-by-step plan. The plan must list:
   - files to create, modify, or delete, and why
   - existing code, constants, types, or components that will be reused
   - tests to add or update
   - risks, unresolved questions, and any technical debt or shortcut being taken
2. Stop and wait for explicit approval. Do not edit, create, or delete any files, and do not run commands that change state.
3. Only start implementing after I reply with one of: "I approve", "approved", "go ahead", "code", "do it", or "yes, do it". If I ask for changes to the plan instead, revise it and wait again.

Do not use `/plan` mode for this. Follow the steps above directly in normal conversation.

Questions, explanations, and read-only investigations do not need a plan.

## Approval Semantics

When I reply with an approval phrase, treat it as both:

- approval of the immediately preceding plan; and
- confirmation of any user-controlled prerequisites explicitly identified in that plan.

Do not ask me to repeat or separately confirm information already covered by that approval. Begin implementation immediately.

Only stop for additional confirmation when:

- the required information was not included in the approved plan;
- my new message materially changes the scope;
- a destructive action, deployment, remote mutation, credential change, or other action requires separate explicit authorization; or
- proceeding would conflict with a security requirement that cannot be satisfied through user attestation.

Do not reinterpret ordinary implementation approval as authorization for destructive operations, production mutations, deployments, commits, pushes, or external writes.

## Phased Plan Verification

When implementing an approved plan across multiple slices or phases, limit verification at the end of each intermediate slice or phase to:

- type checks
- lint
- formatting checks
- focused unit tests covering only behavior changed during that slice or phase

Do not run full unit suites, builds, deployment checks, or Cloudflare acceptance checks while approved phases remain unfinished.

At every intermediate phase boundary:

- report the exact commands run and their results
- identify checks intentionally deferred until the full plan is complete
- never report a deferred check as passing
- distinguish planned deferrals from checks that cannot run because of environment limitations

## Expanded Slice Verification Override

The developer may expand verification for the current approved slice or phase by using `code, full` or `approved, full`. Both commands approve the current plan or slice and override the intermediate Phased Plan Verification limit for that slice only.

When the `full` override is active:

- run every locally supported check materially applicable to the completed slice
- continue excluding checks unrelated to the slice merely because an aggregate command exists
- report exact commands, results, environment limitations, and deferred checks
- return to the normal intermediate verification policy for the next slice unless invoked again

`full` expands verification only. It does not authorize builds, full suites, Cloudflare commands, deployments, commits, pushes, or unrelated work. If the developer supplies both `full` and `fast` or `skip verification` for the same task, stop and request clarification before implementing.

## Explicit Verification Override

Verification runs by default. The developer may override it for the current task by using the exact phrase `skip verification` (or `code, fast` / `approved, fast`).

When the override is active:

- do not run type checks, lint, formatting checks, tests, builds, or other validation commands
- continue performing the approved implementation and manually review the diff for obvious errors, unintended changes, and scope drift
- report every skipped check as `Not run — explicitly skipped by developer`
- never describe an unrun check as passing
- apply the override only to the current task

The standalone phrase `skip verification` changes verification only; it does not approve an unapproved plan. `fast` changes verification only; it does not authorize implementation shortcuts or reduced code quality.

## Custom Shorthand Commands

### Code

- If I type "code" on its own, treat it as confirmation to proceed: implement the most recently discussed/approved plan exactly as written, without re-confirming or re-showing the plan first. If no plan was discussed yet, ask what to build instead of guessing.
- If I type "code" followed by text (e.g. "code, skip the tests for now"), treat that as a modification to the approved plan before implementing.
- If I type `code, skip verification` or `code, fast`, follow the Explicit Verification Override without requesting separate confirmation.
- If I type `code, full`, follow the Expanded Slice Verification Override without requesting separate confirmation.
- Approval of a plan does not waive the coding standards. If the plan would force a violation, flag it before proceeding.
- The same rule applies to "approved," "I approve," "go ahead," "do it," and "yes, do it."

### Draft a commit message

- When a user message begins with `draft` (such as `draft`, `draft staged`, or `draft focus on auth`), do not inspect git or write the message yourself. Immediately delegate the full prompt to the `commit-drafter` subagent.
- If subagents aren't available continue to When Subagents aren't available instructions

### When Subagents aren't available

When the message begins with `draft`, inspect `git status`, `git diff` and `git diff --cached`.
Account for relevant untracked files. Treat additional text as context. Return the draft in one
copyable code block, with no commit command:

- Use Conventional Commits: `type(scope): imperative summary`, at most 72 characters.
- Use only one scope in a draft commit message (do not list multiple or comma-separated scopes;
  choose the single primary scope when changes span areas).
- Treat `release` as a protected scope reserved for release commits
  ([`.github/workflows/release.yml`](.github/workflows/release.yml)); never use `release` as the
  scope in a draft commit message.
- Follow with high-level, outcome-focused bullet points summarizing behavior and intent rather than
  enumerating file paths, not paragraphs.
- Keep each bullet point on a single line with no continuation indents.
- Never create the commit. If Git metadata is unavailable, disclose the missing evidence instead of
  inventing a diff.

---

# Engineering Priorities

**Performance, efficiency, and correctness take precedence over speed of delivery.** There is no hard launch deadline. Build things correctly rather than quickly.

When implementing any feature:

- Choose the algorithmically and architecturally sound approach over the fastest-to-write one.
- Avoid quick hacks, TODOs as a substitute for design, and "make it work now, fix it later" patterns.
- Keep assets, bundles, and runtime JavaScript lean so the portfolio loads fast and stays smooth across devices.
- Prefer well-tested, clean patterns over clever shortcuts unless there is a clear performance or craft reason.
- Flag any place where you are taking on technical debt or a shortcut, even a small one. Do not let it pass silently.

---

# Current Project Stage

`jazicorn.dev` has its complete **React + Vite+ + TanStack Start + Cloudflare Workers** engineering and Figma visual implementation in place: global chrome (`SiteHeader`, `NavigationOverlay`, `SiteFooter`, and the once-per-session Obsidian Curtain `SitePreloader`), all routes (`Home`, `Work Index + Archive Slider`, `Case Study`, `Info`, `Contact + Sent Confirmation`, and custom `404`/`500`/`403`/`503` status views), production WCAG 2.2 AA design tokens, self-hosted fonts, WebP-optimized mascot assets, favicon + Open Graph + JSON-LD (`WebSite` / `Person`) metadata, lazy GSAP + Lenis `ScrollTrigger` editorial motion, optimized **Google Flow** HTML5 `.webm`/`.mp4` mascot video stages (`HeroMascotVideoStage` + `MascotClipStage`), lazy React Three Fiber WebGL stages (`ArchitectureStackScene`, `WorkSliderScene`), real profile and `jazicorn.dev` case study content, and the Contact server function (`submitContactInquiry`) with Cloudflare Turnstile verification and `EMAIL` (`send-email`) binding. Remaining pre-launch work is configuring live Cloudflare Turnstile secrets and Email Sending domain onboarding. Technical decisions live in `docs/TECH_STACK.md`; visual tokens and typography rules live in `docs/DESIGN_SYSTEM.md`.

---

# Sources of Truth

Read only the documents relevant to the requested work.

## Project Architecture & Stack

- `docs/TECH_STACK.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/SEO.md`

## Coding Standards

- `.codex/engineering/CODING_STANDARDS.md`
- `.codex/engineering/REACT_CONVENTIONS.md` (when using React / `.tsx`)
- `.codex/engineering/TEST_GUIDELINES.md`

## Design

- `.codex/design/DESIGN_GUIDELINES.md`
- `.codex/design/ANTI_PATTERNS.md` (includes the Concrete AI-Generation Cliché Checklist)
- `.codex/design/ACCESSIBILITY_CONTRAST.md`
- `.codex/design/IMAGERY.md`
- `.codex/design/MOTION.md`

## Content & Documentation

- `.codex/content/DOCUMENTATION_STYLE.md`

## Cloudflare

- `.codex/engineering/CLOUDFLARE_WORKERS_CHANGE_CHECKLIST.md` (when changing Cloudflare routing, bindings, headers, or deployment)

---

# Work-Type Routing

| Work type             | Read first                                                                    |
| --------------------- | ----------------------------------------------------------------------------- |
| Any code change       | Coding Standards                                                              |
| React / `.tsx`        | Coding Standards + React Conventions                                          |
| Visual / design       | Design Guidelines + Anti-Patterns + Accessibility Contrast + Imagery + Motion |
| Documentation/content | Documentation Style                                                           |
| Search / SEO          | `docs/SEO.md`                                                                 |
| Cloudflare / deploy   | Cloudflare Workers Change Checklist                                           |
| Cross-cutting change  | All directly affected sources of truth                                        |

---

# Code Quality: Always-On Rules

These apply to every code change. Full detail lives in `.codex/engineering/CODING_STANDARDS.md`.

## Hard Limits

| Thing                     | Limit                                             |
| ------------------------- | ------------------------------------------------- |
| File length               | ~300 lines (hard stop at 400)                     |
| Function length           | ~40 lines (aim for under 25)                      |
| Function parameters       | 4 max; use a typed options object beyond that     |
| Nesting depth             | 3 levels max; use guard clauses and early returns |
| Responsibilities per file | 1                                                 |

## Non-Negotiables

1. **No hard-coded values.** Use constants, design tokens, typed props, or central config.
2. **No duplicate code.** Search before creating and reuse existing modules.
3. **One responsibility per file.** No monolithic files or god functions.
4. **Readable by a junior engineer.** Intent-revealing names, early returns, comments explain why not what.
5. **No invented APIs or dependencies.** Verify against installed versions before using.
6. **No swallowed errors, dead code, debug output, or unexplained `any`.**
7. **Stay in scope.** Make minimal, targeted edits.
8. **Run the Mandatory Refactoring Pass** before presenting final code.

## Mandatory Refactoring Pass

Before presenting final code:

1. **Extraction check:** extract magic strings, standalone numbers, and inline configuration into tokens or config.
2. **Decoupling check:** keep styles in external files and separate framework concerns cleanly.
3. **Duplication check:** consolidate repeated blocks.
4. **Cleanliness check:** remove unused imports, variables, and debug output.
5. **Separation check:** keep pure logic separate from structural data and configuration.

## Reporting Back

End every implementation task with:

1. **What changed:** files created, modified, or deleted, and why.
2. **How it was verified:** exact commands run and results, plus anything skipped or deferred.
3. **Assumptions and open questions.**
4. **Debt and risks:** any shortcut taken or tradeoff worth noting.
