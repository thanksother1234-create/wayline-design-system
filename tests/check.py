"""Run against a loopback server. Set AXE to a local axe.min.js for full scans."""
import os
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(viewport={"width": 1400, "height": 940})
    page.set_default_timeout(3500)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto("http://127.0.0.1:8181/")
    if os.getenv("AXE"):
        page.add_script_tag(path=os.environ["AXE"])
    page.screenshot(path="previews/desktop.png")
    for width in [1400, 1051, 768, 390, 320]:
        page.set_viewport_size({"width": width, "height": 800})
        for mode in ["light", "dark"]:
            page.click(f"[data-mode-btn={mode}]")
            for key in ["portfolio", "relay", "gridiron", "optimizer", "atlas"]:
                page.select_option("#product", key)
                assert page.get_attribute("html", "data-product") == key
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, key)
                if width == 320 and mode == "dark" and key == "relay":
                    page.screenshot(path="previews/mobile.png")
                if os.getenv("AXE") and width in [320, 1400]:
                    failures = page.evaluate("""async()=> (await axe.run()).violations.map(
                      v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])""")
                    assert not failures, (width, mode, key, failures)
        print(width, "passed", flush=True)
    page.emulate_media(reduced_motion="reduce")
    assert page.eval_on_selector("#menu","b=>getComputedStyle(b).transitionDuration") == "0s"
    def escape(trigger):
        page.focus(trigger)
        page.keyboard.press("Enter")
        page.keyboard.press("Escape")
        page.wait_for_function("s=>document.activeElement.matches(s)", arg=trigger)
    escape("#menu")
    escape("#filters")
    escape("#open")
    escape("summary")
    page.click("#menu")
    page.click('aside a[href="#playground"]')
    assert page.url.endswith("#playground")
    page.fill("#name", "<test>")
    page.select_option("#status", "Draft")
    page.click("#sample .primary")
    assert page.inner_text("tbody td") == "<test>"
    page.click("#filters")
    page.select_option("#choice", "Ready")
    page.click("#filter button")
    assert page.locator("tbody tr").count() == 2
    page.click("#source")
    assert page.is_visible("#html") and not page.is_visible("#sample")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.click("#preview")
    for width in [390, 1400]:
        page.set_viewport_size({"width": width, "height": 800})
        page.select_option("#state", "Error")
        page.focus("#state")
        page.keyboard.press("Tab")
        assert page.locator("#retry:focus").count() == 1
        page.keyboard.press("Enter")
        assert page.locator("#feedback-title:focus-visible").count() == 1
        assert page.inner_text("#message[role=status]") == "Sample loaded."
        assert not page.is_visible("#retry")
        page.keyboard.press("Tab")
        assert page.locator("#state:focus").count() == 1

        page.focus("#navigation summary")
        page.keyboard.press("Enter")
        page.keyboard.press("Tab")
        assert page.locator("#dest a:focus").count() == 1
        page.keyboard.press("Enter")
        assert page.url.endswith("#playground")
        assert not page.locator("#navigation details[open]").count()
        assert page.locator("#playground:focus-visible").count() == 1
        page.keyboard.press("Tab")
        assert page.locator("#preview:focus").count() == 1

    page.set_viewport_size({"width": 390, "height": 800})
    page.focus("#menu")
    page.keyboard.press("Enter")
    page.focus('aside a[href="#playground"]')
    page.keyboard.press("Enter")
    assert page.get_attribute("#menu", "aria-expanded") == "false"
    assert page.locator("#playground:focus-visible").count() == 1
    page.keyboard.press("Tab")
    assert page.locator("#preview:focus").count() == 1
    assert not errors, errors
    print("Interaction checks passed")
    browser.close()
