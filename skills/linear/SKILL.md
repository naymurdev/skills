---
name: linear
description: Design, implement, or review original web interfaces using Linear-inspired near-black surfaces, hairline dividers, indigo accents, and working keyboard shortcuts. Use when a user asks for Linear-inspired visual styling for an app, marketing site, form, or product showcase.
---

# Linear

Apply the design direction to the user's product, content, and assets. Use the user's own branding and compose an original interface. Reuse the project's components and conventions where they support the requested design.

## Visual hierarchy

Use opaque near-black surfaces. Separate regions with a small change in tone or a single 1px hairline. Dense rows need clear boundaries while the content stays prominent. Skip frosted surfaces, backdrop filters, blur, neon colors, glow, and decorative shadows.

## Choose the interface pattern

| Context | Starting point |
| --- | --- |
| App or dashboard | Start with Pitch Black and use Graphite and Deep Slate for panels. Use compact rows, understated navigation, and an indigo primary action with white text and a 6px radius. Use a sidebar when the navigation structure warrants one. |
| Marketing page or public form | Keep copy sections on Pitch Black. Use flat Porcelain pill buttons for primary actions and near-black outlined pills for secondary actions. Use a split layout for features and place showcases where they explain the product. |
| Mixed product page | Use the marketing treatment for page actions and the app treatment inside the product preview. Keep each area to a single visually dominant action. |

## Design and verify

1. Identify the main action and the information a reader needs first. For a review, prioritize issues that affect hierarchy, readability, or use.
2. Implement the foundation as semantic CSS custom properties or in the project's existing token system. Use Inter Variable for interface text and Berkeley Mono for technical content when the font is available.
3. Map frequent actions to the product’s commands. For a showcase, choose one real task and make its outcome visible.
4. Check narrow and wide layouts, including long content, and keep the dark palette and typographic hierarchy at every width. Check keyboard focus, text and control contrast, and any loading, empty, and error states affected by the work. Keep animated showcases legible with reduced motion enabled.

## Design system

The values below are defaults for this design direction. Use the component-specific recipes for exceptions to the base spacing and radius.

### Color roles

| Role | Color | Use |
| --- | --- | --- |
| Canvas | Pitch Black `#08090a` | Page background and recessed surfaces |
| Panel | Graphite `#0f1011` | Standard cards and subtle row hover |
| Raised panel | Deep Slate `#161718` | Elevated cards and stronger hover |
| Primary foreground | Porcelain `#f7f8f8` | Headings, body text, key icons, and the primary marketing CTA fill |
| Secondary foreground | Storm Cloud `#8a8f98` | Descriptions, labels, and de-emphasized icons on dark surfaces |
| Muted neutral | Fog Grey `#62666d` | Low-emphasis details where contrast permits |
| Light neutral | Light Steel `#d0d6e0` | Secondary controls, field labels, and visible outlines |
| Panel border | Charcoal Grey `#23252a` | Subtle panel edges and inset rings |
| Divider | Muted Ash `#323334` | Hairline row separators and quiet dividers |
| Solid field | Gunmetal `#383b3f` | Filled inputs, badges, and tertiary surfaces |
| Light detail | Alabaster `#e5e5e6` | Occasional fine informational strokes |
| App action | Indigo `#5e6ad2` | Primary button with white `#ffffff` text |
| Link and focus | Light indigo `#a5afff` | Small links, active indicators and focus outlines on dark surfaces |
| Status | Green `#55bd84`, red `#ff8585` | Success and error indicators with a label or accessible icon |

Reserve the strongest fill for the main action so it stands out in a dense toolbar. Keep secondary actions neutral. Pair selection with a checkmark or a leading rule so color alone never carries the state.

Verify contrast on the actual surface and in every relevant state. Target WCAG AA, including 4.5:1 for normal text and 3:1 for large text and required control boundaries. Use Light Steel for small text on Gunmetal and Light indigo for small links on dark surfaces. Check labeled input values, placeholders, and keyboard focus independently.

### Typography and spacing

