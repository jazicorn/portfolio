# Test Guidelines

Tests should protect durable behavior and source-owned contracts. They should not freeze exact copy, temporary scaffolding, or every implementation branch.

## Test Budget

Keep the suite intentionally small:

- Prefer fewer, stronger tests over many narrow examples.
- Add a test only when it protects a behavior that would matter if it regressed.
- Avoid duplicating the same assertion across multiple test layers.

## Change-Scoped Testing

Create or edit tests only for behavior changed by the current task:

- Do not expand unrelated test coverage as incidental cleanup.
- Existing tests may be updated when they directly exercise behavior changed by the task.
- Running existing focused tests for transitive behavior is allowed; this restriction applies to creating or editing tests.

## What To Test

- Pure data/content parsing, validation, and formatting logic
- Stateful interactive logic modeled as pure transitions
- Route/redirect behavior and security boundaries (if any server endpoints exist)
- Bug fixes (write a test that fails before the fix and passes after)

## What Not To Test

Avoid tests that only freeze:

- exact editorial headings, bio prose, or static labels
- README or planning doc wording
- fragile component HTML snapshots that break on routine visual refinement

## Interactive & Visual Acceptance

- Verify real-DOM behavior, keyboard navigation, focus states, responsive layout, contrast, `prefers-reduced-motion`, and visual fidelity manually in the browser.

## Pruning Rule

When adding tests, also ask what can be removed. If a test fails often solely because copy or visual structure evolved, raise it to a behavior-level test or delete it.
