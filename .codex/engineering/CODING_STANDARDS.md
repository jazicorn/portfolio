# Coding Standards

Authoritative engineering standards for all code in `jazicorn.dev`. Referenced from `AGENTS.md`.

**Guiding principle:** write code a junior engineer can read, understand, and safely change six months from now. Clarity beats cleverness. Small, focused changes beat big rewrites.

---

## 1. Before Writing Code

1. **Explore first.** Read the relevant existing files, folder structure, and nearby code.
2. **Search for existing code.** Before creating any function, component, type, constant, or helper, search the repo (and installed dependencies) for something that already does it. Reuse or extend it.
3. **Match existing conventions.** Follow current naming, folder layout, error handling, and testing patterns. Do not introduce a new pattern, library, or style unless asked.
4. **Ask when unclear.** If requirements are ambiguous, ask or state the assumption explicitly. Do not guess silently.

---

## 2. File and Module Structure

| Thing                     | Limit                                             |
| ------------------------- | ------------------------------------------------- |
| File length               | ~300 lines (hard stop at 400)                     |
| Function / method length  | ~40 lines (aim for under 25)                      |
| Function parameters       | 4 max; use a typed options object beyond that     |
| Nesting depth             | 3 levels max; use guard clauses and early returns |
| Responsibilities per unit | 1                                                 |

- **One responsibility per file.** If you cannot describe what a file does in one short sentence without "and", split it.
- **Separate by concern:** presentation, logic, data, types, and config/constants live apart.
- **Organize by feature or topic**, not by dumping into generic `utils` or `helpers` files. A utility file growing past ~150 lines should be split by topic.
- If a file you are editing is already over the limit, **do not make it bigger.** Put the new code in a new module and flag the file for a separate refactor.
- Prefer one primary export per file, and name the file after it.
- Avoid circular dependencies.

---

## 3. No Duplicate Code

- If code is identical or nearly identical to code that already exists, reuse it. Do not copy it.
- Rule of three: when writing similar logic a second time, notice it; the third time, extract it. Identical blocks are extracted immediately.
- Shared logic goes in a clearly named shared module.
- Define each type, interface, and schema once and import it everywhere.
- Before finishing, scan your own diff for repeated blocks and consolidate them.
- **Do not over-correct.** Do not build an abstraction to unify code that is only coincidentally similar and likely to diverge.

---

## 4. No Hard-Coded Values

- No inline configuration values, environment-specific URLs, API keys, IDs, magic numbers, magic strings, or inline colors and styles.
- Import existing constants and design tokens before declaring new ones.
- Name any value that is used more than once or that carries meaning (limits, timeouts, status strings, routes).
- Configuration is injected via typed props or arguments, environment variables read in one central config module, or config files. Do not read environment variables scattered through the code.
- Never leave placeholder or mock data in production paths.

---

## 5. Readability

### Naming

- Names reveal intent: `getFeaturedProjects`, not `getData`, `process`, or `handle`.
- Booleans read as questions: `isActive`, `hasReducedMotion`, `canNavigate`.
- Functions are verbs; data is nouns. No cryptic abbreviations or single-letter variables (except trivial loop indexes).

### Structure

- One level of abstraction per function: it either orchestrates named steps or does detailed work, not both.
- Use guard clauses and early returns instead of deep `if/else` pyramids.
- No nested ternaries. No dense chained expressions that need a comment to decode; use named intermediate variables.
- Avoid boolean flag parameters that change behavior. Use separate functions or a named options object.
- Order files consistently: public API first, helpers below.

### Comments and Docs

- Comments explain **why**, never **what**. If a comment restates the code, delete it and improve the names.
- Every exported function, class, and module gets a short doc comment: purpose, inputs, outputs, and non-obvious side effects.
- Document non-obvious decisions, workarounds, and rules directly where they apply.
- No commented-out code. Version control remembers it.
- No bare `TODO`. A TODO is not a substitute for design. If a shortcut is unavoidable, flag it in the report-back.

---

## 6. Common AI-Generated Code Problems

Check your work against this list before presenting it:

