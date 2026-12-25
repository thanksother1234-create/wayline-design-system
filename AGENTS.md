# Wayline contributors

This public repository owns the reference and tokens. Keep the reference runnable locally and independent of application runtimes. Require explicit approval for releases, deployments, merges and consumer repository changes. Do not add remote fonts, analytics, auth, credentials, production data or runtime dependencies.

For token contract changes, start in tokens/wayline.css. Update DESIGN_SYSTEM.md, examples, version comment and CHANGELOG.md together. Preserve native semantics, product-specific meaning and keyboard behavior. Run README checks, inspect both screenshots and record limitations. Require independent review before any adoption.

## Reusable components

Check the Wayline catalog before introducing a reusable UI pattern. Use the pinned Wayline release if it already offers the primitive. Otherwise, design, implement, document and test the shareable primitive in Wayline first. See [the contribution process and audit plan](COMPONENT_ROADMAP.md). Keep business logic, domain data and product assemblies in the consumer. Migrate existing patterns incrementally after current release commitments.

## Review and release

Use the `agent:codex: ` commit subject prefix and `agent:codex` PR label for Codex-authored work. Use `agent:dot: ` and `agent:dot` only for verified Dot-authored work. Agent ownership labels record current responsibility. Preserve unrelated labels and human assignees on handoff.

Use `status:in-progress` during implementation and `status:pending-qa` once the exact head, base, acceptance criteria and checks are recorded. Independent QA owns the test result, Dot signs off on the verified head, and Release Operations coordinates approved publication. Reset to pending QA when the head or a materially relevant base changes.

## Future adoption prompt

Only after approval for a named app, use this prompt in that app's own repository.

> Adopt Wayline v1.0.0 on the approved surface only. Vendor the CSS locally and record its version. Map local roles, accent and density. Preserve routing, product identity, authentication and domain semantics. Follow DESIGN_SYSTEM.md and the app’s ROADMAP.md checks in the Wayline release. Test both modes, small screens, keyboard and existing flows. Return a small reviewable diff, screenshots, test evidence and rollback instructions. Stop before merge or deployment.
