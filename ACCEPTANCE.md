# Review checklist · v1.0.0

Automated in cloud Chromium against the local HTTP root:

- [x] All five products in light and dark at 320, 390, 768, 1051 and 1400 CSS pixels without document-level horizontal overflow.
- [x] axe-core 4.14.1 on default gallery states for every mode and product at 320 and 1400. Zero reported violations across 20 scans.
- [x] Reduced transition duration, Escape and focus after drawer, filter, dialog and disclosure, navigation, escaped sample input, filtering, HTML view, retry and page-error capture.
- [x] Inspect desktop portfolio and mobile Relay screenshots.

Independent review and future app gates:

- [ ] Test full Tab and reverse Tab sequences, focus visibility and 200% zoom. Verify touch size on devices and check forced colors.
- [ ] Confirm screen reader names, announcements, table associations, modal containment and restoration in target browsers including Safari and Firefox.
- [ ] Check contrast manually for overlays, hover, selected states and domain-specific colors. Test long translations, reduced motion and text resizing.
- [ ] Confirm unavailable and excluded destinations are absent. Verify only approved links in signed-out and signed-in fixtures. Keep product and session boundaries intact.
- [ ] Run each app's build and regression suite before approval. Attach before/after images, record token version and confirm rollback.

Automated scans cover the initial closed-layer view. They do not establish WCAG conformance. Live apps, production navigation, authentication and direct file URLs were not validated.
