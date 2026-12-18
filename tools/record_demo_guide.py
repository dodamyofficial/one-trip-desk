#!/usr/bin/env python3
"""Record the silent 2-minute screen-guide video for One Trip Desk.

Opens the live site in headless Chromium (Playwright), follows the 7 beats of
docs/DEMO-VIDEO.md with a visible pointer, records video, then burns the English
narration captions (ASS, libass) and writes docs/demo-guide-en.mp4 + .srt.

Usage: python3 tools/record_demo_guide.py
"""
import json
import shutil
import subprocess
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

URL = "https://one-trip-desk-dodamy.netlify.app/"
ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
RAW = Path("/workspace/tmp/otd-video-raw")
BEATS = [
    (0, 23, "1/7 · The problem"),
    (23, 44, "2/7 · Pick a life event"),
    (44, 63, "3/7 · Sourced numbers"),
    (63, 80, "4/7 · A deputy goes"),
    (80, 95, "5/7 · What to say"),
    (95, 109, "6/7 · The assistant"),
    (109, 113, "7/7 · One trip"),
]
# (start, end, caption) — the same words as the narration in docs/DEMO-VIDEO.md
CAPTIONS = [
    (0, 11, "In Korea, the papers for a life event live at three counters\nand three websites: a residents register copy, a family certificate,\na seal certificate, a building register."),
    (11, 23, "The fees differ. A relative can collect some, but not apply online.\nOne, only you can collect. So people lose a morning, and bring the wrong paper."),
    (23, 33, "This is One Trip Desk. I pick what I am doing:\nmoving home ticks three certificates, and the plan appears."),
    (33, 44, "Two can be issued online tonight, for free. One needs the community centre:\nsix hundred won, one visit. It saves a visit and nine hundred won."),
    (44, 54, "Every number comes from a table with a source on every row:\nGovernment24, the family register system, Hometax, city fee pages."),
    (54, 63, "And the page says the day it was checked. The arithmetic is code, not a model.\nThe extra steps are listed too."),
    (63, 72, "If someone goes for me, the online portals stop being an option,\nso those papers move to the counter."),
    (72, 80, "And a signature confirmation, which only I can apply for,\ncomes back as a blocker, not counted in the trip."),
    (80, 88, "Here is what to say at the window.\nThe fee in the sentence is the fee in the plan."),
    (88, 95, "Press Read aloud, and the browser reads it in Korean.\nThat helps when small print is hard."),
    (95, 103, "The assistant uses the visitor's own model key and the same page actions,\nso it cannot invent a fee."),
    (103, 109, "Other agent sites call its three public reads through the action bridge."),
    (109, 113, "One trip, not four. Thank you."),
]
DURATION = 113.0
FPS = 25

CURSOR_JS = r"""
(() => {
  const ZOOM = 1.5;
  function make() {
    document.documentElement.style.zoom = String(ZOOM);
    if (document.getElementById('otd-demo-cursor')) return;
    const dot = document.createElement('div');
    dot.id = 'otd-demo-cursor';
    dot.style.cssText = 'position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;'
      + 'background:rgba(20,81,74,0.28);border:3px solid #14514a;pointer-events:none;z-index:2147483647;'
      + 'transition:width .12s ease,height .12s ease,margin .12s ease;';
    document.documentElement.appendChild(dot);
    window.addEventListener('mousemove', (e) => {
      dot.style.transform = 'translate(' + (e.clientX / ZOOM) + 'px,' + (e.clientY / ZOOM) + 'px)';
    }, true);
    window.addEventListener('mousedown', () => {
      dot.style.width = '40px'; dot.style.height = '40px'; dot.style.margin = '-20px 0 0 -20px';
    }, true);
    window.addEventListener('mouseup', () => {
      dot.style.width = '26px'; dot.style.height = '26px'; dot.style.margin = '-13px 0 0 -13px';
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', make);
  else make();
})();
"""


