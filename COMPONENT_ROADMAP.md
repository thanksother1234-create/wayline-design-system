# Reusable component audit

The portable release is the CSS token contract in [Wayline v1.0.0](https://github.com/thanksother1234-create/wayline-design-system/tree/v1.0.0). The [published showcase](https://wayline.rileygr.dev/) at revision [`c434707`](https://github.com/thanksother1234-create/wayline-design-system/commit/c4347075c4647827b5b7199fe59ff24a76c2f571) illustrates the patterns below and includes the Retry focus fix. The shared primitives and version targets in this roadmap are proposals.

## Consumer inventory

| Consumer | Audit coordination | Inventory |
| --- | --- | --- |
| Portfolio | Beacon | CTAs and Lab controls, independent disclosure, image-viewer dialog, project statuses and editorial cards. [Inventory](https://github.com/thanksother1234-create/wayline-design-system/issues/1#issuecomment-8077405411) |
| Relay | Switchboard | Awaiting inventory after release commitments. Check filters, status, dense rows, detail dismissal and responsive cards. |
| Gridiron | Huddle | Actions and labeled fields, modal and disclosure, notices and retry/offline view states, compact panels and text badges. [Inventory](https://github.com/thanksother1234-create/wayline-design-system/issues/1#issuecomment-8077395514) |
| Atlas | Beacon | Route filter buttons, navigation disclosure, mobile drawer focus, metadata badges and editorial surfaces. [Inventory](https://github.com/thanksother1234-create/wayline-design-system/issues/1#issuecomment-8077405411) |
| Optimizer | Forge | Native actions and fields, dialog and disclosure, badges and async notices, panel shells and comparison values. Custom selection has higher migration cost. [Inventory](https://github.com/thanksother1234-create/wayline-design-system/issues/1#issuecomment-8080612564) |

The submitted inventories report recurrence and estimated migration cost. Forge recorded revision `535a7a5`, dark-mode Chromium coverage from 320 to 1366 px and six clean axe scans across empty, populated and dialog states. Light theme and manual screen-reader checks remain open for that inventory. For each candidate, record its reviewed version, variants, dependencies, duplication, migration cost, keyboard and screen-reader behavior, responsive evidence and domain exceptions. Use synthetic examples and generic summaries in this public repository. HomeVo is outside the audit.

## Proposed release sequence

Rank candidates by recurrence first, then maintenance value, portability and migration cost. The four app inventories support reviewing native actions and labeled fields first. [Gauge’s provisional ranking](https://github.com/thanksother1234-create/wayline-design-system/issues/1#issuecomment-8077453016) also separates disclosure from modal behavior and passive badges from live feedback. Confirm the ranking when Relay reports. Each component and each consumer migration gets its own review.

| Rank | Earliest target | Candidate and token mapping | Cost hypothesis |
| --- | --- | --- | --- |
| 1 | 1.1 | Native actions and labeled fields in separate proposals. Use accent/on-accent, control, focus ring, target and radius. | Low where native markup already uses local aliases |
| 2 | 1.2 | Disclosure. Use focus ring, target and spacing for native summary and ordinary links. | Low to medium where consumers share native behavior |
| 3 | 1.2 | Modal dialog shell. Use focus ring, scrim, shadow and panel. | Medium where modal implementations and focus restoration differ |
| 4 | 1.2 | Passive status labels and live feedback as separate patterns. Use success, warning, danger, info, paper and text. | Low for labels, medium for announcement timing and recovery |
| 5 | After inventory | Cards, tables and navigation compositions. Use paper, soft, border, row and spacing. | Medium to high where routing, layout and responsive semantics differ |

Forge’s inventory also supports a later review of a panel shell and a labeled before/after comparison recipe. Confirm a second consumer before publishing these patterns. Leave custom selectors, calculated values and ranking behavior in the consumer until a portable contract has evidence.

### Actions and fields

Start with an actions proposal using a native button and a navigation anchor. Compare primary, secondary, quiet and named icon appearances across enabled, disabled, pending and selected states before choosing an API. Keep selection and async behavior under consumer control. In a separate field proposal, compose a label and native control with optional linked help and error text. Verify native submission and retain input on validation errors. Test keyboard activation, visible focus, 44 px targets, 320 px wrapping, 200% zoom, forced colors and both themes.

### Disclosure

Use native details and summary for inline disclosure. Keep trigger text, content and destinations under consumer control. Test Enter and Space, ordinary Tab order, Escape and focus return where disclosure acts as navigation, and focus at an activated fragment destination.

### Modal dialog

Start with a named native modal for a blocking task. Document the title, optional description, close action, initial focus, Escape, focus containment, return to trigger and narrow-screen overflow. Keep image paging, placement variants and domain controls in consumer compositions until recurrence is established.

### Status and feedback

Propose passive status labels with visible text and neutral, info, success, warning and danger appearances. Document separate patterns for polite live feedback, loading, empty guidance and retryable errors. A filter showing no results can offer a reset. Keep async work and recovery policy in the consumer.

Preserve focus while Retry remains available. If recovery removes a focused Retry control, deliberately focus the recovered content or a useful control in the recovered flow. If the user has already moved focus, leave it there. Keep routine confirmation polite and verify the active element and next Tab. In the published showcase, Retry focuses the Status & feedback heading, announces “Sample loaded.” through the status region, and the next Tab reaches List state. [Independent keyboard verification](https://github.com/thanksother1234-create/wayline-design-system/pull/5#issuecomment-8078607352)

Verify names, announcement timing, forced colors, text wrapping and equivalent status meaning without color.

## Contribute and consume

1. Check the catalog and open a Wayline proposal for a missing reusable primitive. Document consumer evidence, native markup, variants, tokens, states, accessibility and a synthetic example. Keep framework adapters and dependencies out until a demonstrated need is reviewed.
2. Implement and test the primitive in Wayline. Use both themes, narrow and wide layouts, keyboard tests, contrast and relevant screen-reader checks. Mark unreleased examples as proposals until the component passes independent QA and review.
3. Publish an approved tagged release. Additive, compatible primitives use a minor release, compatible fixes a patch, and incompatible token or interface changes a major release. Version estimates above may move as audit evidence comes in.
4. In a separate, approved consumer PR, pin the released component and tokens and compose them with the app’s own routing, session handling, business logic and product data. Record the source release, run app-specific checks and keep a one-change rollback.
