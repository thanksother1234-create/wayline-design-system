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

Use the [public repository](https://github.com/thanksother1234-create/wayline-design-system) for independent review. Verify that `git rev-parse "v1.0.0^{commit}"` returns `ee58a18cf8495031c3564672a8fd941142025019`. The original review archive can also be restored offline with `git clone wayline-v1.bundle wayline-review`.

## Static showcase candidate

Run `node scripts/build-site.mjs` to stage the public gallery and tokens in `dist/`. The build installs no dependencies. It serves the same v1.0.0 token contract as the local reference. On a Git-backed Vercel deployment with system environment variables enabled, `/release.json` reports the source commit and token version.

For `wayline.rileygr.dev`, Release Operations first verifies that a dedicated static project fits the existing account and plan. Use the reviewed revision for a preview, then confirm the exact revision and approved production deployment before attaching the hostname. Use only the subdomain record Vercel specifies. Verify public HTTPS and the release record before notifying the portfolio maintainer. To roll back, restore the previous verified Wayline deployment. For a first publication, detach the Wayline alias and revert only its DNS record.
