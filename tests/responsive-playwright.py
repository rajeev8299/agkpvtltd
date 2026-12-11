"""
Automated Playwright Responsive QA Suite for the AGK Real Estate Platform.

Verifies:
- All 18 required desktop, ultrawide, 2K, 4K, laptop, tablet, and smartphone viewports
- Portrait & landscape orientations plus intermediate split-screen widths
- Browser zoom levels (80%, 100%, 125%, 150%, 200%)
- Document horizontal overflow (scrollWidth <= innerWidth)
- Major interactive/structural elements staying inside viewport bounds
- Broken/unloaded images, console errors, and failed same-origin network requests
- Header mobile drawer toggle and route rendering across core pages
"""

from __future__ import annotations

import os
import sys
from playwright.sync_api import sync_playwright

BASE_URL = os.environ.get("PLAYWRIGHT_BASE_URL", "http://127.0.0.1:3000")

VIEWPORTS = [
    (320, 568),
    (360, 800),
    (375, 812),
    (390, 844),
    (414, 896),
    (480, 900),
    (600, 960),
    (768, 1024),
    (820, 1180),
    (1024, 768),
    (1280, 800),
    (1366, 768),
    (1440, 900),
    (1600, 900),
    (1920, 1080),
    (2560, 1440),
    (3440, 1440),
    (3840, 2160),
    # Intermediate & landscape checks
    (568, 320),   # Small phone landscape
    (844, 390),   # Modern iPhone landscape
    (1100, 720),  # Split-screen / intermediate laptop
]

ROUTES = [
    "/",
    "/about",
    "/projects",
    "/projects/the-skyline-residences",
    "/investment",
    "/market-growth",
    "/portfolio",
    "/sustainability",
    "/contact",
    "/blog",
    "/login",
    "/register",
]

ZOOM_LEVELS = [0.8, 1.0, 1.25, 1.5, 2.0]


def check_page_metrics(page, route: str, width: int, height: int, zoom: float = 1.0) -> list[str]:
    issues: list[str] = []

    metrics = page.evaluate(
        """() => {
            const docEl = document.documentElement;
            const sw = docEl.scrollWidth;
            const iw = window.innerWidth;
            const body = document.body;

            // Collect loaded img status
            const imgs = Array.from(document.querySelectorAll('img')).map((img) => {
                const r = img.getBoundingClientRect();
                return {
                    src: img.currentSrc || img.getAttribute('src') || '',
                    complete: img.complete,
                    naturalWidth: img.naturalWidth,
                    visible: r.width > 0 && r.height > 0,
                };
            });

            // Check top-level header controls don't overflow right edge
            const header = document.querySelector('header');
            const headerRect = header ? header.getBoundingClientRect() : null;
            const headerLinks = header ? Array.from(header.querySelectorAll('a, button')).filter(el => {
                const st = window.getComputedStyle(el);
                const r = el.getBoundingClientRect();
                return st.display !== 'none' && st.visibility !== 'hidden' && r.width > 0 && r.height > 0;
            }).map(el => {
                const r = el.getBoundingClientRect();
                return { text: (el.textContent || '').trim(), left: r.left, right: r.right, height: r.height };
            }) : [];

            // Check real overflowing child boxes (excluding intentionally scrollable table containers)
            const overflowingChildren = [];
            const candidates = document.querySelectorAll('main, section, article, form, header, footer, nav, h1, h2, h3, button, a');
            for (const el of candidates) {
                const st = window.getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden') continue;
                // Skip full-bleed background images/wrappers clipped intentionally inside overflow-hidden hero/cards
                if (el.closest('[class*="overflow-hidden"]') || el.closest('[class*="overflow-x-auto"]')) continue;
                const r = el.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) continue;
                if (r.right > iw + 4 || r.left < -4) {
                    overflowingChildren.push({
                        tag: el.tagName,
                        cls: (el.className || '').toString().slice(0, 60),
                        text: (el.textContent || '').trim().slice(0, 40),
                        left: Math.round(r.left),
                        right: Math.round(r.right),
                        iw
                    });
                    if (overflowingChildren.length >= 5) break;
                }
            }

            const h1 = document.querySelector('h1');
            const h1Size = h1 ? parseFloat(window.getComputedStyle(h1).fontSize) : null;
            const bodySize = parseFloat(window.getComputedStyle(body).fontSize);

            return { sw, iw, imgs, headerRect: headerRect ? { width: headerRect.width, right: headerRect.right } : null, headerLinks, overflowingChildren, h1Size, bodySize };
        }"""
    )

    if metrics["sw"] > metrics["iw"] + 1:
        issues.append(
            f"OVERFLOW {route} @ {width}x{height} (zoom={zoom}): scrollWidth={metrics['sw']} > innerWidth={metrics['iw']}"
        )

    for child in metrics["overflowingChildren"]:
        issues.append(
            f"ELEMENT_EXCEEDS_VIEWPORT {route} @ {width}x{height} (zoom={zoom}): <{child['tag']}> left={child['left']} right={child['right']} iw={child['iw']} text='{child['text']}'"
        )

    for link in metrics["headerLinks"]:
        if link["right"] > metrics["iw"] + 2 or link["left"] < -2:
            issues.append(
                f"HEADER_OUT_OF_BOUNDS {route} @ {width}x{height} (zoom={zoom}): '{link['text']}' right={link['right']:.1f} iw={metrics['iw']}"
            )

    if metrics["h1Size"] is not None and metrics["bodySize"] is not None:
        if metrics["h1Size"] < metrics["bodySize"]:
            issues.append(
                f"TYPE_SCALE {route} @ {width}x{height}: h1 ({metrics['h1Size']}px) smaller than body ({metrics['bodySize']}px)"
            )

    if zoom == 1.0:
        # Reset zoom shouldn't matter here, check visible images loaded cleanly if online
        for img in metrics["imgs"]:
            if img["visible"] and img["complete"] and img["naturalWidth"] == 0:
                # Note external Unsplash URLs may be blocked in offline environments; log clearly
                if img["src"].startswith(BASE_URL) or img["src"].startswith("/"):
                    issues.append(f"BROKEN_LOCAL_IMG {route} @ {width}x{height}: {img['src']}")

    return issues


