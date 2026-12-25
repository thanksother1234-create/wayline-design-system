# Wayline · Foundation 1.0.0

## Identity

The W traces a path between two valleys. A single point marks the turn. Pair mark.svg with “Wayline” in bold system sans, tracking −0.05em, with half a letter of clear space. Use a 38px mark in the reference header, minimum 24px standalone. Keep its square proportions and ink tile (#063733), mint line (#7AF3CA) and white point intact. When paired with text use empty alt. Standalone links need an accessible destination name. The contour drawing belongs to the reference cover. Products retain their own names and marks.

Use short task labels, explicit verbs and factual states. “Check the pasted item” is more useful than “Something went wrong.” Keep editorial language respectful and historical sources separate from interface hints.

## Portable contract

Copy tokens/wayline.css intact and record the release in the consuming repo. It declares variables and color scheme only. Set both attributes on the same element, preferably html. For a scoped preview set both again on the preview root. Keep the existing app's theme choice, including its system default. Light is the fallback.

```html
<link rel="stylesheet" href="/styles/wayline.css">
<section data-mode="dark" data-product="relay">
  <button class="apply">Apply filters</button>
</section>
```

```css
.apply {
  color: var(--wl-on-accent);
  background: var(--wl-accent);
  border: 1px solid transparent;
  border-radius: var(--wl-radius);
  padding: var(--wl-2) var(--wl-4);
  min-height: var(--wl-target);
}
.apply:focus-visible { outline: var(--wl-ring); outline-offset: 3px; }
.issue td { padding-block: var(--wl-row); }
```

Names follow `--wl-role`. Day and night are product inputs. Consume accent and on-accent as a pair. Use paper on canvas, soft for grouping, text for content, muted for secondary text. Border is decorative. Control marks required field boundaries. Pair success, warning, danger and info with words. Check 4.5:1 for normal text, 3:1 for large text and meaningful interface edges against adjacent surfaces. Use a canvas gap around the focus ring. Never suppress forced colors.

| data-product | light / dark accent | row padding at 16px | intent |
|---|---|---|---|
| portfolio | #006C60 / #67E2C7 | 18px | spacious project index |
| relay | #4846BA / #B7BAFF | 10px | indigo work queue |
| gridiron | #136537 / #89E7A3 | 14px | touch-first boards |
| optimizer | #924600 / #FFC074 | 12px | compact comparisons |
| atlas | #854435 / #FFB29C | 20px | serif editorial headings |

These are suggested mappings. Preserve team colors, route keys and game rarity colors as separate domain meanings. Adjust product inputs after contrast checks. Never derive status from accent.

## Rhythm

Use system sans for body and controls, heading for editorial overrides and mono for code. At a 16px root, small 13px supports metadata, label 14px names controls, body 16px covers reading and inputs, title 24px sections and display 32–60px the page title. Use 1.55 line height for prose, 1.2 for headings. Allow wrapping and zoom. Limit prose to 65ch and page content to 72rem plus fluid 1–3.5rem gutters. Space steps 1–7 resolve to 4, 8, 12, 16, 24, 32 and 48px. Radius, panel and pill distinguish controls, containers and badges. Use flat borders at rest, shadow for floating content and scrim behind a modal.

## Interaction rules

| Pattern | Required behavior |
|---|---|
| Actions | Primary commits, secondary cancels or resets, underlined link navigates. Hover and active provide extra cues. Use native disabled and explain blocked work nearby. Name icon buttons. |
| Fields | Visible label plus native input or select. Preserve values on error, connect help with aria-describedby, set aria-invalid on failure. Enter submits forms. Avoid auto-submit for consequential choices. |
| Disclosure | Use details/summary for stacked destinations. Enter or Space toggles. Escape closes and restores summary focus. For a transient filter use a named button and native popover, light dismissal and Escape. Keep ordinary links in Tab order. |
| Header | Child apps use a modest “Back to portfolio” link to https://rileygr.dev/ and “Explore projects” disclosure next to local identity. Keep tabs, account controls and page title intact. On narrow screens move secondary links into the menu. Omit unavailable and current destinations entirely. Include only verified public Relay, Gridiron or Atlas entry points. Hold PoE until separately cleared. Keep the portfolio's own project registry. Never include credentials, return-state parameters or cross-site session data. Gallery links are local simulations. |
| Cards and tables | One clear title per card. Use table headings and an accessible name. Keep status text beside color. Wrap narrow two-column lists. Convert complex queues to labeled cards on small screens, preserving sort, filters and row actions. |
| Feedback | Use a persistent warning with a corrective action. Announce routine toast confirmation politely without moving focus. Reserve role=alert for urgent changes. Give loading a label, empty results a next action and errors a retry. Keep essential information available after toasts clear. |
| Layers | Use showModal with a title, explicit close, sensible initial focus and native Escape. Return focus to the trigger. A nonmodal navigation drawer closes on Escape, outside click or focus departure. Keep background reachable for nonmodal UI. |
| Responsive | At 1050px the reference sidebar collapses. At 760px cards stack. Keep 44px touch targets, fluid widths, visible focus below sticky chrome and no page overflow at 320px. Preserve accessible pan/zoom alternatives for maps and grids. |
| Motion | Use fast 140ms for local feedback and slow 240ms for optional panel movement with ease. Both resolve to zero for reduced motion. Never delay state changes or animate foreground and background colors separately. |

## Migration

Inventory existing aliases and capture both themes before changes. Map local variables such as `--surface:var(--wl-paper)` first. Migrate one page and its states per review. Reuse native framework elements and existing routing. Gallery markup illustrates semantics and depends on local handlers. Keep gallery.css and gallery.js out of application bundles. Review visual differences, keyboard flows and domain accents. Roll back by reverting the isolated change. Upgrade by comparing the vendored CSS against the next tag, then rerun acceptance. Removing or changing token meaning requires a major version. Additive tokens are minor and compatible fixes are patches.
