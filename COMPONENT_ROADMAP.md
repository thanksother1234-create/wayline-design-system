# Reusable component audit

The released baseline is [Wayline v1.0.0](https://github.com/thanksother1234-create/wayline-design-system/tree/v1.0.0). It supplies a CSS token contract and reference examples. This roadmap proposes candidates for future releases. Compass will confirm the ranking with consumer evidence after each team’s existing release commitments clear.

## Consumer inventory

| Consumer | Audit coordination | Inspect after release commitments |
| --- | --- | --- |
| Portfolio | Beacon | Project cards, link actions, filter and empty states at the pilot surface |
| Relay | Switchboard | Status labels, filters, dense rows, detail dismissal and responsive cards |
| Gridiron | Huddle | Touch actions, invited and signed-in controls using fixtures, dense board and card patterns |
| Atlas | Beacon | Editorial cards, legend and route navigation, keyboard disclosure behavior |
| Optimizer | Forge | Validation, comparison tables and loading, empty and error states |

For each finding, report the reviewed version, a generic pattern name, recurrence, current variants, keyboard and screen-reader behavior, responsive evidence, dependencies, duplication and migration cost. Record missing coverage and domain exceptions. Use synthetic examples and generic summaries in this public repository. HomeVo is outside the audit.

## Proposed release sequence

Rank candidates by recurrence first, then maintenance value, portability and migration cost. The ranking below is provisional. Each component and each consumer migration gets its own review.

| Rank | Earliest target | Candidate and token mapping | Cost hypothesis |
| --- | --- | --- | --- |
| 1 | 1.1 | Actions and fields. Use accent/on-accent, control, focus ring, target and radius. | Low for native markup already using local aliases |
| 2 | 1.1 | Status and feedback. Use success, warning, danger, info, surface and text tokens. | Low for passive labels, medium for announcement timing |
| 3 | 1.2 | Disclosure and dialog. Use focus ring, scrim, shadow and panel tokens. | Medium where apps manage focus restoration |
| 4 | 1.2 | Cards, tables and navigation. Use paper, soft, border, row and spacing tokens. | Medium to high when routing, filtering or layouts differ |

### Actions and fields

Propose a native button with primary and secondary appearances, and an anchor for navigation. A label and input compose with optional help and error text. Examples include a primary submit action with a secondary reset, and a required field with inline validation. Keep disabled semantics native, retain input on validation errors, link error text programmatically and let Enter submit. Check visible focus, 44 px action targets, wrapping at 320 px, dark/light contrast and keyboard activation.

### Status and feedback

Propose passive status labels with a visible text value and neutral, info, success, warning and danger appearances. Provide separate patterns for loading text, empty guidance and retryable errors. A filter showing no results can offer a reset. A failed load can offer a retry button without moving focus. Verify accessible names, announcement timing, muted and forced-color readability, wrapping, and that color can be removed without losing meaning.

### Disclosure and dialog

Start with native details and summary for inline disclosure and a named modal dialog for blocking interaction. A disclosure can show related actions, and a dialog can confirm a consequential action. Document initial focus, Escape, focus containment, return to trigger and narrow-screen overflow. Defer shared table-to-card conversion and navigation until the audit shows which semantics can stay stable across consumers.

## Contribute and consume

1. Check the catalog and open a Wayline proposal for a missing reusable primitive. Document consumer evidence, native markup, variants, tokens, states, accessibility and a synthetic example. Keep framework adapters and dependencies out until a demonstrated need is reviewed.
2. Implement and test the primitive in Wayline. Use both themes, narrow and wide layouts, keyboard tests, contrast and relevant screen-reader checks. Mark unreleased examples as proposals until the component passes independent QA and review.
3. Publish an approved tagged release. Additive, compatible primitives use a minor release, compatible fixes a patch, and incompatible token or interface changes a major release. Version estimates above may move as audit evidence comes in.
4. In a separate, approved consumer PR, pin the released component and tokens and compose them with the app’s own routing, session handling, business logic and product data. Record the source release, run app-specific checks and keep a one-change rollback.