- Use Inter Variable across headings, body, labels, and controls. Suggested variable weights are 300, 400, 510, and 590. Start with tracking of `-0.22px` for display, `-0.13px` for body, and `-0.11px` for small text. Use neutral tracking for CTA labels.
- Use Berkeley Mono at weight 400 for code, technical values, and shortcuts. Start at 12–14px and use line heights of 1.3–1.7 depending on the content. Use a monospace fallback when Berkeley Mono is unavailable. Code blocks use dark fills, restrained borders, and syntax highlighting with readable contrast.
- Use 10px for incidental captions, 14px for body, 24px for standard headings, 40–48px for large feature headings, and 64–72px for display. Step large headings down on narrow screens and increase supporting text when needed for legibility.
- Start with a 4px spacing unit. The reference scale is `4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 80, 96, 128`px. Use 8px within components, 12px for a comfortable compact panel, and 24px between related sections or row groups.
- Use 6px radii for standard controls and cards, 2px for small tags, 4px for solid badges, 12px for prominent surfaces, and 9999px for pills.

### Components and states

| Component | Treatment |
| --- | --- |
| Primary app action | Indigo fill, white text, 6px radius, 6px vertical and 12px horizontal padding. Leave 8px between the label and its shortcut. |
| App navigation | Use transparent backgrounds and subdued text for recurring items. Use a 2px radius on compact items and subtle surface shifts for hover or selection. Prominent ghost links can use Porcelain with square edges. Quiet inline controls can use Light Steel with 6px horizontal padding. |
| Marketing CTA | Use a 9999px radius, shadowless surface, and 14px text at weight 510. Use Porcelain fill with Pitch Black text for the primary CTA, including form submission. For secondary actions use `#1a1b1d`, a 1px `rgb(255 255 255 / 7%)` border, and Porcelain text. |
| Standard card | Use Graphite, a 6px radius, 8–12px padding, and a 1px Charcoal Grey edge. |
| Elevated card | Use Deep Slate, a 12px radius, and the inset edge `0 0 0 1px #23252a inset`. Square the bottom corners when the card meets a flush section below. |
| Nested card | Use Pitch Black, a 12px radius, 8px padding, and a flat surface. |
| Outline app input | Use a transparent fill, Porcelain text, a 6px radius, and 12px × 14px padding. Charcoal Grey is the baseline edge. Increase the border contrast where the field boundary identifies the control. |
| Filled form input | Use Gunmetal with a 6–8px radius. Use Light Steel for readable placeholder text and Porcelain for entered values. Place a 12–13px label in Porcelain or Light Steel directly above the field with a 6–8px gap. Use the standard marketing CTA for submit. Supporting copy can sit alongside it in Storm Cloud at about 13px and wrap below on small screens. |
| Badge | Use Gunmetal fill, a 4px radius, 6px horizontal padding, and a readable secondary foreground. |

Use a 2px Light indigo `:focus-visible` outline with a 2px dark gap so it stays distinct even around an indigo button. Use a quiet, muted loading indicator and respect reduced-motion preferences. For empty states, pair Storm Cloud copy with a simple icon where it helps explain the state. Keep chart series muted and use labels alongside any accent that conveys meaning.

### Progress indicators

Use a small progress ring beside a quick filter when people need to compare completion at a glance. Calculate it from the visible set, expose the completed and total counts in its accessible label, and hide the ring for an empty result. Use a labeled line chart for progress over time because a ring only shows the current proportion.

### Keyboard shortcuts

- **Teach commands where people use them.** Show a compact, right-aligned `<kbd>` inside frequently used app buttons and beside the corresponding menu items. For example, a **Create issue** button might show `⌘↵` on macOS or `Ctrl+Enter` elsewhere while the composer is open. Use the app’s actual bindings. For icon buttons, show the hint on hover and keyboard focus, and keep an accessible name.
- **Keep hints truthful.** Derive the label, `aria-keyshortcuts` (such as `Control+Enter`), and key handler from the same command. Route clicks and keys through the same validation and disabled checks so they cannot diverge. If a command has no binding, omit the hint. Keep native button activation and a visible pointer action available.
- **Protect typing.** Scope commands to the active view or topmost dialog. Ignore composition, held-key repeats for one-shot actions, and editable fields unless the command belongs to that editor. Keep single letters scoped to a focused component or allow remapping or disabling them. Avoid browser and OS conflicts. Prevent defaults only when handling the command.
- **Test the result.** In the composer, click Create once, then try the displayed shortcut on a fresh draft. Both should create exactly one issue. Repeat with an invalid draft and a closed composer. Neither should submit. Check that plain Enter still inserts a newline in a multiline field and that closing the dialog restores focus.