def main() -> int:
    all_issues: list[str] = []
    checks_run = 0

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        console_errors: list[str] = []
        failed_local_requests: list[str] = []

        def on_console(msg):
            if msg.type == "error":
                txt = msg.text
                # Ignore external Unsplash network errors if offline/firewalled, flag all app errors
                if "unsplash.com" not in txt.lower() and "maps.google.com" not in txt.lower():
                    console_errors.append(txt)

        def on_request_failed(req):
            if req.url.startswith(BASE_URL):
                failure = str(req.failure or "")
                # Ignore benign Chrome cancellation during viewport resize/srcset reselection
                if "ERR_ABORTED" not in failure:
                    failed_local_requests.append(f"{req.url}: {failure}")

        def on_response(resp):
            if resp.url.startswith(BASE_URL) and resp.status >= 500:
                failed_local_requests.append(f"HTTP {resp.status} {resp.url}")

        page.on("console", on_console)
        page.on("requestfailed", on_request_failed)
        page.on("response", on_response)

        # 1. Test Homepage across ALL 21 viewports (18 standard + 3 intermediate/landscape)
        page.goto(f"{BASE_URL}/", wait_until="domcontentloaded", timeout=30000)
        page.wait_for_timeout(400)
        for width, height in VIEWPORTS:
            page.set_viewport_size({"width": width, "height": height})
            page.wait_for_timeout(120)
            issues = check_page_metrics(page, "/", width, height)
            all_issues.extend(issues)
            checks_run += 1

        # 2. Test mobile menu interaction at 320x568 and 390x844
        for w, h in [(320, 568), (390, 844)]:
            page.set_viewport_size({"width": w, "height": h})
            page.wait_for_timeout(120)
            open_btn = page.get_by_role("button", name="Open menu")
            if not open_btn.is_visible():
                all_issues.append(f"MOBILE_MENU_HIDDEN @ {w}x{h}")
            else:
                open_btn.click()
                page.wait_for_timeout(150)
                if not page.get_by_role("link", name="Ongoing Projects").first.is_visible():
                    all_issues.append(f"MOBILE_DRAWER_FAILED_TO_OPEN @ {w}x{h}")
                close_btn = page.get_by_role("button", name="Close menu")
                close_btn.click()
                page.wait_for_timeout(120)
            checks_run += 1

        # 3. Test browser zoom reflow across 80%, 100%, 125%, 150%, 200%
        # Real browser zoom scales effective CSS viewport width by 1/zoom with matching DPR
        for base_w, base_h in [(1440, 900), (390, 844)]:
            for z in ZOOM_LEVELS:
                eff_w = max(320, round(base_w / z))
                eff_h = max(320, round(base_h / z))
                zoom_ctx = browser.new_context(
                    viewport={"width": eff_w, "height": eff_h},
                    device_scale_factor=z,
                )
                zoom_page = zoom_ctx.new_page()
                zoom_page.goto(f"{BASE_URL}/", wait_until="domcontentloaded", timeout=30000)
                zoom_page.wait_for_timeout(150)
                issues = check_page_metrics(zoom_page, "/", eff_w, eff_h, zoom=z)
                all_issues.extend(issues)
                checks_run += 1
                zoom_ctx.close()

        # 4. Test all core routes at key breakpoints (320px phone, 768px tablet, 1440px laptop, 2560px 2K, 3840px 4K)
        key_viewports = [(320, 568), (768, 1024), (1024, 768), (1440, 900), (2560, 1440), (3840, 2160)]
        for route in ROUTES[1:]:
            resp = page.goto(f"{BASE_URL}{route}", wait_until="domcontentloaded", timeout=30000)
            if not resp or resp.status >= 400:
                all_issues.append(f"ROUTE_HTTP_ERROR {route}: status={resp.status if resp else 'none'}")
                continue
            page.wait_for_timeout(200)
            for width, height in key_viewports:
                page.set_viewport_size({"width": width, "height": height})
                page.wait_for_timeout(80)
                issues = check_page_metrics(page, route, width, height)
                all_issues.extend(issues)
                checks_run += 1

        # 5. Test custom 404 route cleanly renders & doesn't expose directory listing
        # Detach general console listener since navigating to an intentional 404 logs a browser 404 resource error
        page.remove_listener("console", on_console)
        resp_404 = page.goto(f"{BASE_URL}/definitely-missing-page", wait_until="domcontentloaded")
        if not resp_404 or resp_404.status != 404:
            all_issues.append(f"CUSTOM_404_STATUS: expected 404, got {resp_404.status if resp_404 else 'none'}")
        all_issues.extend(check_page_metrics(page, "/definitely-missing-page", 390, 844))
        checks_run += 1

        browser.close()

    if console_errors:
        all_issues.extend([f"CONSOLE_ERROR: {err}" for err in console_errors[:10]])
    if failed_local_requests:
        all_issues.extend([f"LOCAL_NETWORK_FAIL: {req}" for req in failed_local_requests[:10]])

    print(f"Playwright responsive checks executed: {checks_run}")
    print(f"Total issues detected: {len(all_issues)}")
    for item in all_issues:
        print("ISSUE:", item)

    return 1 if all_issues else 0


if __name__ == "__main__":
    sys.exit(main())
