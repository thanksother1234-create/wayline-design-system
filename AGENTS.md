# Wayline contributors

This repository owns the reference and tokens. Keep it private, local and independent of application runtimes. Never deploy, publish, merge or modify consumer repositories from this task. Do not add remote fonts, analytics, auth, credentials, production data or runtime dependencies.

Change the contract in tokens/wayline.css first. Update DESIGN_SYSTEM.md, examples, version comment and CHANGELOG.md together. Preserve native semantics, product-specific meaning and keyboard behavior. Run README checks, inspect both screenshots and record limitations. Require independent review before any adoption.

## Future adoption prompt

Only after approval for a named app, use this prompt in that app's own repository.

> Adopt Wayline v1.0.0 on the approved surface only. Vendor the CSS locally and record its version. Map local roles, accent and density. Preserve routing, product identity, authentication and domain semantics. Follow DESIGN_SYSTEM.md and the app’s ROADMAP.md checks in the Wayline release. Test both modes, small screens, keyboard and existing flows. Return a small reviewable diff, screenshots, test evidence and rollback instructions. Stop before merge or deployment.