### Motion

Start with instant updates. If the change is already obvious or repeated frequently, extra frames just delay the next action. These are starting values for this skill.

| Situation | Treatment | Why |
| --- | --- | --- |
| Keyboard commands, focus, selection, repeated navigation | Instant (0ms) | The user needs to see the current target before the next keystroke. |
| Pointer hover on a button or row | Transition only `background-color 100ms ease-out` on hover-capable devices | A quick tone change confirms the target without moving neighboring items. |
| Occasional pointer-opened popover | Fade opacity over `150ms ease-out` on entry and `100ms ease-in` on exit | The panel appears promptly and clears quickly. Keep focus and input responsive throughout. |

Reverse interrupted transitions from their current value so rapid toggles never jump or queue. Under `prefers-reduced-motion: reduce`, switch these states instantly. Keep the final state legible without animation.

### Layout recipes

- **App shell.** Use full-bleed dark backgrounds. A sticky top bar and left sidebar suit applications with multiple destinations. Keep the main content aligned to shared gutters. On narrow screens, use an adaptive navigation pattern and keep controls comfortably sized.
- **Marketing shell.** Use a shared centered width and gutter system for the header and main sections inside a full-bleed dark canvas. Use a left-aligned hero heading at 64–72px and weight 590. Place a short Storm Cloud subtitle at 13–14px roughly 16–20px below it.
- **Feature text.** On wide screens, try a 40% heading column and a 40% description and link column with the rest used as the gap. Set the heading at 40–48px, weight 590–600, with Porcelain and tight tracking. Let the column determine natural wrapping. In the description, use a Porcelain semibold opening phrase with a Storm Cloud regular continuation in the same paragraph. Keep the section directly on the canvas and stack columns on smaller screens.
- **Editorial rows.** Align title, metadata, and action in three columns. Use 14px Porcelain at weight 590 for titles, 14px Storm Cloud at weight 400 for metadata, and a right-aligned Light indigo link with an underline cue. Separate rows with 1px Muted Ash hairlines. On hover or focus within, use Graphite or Deep Slate with a 6px radius. Use 12px Storm Cloud group labels with about 24px of space above. Reflow metadata and the action into a readable order as space narrows.

## Product showcases

Show the workflow straight on at a readable scale. A task list with an open issue and a working status menu demonstrates what changes when someone acts. Keep live controls flat and skip staged reveals so people can act immediately.

For a component lab, let people change a relevant property and see the result in the component. Include states that expose real behavior, such as keyboard focus, validation or a pending save. Use a static screenshot only when the goal is illustration.

### Radial Fade

Use a radial fade only when a decorative screenshot has a distracting cropped edge. If the useful detail sits at the upper left, apply `mask-image: radial-gradient(ellipse 80% 70% at 0% 0%, black 40%, transparent 145%);` to the image alone. This lets the far edge recede into the canvas. If a label, control or focus ring would fade at any width, remove the mask. For interactive previews and ordinary section boundaries, use a clean edge or a 1px divider.

### 3D Perspective

Use a shallow tilt on a static product illustration when depth helps separate layers. Start with `transform: perspective(900px) rotateX(12deg) rotateY(-12deg);` on the media alone. Flatten it if the far edge becomes difficult to read or the preview is interactive. Keep headings and actions outside the transform.

### Section Blend

Blend adjacent backgrounds when a single story continues across two sections. Use a transition strip between them with `background: linear-gradient(to bottom, #08090a 20%, #23252a 80%);` and match the endpoints to the actual surfaces. Keep text clear of the transition. For distinct tasks, a hairline gives a clearer boundary.
