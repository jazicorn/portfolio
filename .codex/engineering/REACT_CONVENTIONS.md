# React Conventions

Conventions for React components in `jazicorn.dev`, if React is used. These extend `CODING_STANDARDS.md`.

## 1. Rendering and Hydration

- Keep components static/server-rendered when they do not need client state or browser APIs.
- Hydrate only the narrowest interactive boundary required.
- Preserve useful HTML behavior before hydration, when hydration fails, and when JavaScript is unavailable.
- Guard browser-only APIs behind focused hooks or event handlers so server rendering never breaks.

## 2. Component Structure

- Keep components focused on presentation and interaction orchestration.
- Move pure presentation models, validation, sorting, filtering, and transformations into `.ts` modules.
- Move reusable stateful behavior into purpose-named hooks.
- Do not use `useEffect` for values that can be derived during rendering.
- Do not mirror props into state without a real synchronization requirement.
- Prefer local state; introduce shared client state only when multiple mounted surfaces genuinely coordinate.
- Keep files and functions within the limits defined by `CODING_STANDARDS.md`.

## 3. Props and Types

- Define explicit readonly props and domain types; do not use `any`.
- Prefer discriminated unions for mutually exclusive states.
- Pass explicit typed data rather than broad configuration bags.
- Hydrated props must be serializable and safe for the client.

## 4. Styling and Accessibility

- Import external CSS explicitly; avoid inline styles and hard-coded colors.
- Use shared design tokens where they support the approved direction.
- Use semantic HTML before adding ARIA.
- Preserve keyboard operation, focus visibility, screen-reader naming, reduced motion, and mobile behavior.
- Pointer, hover, drag, and horizontally scrolling interactions require keyboard-operable equivalents, and hover must not be the only way to discover information.
- Dialogs and lightboxes must trap focus appropriately, support `Escape` when dismissal is allowed, and restore focus to the invoking control.
- Informative images need appropriate text alternatives. Content and controls must reflow without clipping or lost functionality at 200% zoom and across viewport sizes.
- Implement truthful empty, loading, error, and unavailable states; do not present fabricated statistics, testimonials, or logos as real.

## 5. Testing

- Test pure models and state transitions with unit tests where durable behavior is worth protecting.
- Manually verify hydration, navigation, focus, responsive layout, reduced motion, and visual fidelity in the browser.
- Do not freeze component implementation details with brittle snapshots.