def ass_time(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def srt_time(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    ms = int(round((sec - int(sec)) * 1000))
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_subs():
    ass = [
        "[Script Info]",
        "ScriptType: v4.00+",
        "PlayResX: 1920",
        "PlayResY: 1080",
        "WrapStyle: 2",
        "ScaledBorderAndShadow: yes",
        "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        "Style: Cap,Pretendard,46,&H00FFFFFF,&H00FFFFFF,&H33000000,&H00000000,-1,0,0,0,100,100,0,0,3,14,0,2,150,150,44,1",
        "Style: Cue,Pretendard,28,&H00FFFFFF,&H00FFFFFF,&H66000000,&H00000000,0,0,0,0,100,100,0,0,3,10,0,1,32,32,44,1",
        "",
        "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    for start, end, label in BEATS:
        ass.append(f"Dialogue: 0,{ass_time(start)},{ass_time(end)},Cue,,0,0,0,,{label}")
    for start, end, text in CAPTIONS:
        ass_line = text.replace(chr(10), chr(92) + "N")
        ass.append(f"Dialogue: 1,{ass_time(start)},{ass_time(end)},Cap,,0,0,0,,{ass_line}")
    (DOCS / "demo-guide-en.ass").write_text("\n".join(ass) + "\n", encoding="utf-8")

    srt = []
    for i, (start, end, text) in enumerate(CAPTIONS, 1):
        srt.append(f"{i}\n{srt_time(start)} --> {srt_time(end)}\n{text}\n")
    (DOCS / "demo-guide-en.srt").write_text("\n".join(srt) + "\n", encoding="utf-8")


def main():
    if RAW.exists():
        shutil.rmtree(RAW)
    RAW.mkdir(parents=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        ctx = browser.new_context(
            viewport={"width": 1920, "height": 1080},
            device_scale_factor=1,
            record_video_dir=str(RAW),
            record_video_size={"width": 1920, "height": 1080},
        )
        page = ctx.new_page()
        page.add_init_script(CURSOR_JS)
        t0 = time.monotonic()
        page.goto(URL, wait_until="load")
        page.wait_for_function("() => (document.querySelector('#plan-summary')?.textContent || '').includes('visit')")
        page.wait_for_function("() => { const s = document.querySelector('#assistant-status')?.textContent || ''; return s && !s.includes('Connecting'); }", timeout=20000)
        page.wait_for_timeout(600)
        page.mouse.move(1520, 930)
        page.wait_for_timeout(200)
        base = time.monotonic()  # beat 1 starts here
        print(f"ready after {base - t0:.2f}s")

        def at(sec):
            target = base + sec
            now = time.monotonic()
            if target > now:
                time.sleep(target - now)

        def box_center(locator):
            page.wait_for_timeout(50)
            box = locator.bounding_box()
            if not box:
                raise RuntimeError("no bounding box")
            return box["x"] + box["width"] / 2, box["y"] + box["height"] / 2

        def glide_click(locator):
            x, y = box_center(locator)
            page.mouse.move(x, y, steps=14)
            page.wait_for_timeout(140)
            page.mouse.down()
            page.wait_for_timeout(80)
            page.mouse.up()

        def glide_hover(locator):
            x, y = box_center(locator)
            page.mouse.move(x, y, steps=16)

        def scroll_top(sel, gap=100):
            page.evaluate(
                "([sel, gap]) => { const el = document.querySelector(sel); if (!el) return;"
                " window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - gap), behavior: 'smooth' }); }",
                [sel, gap],
            )

        def scroll_center(sel):
            page.evaluate(
                "(sel) => { const el = document.querySelector(sel); if (!el) return;"
                " const r = el.getBoundingClientRect();"
                " window.scrollTo({ top: Math.max(0, r.top + window.scrollY - window.innerHeight / 2 + r.height / 2), behavior: 'smooth' }); }",
                sel,
            )

        def scroll_center_handle(locator):
            handle = locator.element_handle()
            page.evaluate("(el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' })", handle)

        # ---- Beat 1 (0-23): the problem ----
        at(0.0)
        page.mouse.move(1520, 930)
        at(8.5)
        scroll_top("#step1", 95)
        at(17.0)
        scroll_center("#doc-list")

        # ---- Beat 2 (23-44): pick a life event ----
        at(23.0)
        scroll_top("#step1", 95)
        at(24.4)
        glide_click(page.get_by_role("button", name="Checking a lease"))
        at(27.0)
        glide_click(page.get_by_role("button", name="Moving home"))
        at(27.9)
        scroll_top("#plan-heading", 95)
        at(37.5)
        scroll_center("#plan .total")
        at(41.5)
        scroll_center("#plan .event-steps")

        # ---- Beat 3 (44-63): sourced numbers ----
        at(44.0)
        scroll_center("#plan .event-steps")
        at(54.5)
        scroll_center("#plan .total")

        # ---- Beat 4 (63-80): a deputy goes ----
        at(63.3)
        scroll_top("#step2", 95)
        at(64.9)
        glide_click(page.locator("#mode-proxy"))
        at(67.0)
        scroll_center("#doc-list")
        at(68.6)
        glide_click(page.locator("#doc-list label", has_text="Signature confirmation"))
        at(70.2)
        scroll_top("#plan-heading", 95)
        at(74.5)
        scroll_center_handle(page.locator("#plan h3", has_text="only the person"))
        at(77.0)
        scroll_center("#plan .total")

        # ---- Beat 5 (80-95): what to say ----
        at(80.3)
        scroll_top("#script-heading", 105)
        at(86.0)
        glide_hover(page.locator("#read-aloud"))
        at(88.3)
        scroll_center("#script .before")

        # ---- Beat 6 (95-109): the assistant ----
        at(95.3)
        scroll_top("#assistant-heading", 95)
        at(100.5)
        scroll_center("#agent-app")
        at(104.2)
        scroll_center_handle(page.locator("text=6 website actions connected").first)
        at(107.0)
        scroll_center_handle(page.locator("#agent-app [data-ns-slot='settings'], #agent-app .ns-settings").first)

        # ---- Beat 7 (109-113): one trip ----
        at(109.0)
        page.evaluate("window.scrollTo(0, 0)")
        page.mouse.move(1560, 930, steps=10)
        at(113.0)
        ended = time.monotonic() - base
        print(f"ended at {ended:.2f}s")
        ctx.close()
        browser.close()

    raw = next(RAW.glob("*.webm"))
    info = {"ready": 0.0, "ended": ended}
    write_subs()

    # Trim so that beat 1 (page ready) is at 0:00, burn captions, encode H.264 MP4.
    trim = max(0.0, (base - t0) - 0.05)
    out = DOCS / "demo-guide-en.mp4"
    cmd = [
        "ffmpeg", "-y", "-ss", f"{trim:.3f}", "-t", f"{DURATION:.3f}", "-i", str(raw),
        "-vf", f"ass={DOCS / 'demo-guide-en.ass'}",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-r", str(FPS), "-movflags", "+faststart", "-an", str(out),
    ]
    print(" ".join(cmd))
    subprocess.run(cmd, check=True)
    print("wrote", out, out.stat().st_size)
    (RAW / "info.json").write_text(json.dumps(info))


if __name__ == "__main__":
    main()
