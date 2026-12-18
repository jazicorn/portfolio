# Accessibility Contrast

These requirements apply to every supported mode and surface on `jazicorn.dev`—
including Figma exploration, generated mockups, components, static HTML, and
interactive canvases. Accessibility outranks visual references, surface
intensity goals, and approved aesthetic moods.

## Authority

When sources disagree, use this order:

1. Truthful operation and WCAG 2.2 AA accessibility requirements.
2. Semantic color meaning and contrast roles.
3. The interface design approved for the current task.
4. External reference imagery or mood inspiration.

## Standard

Require WCAG 2.2 AA in every supported mode and interactive state.

| Content                                                                             |           Required contrast |
| ----------------------------------------------------------------------------------- | --------------------------: |
| Normal text and images of text                                                      |                       4.5:1 |
| Large text: at least 24px regular or 14pt bold                                      |                         3:1 |
| Meaningful UI component boundaries, states, focus indicators, and graphical objects | 3:1 against adjacent colors |
| Decorative elements that convey no information                                      |                  No minimum |

Color must not be the only way to communicate information, state, or an
available action. Pair color with text, an icon, shape, pattern, position,
underline, or another non-color cue as appropriate.

Icons require accessible names when they operate controls or navigation.
Position and shape must survive responsive rearrangement, zoom, and forced
colors before they are treated as sufficient non-color cues.

Use the WCAG 2.x relative-luminance formula rather than approving pairings by
eye:

```text
contrast = (L_lighter + 0.05) / (L_darker + 0.05)
```

W3C references:

- [WCAG 2.2, Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)
- [WCAG 2.2, Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
- [WCAG 2.2, Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color)

## Project Rules

1. Compute the rendered pairing, including alpha blending, gradients, image
   overlays, and `color-mix()` results when applicable.
2. Measure passing results for every supported theme or mode.
3. Check the immediate background behind text or controls, not only the page
   background.
4. Do not use glow, shadow, font weight, or letter spacing as a substitute for
   sufficient color contrast.
5. Small uppercase monospace labels remain normal text and require 4.5:1;
   tracking and technical styling do not make them large text.
6. Text over photography or illustrations requires a guaranteed contrast
   surface—a solid backing, an opaque scrim, or a tested quiet region that holds
   across responsive crops.
7. Decorative oversized numerals or wordmarks may be exempt only when they
   convey no essential information and losing them does not hurt comprehension
   or operation.
8. A Figma frame or screenshot is not acceptance evidence by itself; verify
   rendered colors, focus, reflow, 200% zoom, and non-color cues in the
   implemented site.

## Review Workflow

For every new or changed page, component, or visual state:

1. Inventory informative text, controls, focus indicators, states, and
   meaningful graphics.
2. Resolve the actual foreground and immediate background for every supported
   mode.
3. Compute each ratio using rendered colors and classify it as normal text,
   large text, meaningful non-text, or decorative.
4. Fix failures with intentional palette tokens and non-color cues.
5. Recheck hover, active, selected, disabled, error, and `focus-visible` states.
6. Verify at 200% zoom and check keyboard reading/focus order after responsive
   reflow.
