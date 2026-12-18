# Design Anti-Patterns

This is the authoritative anti-slop review catalog for `jazicorn.dev` interface
work. It identifies warning signs that deserve deliberate review; it does not
ban individual colors, typefaces, shapes, effects, or layout techniques on sight.

An approved design may intentionally use a pattern listed here when the choice
genuinely serves the site's content, voice, and interaction model. Techniques
become anti-patterns when they are used as automatic style shortcuts, repeated
without hierarchy, or detached from the page's purpose.

Accessibility, truthful content, performance, and clear interaction are
requirements rather than warning signs. The design approved for the current task
owns its art direction.

## How to review a warning sign

Ask:

- Does the choice communicate hierarchy, state, meaning, or genuine character?
- Does it respond to the actual content and visitor task?
- Is its repetition part of a coherent system rather than a default template?
- Does it remain readable, operable, and useful across supported layouts?
- Could the same result have been produced without learning anything about the
  person or work being presented?

One weak signal may be harmless. Several stacked together usually indicate a
generic or AI-generated design that needs revision. Run both the principle
checks below and the [Concrete AI-Generation Cliché Checklist](#concrete-ai-generation-cliché-checklist).

## 1. Template-first composition

Warning signs:

- a centered hero, badge, headline, two calls to action, three feature cards,
  testimonials, pricing, and a final call-to-action banner;
- a layout assembled from interchangeable summary cards without a clear focal
  point;
- every section using the same container width, padding, alignment, and heading
  pattern; or
- bento layouts chosen before the content has a genuinely modular structure.

Start with the page's information, story, and actions. Let those needs determine
the composition instead of filling a familiar website template.

## 2. False editorial semantics or literal imitation

Editorial typography, oversized titles, thin rules, photography, and generous
whitespace are strong visual materials. The risk begins when a design copies a
publication literally, invents publishing semantics, or makes the page harder to
use.

Warning signs:

- enormous type that consumes the useful viewport without establishing
  meaningful hierarchy;
- decorative issue numbers, credits, captions, or masthead language with no real
  information;
- fragmented copy or image crops that reproduce a reference's identity instead
  of translating its principles; or
- one repeating surface + serif heading + horizontal rule formula substituting
  for an authored composition.

Keep metadata truthful and translate references rather than copying another
brand's identity.

## 3. Generic SaaS or creative-portfolio styling

Warning signs:

- summary cards, icon feature panels, neutral call-to-action blocks, and
  framework-default spacing used as the default homepage formula;
- particles, random 3D geometry, neon, glowing blobs, or floating interface
  fragments used to imply technical sophistication;
- glassmorphism or dark-mode glow treatments applied as a default surface
  language; or
- fake browser windows and fake dashboards used as filler hero imagery.

Require a concrete compositional or functional role for any technique beyond
making the page look "modern" or "tech."

## 4. Repeated containers and component-library residue

Warning signs:

- every concept becoming a card, panel, bordered box, or nested surface;
- repeated identical cards with an icon tile, bold title, and two lines of
  supporting text;
- rounded corners, borders, and shadows applied together to every container;
- cards nested inside cards; or
- every hover state lifting or scaling its container.

Use semantic grouping first. Typography, spacing, rules, alignment, imagery, and
changes in density can establish hierarchy without adding another box.

## 5. Repeated eyebrows, numbers, and labels

Start with the heading and content alone. Use spacing, alignment, and type scale
to establish hierarchy. Add an eyebrow only when it supplies context the heading
and nearby content do not.

Review the whole page, including adjacent sections and repeated components:

- Look for the same small label above every heading, badges on every card, pills
  doing several unrelated jobs, or status chips that repeat nearby text.
- Number steps only when order matters. Keep meaningful counts, dates, or
  references, and avoid numbering interchangeable items or restarting an index
  in each section merely for visual rhythm.
- Check for duplicate orientation cues (such as numbered prefixes paired with a
  separate position counter on already-visible tabs).

Keep cues that identify real state, source, or action, and preserve accessible
names and non-color selection cues.

## 6. Effect stacking

Warning signs:

- generic purple-blue, indigo-pink, or rainbow gradients used as instant visual
  interest;
- gradient text on important headings;
- blurred blobs, glows, glass blur, colored shadows, and transparency stacked in
  one viewport;
- a new gradient or shadow language introduced for a single section; or
- effects that weaken text contrast or obscure state.

Review whether each visual layer has a compositional or functional job and
whether the result still works without it.

## 7. Grids, rules, texture, and motifs without structure

Grids, hairline rules, grain, technical patterns, color interruptions, and
registration marks need a clear compositional role and bounded behavior.

Warning signs:

- a grid or registration treatment presented as measurement or data when it is
  not;
- decorative rules repeated until they compete with the content;
- texture used to conceal an unresolved empty area;
- randomly varied line counts or spacing with no responsive logic;
- a motif repeated beyond its intended bounds until it obscures hierarchy; or
- a technical pattern used as a substitute for an authored composition.

## 8. Unconsidered typography

Warning signs:

- default system, Inter, Roboto, Plus Jakarta Sans, or Space Grotesk typography
  used automatically with no deliberate hierarchy decisions;
- every heading using the same weight, case, and relative scale;
- large type used automatically as the only source of visual interest;
- excessive tracked uppercase text or editorial italics; or
- truncation, narrow columns, or image overlays that make meaningful content
  difficult to read.

The test is whether typeface, size, weight, spacing, and role support the
content rather than impersonate a trend.

## 9. Undisciplined color

Warning signs:

- turning every link, button, border, focus treatment, and hover state the same
  accent color;
- using one background tone everywhere until hierarchy disappears;
- using color alone to communicate state; or
- adding conflicting accent palettes without compositional logic.

Restraint does not mean reducing every design to one color; it means every color
has a clear job and meets contrast requirements.

## 10. Imagery without authorship or truth

Warning signs:

- a wall of uncropped screenshots presented as a finished composition;
- prominent imagery in every section with no quiet interval;
- generic stock, placeholder, or AI-generated imagery treated as final content;
- fake interface screenshots, testimonials, logos, or statistics;
- an image selected only because it fills an empty box; or
- literal copying of a figure, crop, or color combination from a reference.

## 11. Generic or performative copy

Warning signs:

- buzzwords used without evidence;
- symmetrical three-fragment slogans such as "Fast. Simple. Powerful.";
- headings that merely label the component directly below them;
- prose written to occupy a predetermined card size;
- invented proof, metrics, or testimonial language; or
- repeated em-dash rhythms that make unrelated copy sound generated from the
  same template.

Use specific, truthful language. Mark unavoidable placeholders honestly rather
than making them sound finished.

## 12. Motion as decoration

Warning signs:

- fade-up-on-scroll applied to every section or row;
- looping gradients, pulsing glows, drifting objects, or constant parallax;
- long transitions that delay access to content;
- motion used to disguise loading problems; or
- hover-only transformations that make stable controls feel unstable.

Motion should explain state, continuity, hierarchy, or direct feedback, respect
`prefers-reduced-motion`, and never block understanding.

## 13. Hidden, delayed, or inaccessible content

Warning signs:

- meaningful content available only on hover;
- low-contrast text treated as atmosphere;
- important actions hidden behind unexplained icons or menus;
- clipped, masked, or truncated content without an accessible way to reveal it;
- skeletons or loaders shown when usable content is already available; or
- animation, carousels, or progressive disclosure concealing the page's main
  purpose.

## 14. Concrete AI-Generation Cliché Checklist

Use this fast-scan list during design, mockup, and implementation reviews. Avoid
these patterns unless an approved design intentionally calls for a specific
element and solves it with genuine authorship.

### Structural & Layout Habits

- **Compulsive Section Eyebrows:** Treating Eyebrow + H2 + Subheadline as a
  mandatory rule for every single section down the page (`FEATURES`, `WHY US`,
  `TESTIMONIALS`, `FAQ`) using tiny uppercase tracked text
  (`text-xs uppercase tracking-widest`) or tinted icon pills.
- **Numbering Everything:** Slapping oversized watermark numbers (`01`, `02`,
  `03`), zero-padded indices (`[01]`), or numbered circular badges onto
  unrelated feature cards that are not actually a step-by-step sequence.
- **The Formulaic Hero:** A centered pill badge (`✨ Announcing v2.0`), a
  two-line H1 with one gradient-colored keyword, a two-sentence subheadline, two
  side-by-side buttons (Primary + Outline), and a tilted dashboard screenshot
  below.
- **Alternating Zig-Zag Rows:** A "How It Works" section locked into a rigid
  left-text/right-image, right-text/left-image pattern repeated three times with
  identical spacing.
- **Uniform 3-Column Feature Grids:** Three identical rounded cards
  side-by-side, each containing a tinted square icon box, a bold title, and two
  lines of text.
- **Crammed Bento Grids:** Uneven rectangular tiles stuffed with fake UI
  widgets, mini area charts, toggle switches, and floating badges to mimic
  Linear or Apple.
- **Infinite Logo Marquees:** A grayscale scrolling bar of generic tech logos
  directly under the hero with the exact phrase `"Trusted by innovative teams at..."`.
- **The Pre-Footer CTA Box:** A full-width rounded dark gradient card right
  above the footer asking `"Ready to get started?"` with a single glowing
  button.

### Visual & Color Tropes

- **"AI Purple" & Indigo Gradients:** Heavy reliance on violet, indigo, and
  electric blue accents, especially glowing gradient text on white or
  pitch-black backgrounds.
- **Ambient Radial Blurs:** Soft, out-of-focus neon orbs floating behind hero
  headlines or pricing cards to fake depth.
- **Glassmorphism & Hairline Borders:** Dark translucent cards (`backdrop-blur`)
  outlined with ultra-thin `1px` low-opacity borders (`border-white/10` or
  `slate-200`).
- **Fading Background Grids:** Faint dot-matrix or graph-paper patterns using
  radial CSS masks so they fade out toward the edges.
- **Gratuitous 3D & Node Graphics:** Floating iridescent blobs, glass rings, or
  glowing lines connecting random icons that have nothing to do with the actual
  product.
- **Dark Mode by Default:** Pitch-black (`#000000`) or deep slate (`#09090B`)
  backgrounds paired with bright neon borders to look "futuristic."

### UI Component Clichés

- **Lucide/Heroicons Everywhere:** Every single button, card, badge, and list
  item paired with a standard `16px` stroke icon (especially sparkles `✨`,
  lightning bolts `⚡`, shields `🛡️`, and rockets `🚀`).
- **Fake Interactive Mockups:** Stylized, overly simplified UI cards featuring
  floating cursors, fake toast notifications, and dummy progress bars instead of
  real product screenshots.
- **3-Tier Pricing Tables:** Always Starter, Pro (scaled slightly larger with a
  glowing border and a `"Most Popular"` pill), and Enterprise (`"Contact Sales"`),
  topped with a `Monthly / Yearly (Save 20%)` toggle.
- **Social Proof Metric Strips:** A 3- or 4-column bar of giant bold numbers
  with vague labels (`99.9% Uptime`, `10x Faster`, `50,000+ Active Users`).
- **Identical 5-Question FAQ Accordions:** Always placed right above the bottom
  CTA, starting with `"What is [Product]?"` and ending with `"Can I cancel my subscription anytime?"`.
- **The 4-Column SaaS Footer:** Brand logo + one-line mission on the left, three
  columns of generic links (`Product`, `Company`, `Legal`), and `"Built with ❤️ by [Brand]"`
  at the bottom.

### Typography & Copywriting Tell-Tales

- **Default Geometric Sans-Serif Fonts:** Almost exclusively `Inter`,
  `Plus Jakarta Sans`, or `Space Grotesk` with tight tracking (`tracking-tight`)
  on headings.
- **Buzzword-Stuffed Headlines:** Relying on *Elevate*, *Unleash*, *Streamline*,
  *Empower*, *Seamless*, *Next-Gen*, *Supercharge*, *Transform*, and
  *Revolutionize*.
- **Template H2 Formulas:** `"Everything you need to [verb] your [noun]"` or
  `"Built for modern [teams/creators/developers]."`.
- **Emoji Bullets & Prefixes:** Using `✨`, `🚀`, `💡`, and `✅` as bullet
  points or inside CTA buttons.
- **Stock Fake Testimonials:** AI-generated headshots paired with
  hyper-enthusiastic quotes from fictional personas like `"Sarah Jenkins, Head of Growth at Acme"`
  or `"Marcus Vance, CTO at Nexus"`.
- **Generic Button Labels:** Overusing `"Get Started for Free"`, `"Book a Demo"`,
  `"Learn More"`, and `"Explore Features"` without ever saying what happens
  after clicking.
