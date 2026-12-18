# Design Workflow

Use this checklist for new interface design and material visual rework on
`jazicorn.dev`. It is a workflow, not a fixed art direction and not a list of
prohibited styles.

## Authorities

Apply these sources in order:

1. The design direction and mockups explicitly approved for the current task
   (once finalized for `jazicorn.dev`);
2. Technical constraints in [Accessibility Contrast](./ACCESSIBILITY_CONTRAST.md),
   [Motion](./MOTION.md), and [Imagery](./IMAGERY.md);
3. [Design Anti-Patterns](./ANTI_PATTERNS.md) as a diagnostic review catalog,
   including the AI-generation cliché checklist.

Existing frames or historical pages are context only unless explicitly adopted
for the current task.

## Before designing

- [ ] Identify the visitor, primary story, required information, and important
      states.
- [ ] Separate fixed technical and accessibility constraints from open visual
      decisions.
- [ ] Confirm what the task intentionally preserves and what may be
      reconsidered.
- [ ] State a concise visual hypothesis for this task: intended character,
      hierarchy, density, and the role of typography, imagery, or motion.

## While designing

- [ ] Design around real content and actions; label unavoidable placeholders
      honestly.
- [ ] Establish one clear hierarchy before adding effects or containers.
- [ ] Choose component form from semantics and interaction needs rather than
      forcing every concept into a card, pill, or panel.
- [ ] Treat desktop, mobile, zoom, loading, empty, and error states as parts of
      the same design.
- [ ] Verify that color, type, imagery, grid, and motion each have a specific
      role.
- [ ] Keep meaningful content discoverable and operable without relying on
      hover, animation, or decorative imagery. Never rely on color alone for
      state.

## Review before implementation or handoff

- [ ] Compare the result with the current task's approved direction rather than
      a generic website template.
- [ ] Run the anti-pattern and AI-cliché review and investigate clusters of
      warning signs.
- [ ] Check hierarchy, alignment, optical spacing, density, focus, keyboard
      operation, contrast, non-color cues, and reduced-motion behavior.
- [ ] Confirm that copy and imagery are truthful, specific, and owned or clearly
      marked as placeholders.
- [ ] Confirm responsive compositions preserve information and task priority
      rather than merely shrinking the desktop layout.
