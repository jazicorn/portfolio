# Motion Technical Reference

## Principle

Motion is optional feedback, continuity, and approved craft—not a prerequisite
for understanding the site. It may clarify cause and effect, preserve context
during a state change, confirm an action, or express an explicitly approved
interactive moment. It must never delay access to content, hide settled text,
or compete with reading.

Every animated state needs a complete static outcome. Failed scripts,
interrupted transitions, background-tab throttling, and reduced-motion
preferences must leave content, controls, focus, and navigation intact.

## Level 1 — Micro

Short CSS transitions for direct interaction feedback (underline, opacity, crop,
subtle transform, focus/navigation state).

## Level 2 — Editorial

CSS keyframes or `IntersectionObserver` only when the change improves
orientation and remains completely understandable without the reveal.

## Level 3 — Signature

Coordinated JavaScript or WebGL only for explicitly approved interactive
moments (such as shader transitions, generative stages, or cursor-responsive
details). Use sparingly and never as a dependency for navigation or content
access. Always provide a clean non-WebGL / static fallback with the same content
and actions.

## Looping Motion

Approved illustrative or generative motion may loop only when:

- the approved design explicitly defines the loop and its pacing;
- it is decorative or explanatory, never the only carrier of state or data;
- offscreen animations pause and hidden tabs pause cleanly;
- `prefers-reduced-motion: reduce` disables the loop and shows a complete static
  frame;
- disabled or failed JavaScript still renders a finished static state;
- reading, focus, keyboard operation, and links are never delayed or blocked;
- it does not hijack scroll speed or disguise loading latency.

## Motion Character

Aim for purposeful, controlled, brief, interruptible, and consistent motion.
Avoid fade-up-on-scroll on every block, attention-seeking bounce/glow loops, or
heavy runtime animation libraries when plain CSS suffices.

Always respect `prefers-reduced-motion: reduce`, keep shared durations and
easings in tokens, and test rapid input, browser back/forward navigation, and
keyboard focus.
