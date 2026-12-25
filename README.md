# Wayline Design System · 1.0.0

A local reference for five product contexts. All data is illustrative and resets on reload or product change. No build, analytics, runtime imports, application API calls or accounts.

## Run

Unzip and enter the wayline-design-system directory. Run `python3 -m http.server 8181 --bind 127.0.0.1` and visit http://127.0.0.1:8181/ in current Chromium. Stop with Ctrl+C. Use a browser with native dialog and popover support. Direct file opening may be blocked by browser policy.

- [Desktop](previews/desktop.png) · [Mobile](previews/mobile.png)
- [Design and migration](DESIGN_SYSTEM.md) · [Rollout and per-app checks](ROADMAP.md) · [Acceptance](ACCEPTANCE.md)
- [Portable tokens](tokens/wayline.css) · [Agent instructions](AGENTS.md) · [Changes](CHANGELOG.md)

Switch product and appearance in the header. Edit the first example row, filter by status and inspect its HTML. Reset discards pending edits. Select color swatches to copy CSS references. The gallery stylesheet is scoped to this document by convention. Copy only the token file into a product after review.

## Verify

In a second terminal from the same directory, with Python 3, Playwright for Python and Chromium:

```sh
python3 -m pip install playwright
# If chromium is absent from PATH
python3 -m playwright install chromium
python3 tests/check.py
# Optional full accessibility pass, test tooling only
npm install --prefix /tmp/wl axe-core@4.14.1
AXE=/tmp/wl/node_modules/axe-core/axe.min.js python3 tests/check.py
```

Tests refresh the two screenshot files. See [verification notes](ACCEPTANCE.md) for coverage and limitations.

## Source custody

This release is for independent review. The archive includes an adjacent Git bundle. To restore history into a fresh directory use `git clone wayline-v1.bundle wayline-review` and verify `git -C wayline-review describe --tags --exact-match` returns `v1.0.0`. No remote, deployment or package is required. Keep the repository private.

## Local security scan

See [how to run the local security scan](LOCAL_SECURITY_SCAN.md).