1. **Monolithic files and god functions.** See Section 2.
2. **Copy-paste duplication** instead of reuse. See Section 3.
3. **Reinventing existing utilities** that the repo or an installed dependency already provides.
4. **Over-engineering.** No speculative abstractions, unnecessary interfaces, factories, config options, or "future-proofing" nobody asked for.
5. **Hard-coded shortcuts.** See Section 4.
6. **Swallowed or vague errors.** No empty `catch` blocks and no `catch (e) { console.log(e) }` followed by moving on. Recover, retry, or propagate with context. Error messages state what failed and why.
7. **Hallucinated APIs, packages, or flags.** Verify against the installed version's docs or source. Do not add a dependency without stating why; prefer what is installed.
8. **Dead and unused code.** No unused imports, variables, parameters, functions, or files. Remove anything your change makes obsolete.
9. **Inconsistent patterns.** Do not mix styles in the same area.
10. **Noisy comments and leftover `console.log` or debug output.**
11. **Weak typing.** No `any`, untyped objects, or hiding type assertions where a real type is possible. Type function signatures and data shapes explicitly.
12. **Missing input validation** at system boundaries (forms, external data, request handlers).
13. **Scope creep.** No unrelated refactors, renames, reformatting, or edits to unrelated files.
14. **Rewriting whole files** to change a few lines. Make minimal, targeted edits.
15. **Superficial tests.** See Section 8.
16. **Silent behavior changes.** Call out any change to existing behavior, public APIs, or data shapes.
17. **Unverified claims.** Do not say something works, or that tests pass, unless you ran it.

---

## 7. Architecture and Design

- **Separate concerns.** Keep pure logic out of UI components and route handlers. Put it in testable `.ts` modules.
- **Dependencies point inward.** Core logic does not import from UI or framework layers.
- **Prefer pure functions.** Isolate side effects (I/O, network, DOM, time, randomness) at the edges.
- **Prefer composition over inheritance.**
- **Avoid global mutable state** and hidden coupling between modules.
- **Make illegal states unrepresentable:** use enums, discriminated unions, and typed schemas instead of free-form strings.

---

## 8. Testing

- New behavior requires tests when it encodes durable logic or boundaries. A bug fix requires a test that fails before the fix and passes after.
- Test behavior and outcomes, not implementation details. Tests should survive a refactor.
- Cover the happy path, edge cases (empty, null, boundaries), and failure paths.
- Each test is small and named for what it verifies.
- Use Arrange / Act / Assert. No loops or conditionals inside tests.
- Mock only at true boundaries (network, clock). Never mock the thing under test.
- Tests are deterministic: no dependence on real time, randomness, network, or test order.
- Never delete, skip, or weaken an existing test to make it pass. If a test is wrong, explain why and fix it deliberately.
- No assertions that cannot fail.

---

## 9. Security and Reliability

- Never commit secrets, tokens, or credentials. Use environment variables and `.env.example`.
- Treat all external input as untrusted. Validate and sanitize at boundaries.
- Do not log sensitive data.
- Set timeouts on network calls and handle failure deliberately.
- Avoid known-dangerous patterns (`eval`, unsafe deserialization, unescaped HTML injection).

---

## 10. Performance

Consistent with the Engineering Priorities in `AGENTS.md`:

- Choose the sound approach over the quick one.
- Keep bundle sizes lean, avoid unnecessary client JavaScript, optimize media/fonts, and avoid layout shift.
- Do not micro-optimize without evidence.

---

## 11. Change Hygiene

- Keep changes small and focused: one logical change per task.
- Do not reformat or reorder code you are not otherwise changing.
- Do not hand-edit generated files, lockfiles (use the package manager), or vendored code.
- Do not commit or push (see Git Policy in `AGENTS.md`).

---

## 12. Definition of Done

Before declaring a task complete, verify and report each item:

- [ ] Ran the locally supported checks applicable to the change, and they pass, unless the developer explicitly invoked the task-scoped `skip verification` override defined in `AGENTS.md`. State the exact commands and results.
- [ ] No file exceeds ~300 lines and no function exceeds ~40 lines in code written or modified.
- [ ] Searched for existing code first; no duplicated logic introduced.
- [ ] No hard-coded values; reused existing tokens and constants.
- [ ] A junior engineer could follow the code: clear names, no cleverness, no unexplained magic values.
- [ ] No unused imports, variables, or functions, no commented-out code, no debug output, no bare TODOs.
- [ ] Errors are handled deliberately; no swallowed exceptions.
- [ ] No hallucinated APIs and no unnecessary new dependencies.
- [ ] Checked `TEST_GUIDELINES.md` for testing guidelines.
- [ ] No unrelated changes in the diff; the full diff was re-read as a reviewer would.
- [ ] Behavior changes, assumptions, tradeoffs, technical debt, and known limitations are stated in the report-back.
