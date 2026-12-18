# Devpost submission — One Trip Desk

**Hackathon:** Open Agentic Web Challenge (Cognizant) · Devpost
**Deadline:** 2027-01-11 16:00 UTC = **2027-01-12 (Tue) 01:00 KST**
**Status:** **SUBMITTED to Devpost (2026-12-18 15:14 KST)** — https://devpost.com/software/one-trip-desk · live site deployed · 2-minute demo video (entrant's own voice) public on YouTube → https://youtu.be/v5BvYxGG7XE

- Live site: **https://one-trip-desk-dodamy.netlify.app/**
- Agent network URL: **https://one-trip-desk-dodamy.netlify.app/one_trip_desk**
- Manifest: https://one-trip-desk-dodamy.netlify.app/agent-manifest.json
- Network file: https://one-trip-desk-dodamy.netlify.app/one_trip_desk.network.json
- Action bridge: https://one-trip-desk-dodamy.netlify.app/bridge/action-bridge.html
- Source: `projects/cognizant-hackathon/` · public repository **https://github.com/dodamyofficial/one-trip-desk**
- Screenshots: `docs/screenshot-en.png`, `docs/screenshot-ko.png`
- Demo video (final, entrant's own voice, 1:55): **https://youtu.be/v5BvYxGG7XE** · `docs/demo-final-en.mp4` · captions `docs/demo-final-en.srt` · verification `evidence/demo-final-en-verification.md`
- Demo video guide (silent, English captions): `docs/demo-guide-en.mp4` · captions `docs/demo-guide-en.srt`
- Narration script + Korean pronunciation guide: `docs/DEMO-VIDEO.md`
- Devpost project page: **https://devpost.com/software/one-trip-desk** (submitted 2026-12-18 15:14 KST)
- Architecture: `docs/ARCHITECTURE.md`
- Conformance evidence: `evidence/conformance-live-scripted-2026-12-18.txt`

> Devpost form fields are English (the rules require English text). The Korean notes at the bottom are for the entrant only.

---

## 1. Devpost form fields (paste in English)

### Project name

```
One Trip Desk
```

### Tagline / elevator pitch (≤ 200 characters)

```
Pick the Korean certificates you need and get the fewest-visit counter plan, the real fees from a sourced table, and the words to say at the window.
```

(148 characters)

### Try it out links

```
Live site:     https://one-trip-desk-dodamy.netlify.app/
Agent network: https://one-trip-desk-dodamy.netlify.app/one_trip_desk
Manifest:      https://one-trip-desk-dodamy.netlify.app/agent-manifest.json
```

### Built with (tags)

```
JavaScript, HTML, CSS, JSON, Neuro SAN HOCON, Open Agentic Web MVP Profile 0.3, NSDeploy browser runtime, BYOK LLM router (Otari), Web Speech API, Netlify
```

### Video demo URL

```
https://youtu.be/v5BvYxGG7XE
```

---

## 2. About the project (Markdown — paste into the Devpost description)

```markdown
## Inspiration

In Korea, the papers that mark a life event — a residents register copy, a family relation certificate, a seal certificate, a building register — live at three different counters and on three different websites. Fees differ between the counter, the kiosk and the portal; a relative can collect some certificates but cannot apply online; one certificate only the person may collect at all. People routinely lose a morning to a queue, a document they did not know they needed, or a portal that refuses a deputy. The information exists, scattered, on a dozen municipal pages.

## What it does

One Trip Desk turns "what do I need?" into "one visit, 600 won, and here is what to say".

1. Choose a life event (moving home, checking a lease, family papers, starting a business, buying a used car) or tick certificates by hand.
2. Say whether you are going in person or sending a deputy.
3. The page computes, in code, which certificates can be issued online tonight (portal and fee), which office each remaining one needs, the counter and kiosk fee, the processing time, the validity, what to take — and the saving against visiting a counter for everything. A certificate only the person may collect is reported as a blocker, never counted in the trip.
4. It lists the steps beyond the certificates (report the move within 14 days, the fixed-date stamp) and writes the Korean sentences for each window, the questions to ask and the checks before leaving, with a read-aloud button that uses the browser's own speech engine.

A three-agent network sits behind the page. `one_trip_clerk` talks to the visitor, `visit_planner` lays out the trip, `counter_coach` writes the words. They call the page's own actions (`website_get_desk_state`, `website_set_needs`, `website_lookup_document`, `website_plan_documents`, `website_get_counter_script`), so the chat cannot quote a fee the page would not compute. `website_lock_plan` is the one irreversible action and asks before it runs. Visitors use their own model key (BYOK: Otari, OpenRouter, or any provider's key). Three public reads — `lookup_document`, `plan_documents`, `get_counter_script` — are shared through the action bridge with every agent site, because they return only what the public page shows.

## How we built it

The site is static HTML, CSS and ES modules, built to the Open Agentic Web MVP Profile 0.3 with the reference browser runtime: a published, data-only `.network.json`, a page interface, a BYOK settings panel, and an action bridge so other agent sites can call the network. It is deployed as a static site on Netlify's free tier (no server, no build step).

Every figure comes from `site/data/catalog.js`, one row per certificate with its issuing office, counter fee, online portal and fee, kiosk fee, processing time, validity, collection rules and the official source of each number, read on 2026-12-16 from Government24, the Supreme Court's electronic family register system, Hometax and municipal fee tables. The planner is a pure function over that table: online-first, grouped by office, with blockers pulled out — so the same arithmetic runs in the page, in the agents' tools, and in the bridge for other sites.

## Challenges

The honest part is what the desk refuses. Fees are stable but district rules are not, so the table carries a "checked on" date in every answer; fee exemptions and waiting times are declared out of scope instead of guessed. A deputy cannot use the portals, which silently turns "three online certificates" into "one counter visit" — modelling that correctly was the difference between a nice table and a usable plan.

## Accomplishments

- The organizers' Stage-1 conformance check passes on the live URL, files and page (files check S1–R1, page check P1, P3–P6; P2 real-model request skipped because no Otari key was set).
- Ten Node tests drive the real runtime and the real page code with a scripted model: the read tool, the write tool, the refusal path, the irreversible action with and without confirmation, the dialog's details, the proxy plan and the script's numbers.
- The plan and the script agree by construction: the sentences are generated from the same object the page renders, so no model writes a fee.
- Everything is free to run and free to use: static hosting, no accounts, no stored personal data, no payments.

## What we learned

A small, dated, sourced table beats a large model when the answer is a number someone will pay at a counter. The interesting design work was the refusal surface: showing the blocker, the "checked on" date and the district caveat without making the page feel like a disclaimer.

## What's next

More certificates and more districts, each with its own source row; a shareable plan link; and a published list of the three public reads so a moving company, a bank or a community centre can plan a customer's visit from its own site.
```

---

## 3. "Try it out" / testing instructions (Devpost field if shown)

```markdown
Open https://one-trip-desk-dodamy.netlify.app/ in a current browser. The page is in English; add ?lang=ko for the Korean interface, or press 한국어 in the header.

1. The page opens on the moving-home example: soon after load the "Your visit plan" section shows 1 visit · 600 won · Fees saved 900 won. Click the other event chips (Checking a lease, Family papers, Starting a business, Buying a used car) or tick any certificate to recompute it.
2. Pick "Someone is going for me" to move online certificates to a counter, and tick "Signature confirmation" to see a blocker that is not counted in the trip.
3. Press "Read aloud" to hear the Korean counter script (browser speech engine, no network).
4. For the assistant: expand "⚙ AI model settings", paste your own API key for Otari (the default router) or another provider, then "Save and start". Ask, for example: "I'm moving next month — what do I need?" or "Write down what I should say at the 주민센터 window, in Korean." The assistant can also be used with OpenRouter's free model.
5. No key? The rest of the page works without one. The page never sends what you type anywhere except to the model provider you choose, and stores nothing.

Agent network: https://one-trip-desk-dodamy.netlify.app/one_trip_desk
Manifest: https://one-trip-desk-dodamy.netlify.app/agent-manifest.json
Action bridge (for other agent sites): https://one-trip-desk-dodamy.netlify.app/bridge/action-bridge.html
```

---

## 4. Screenshots (Devpost uploads)

| File | Shows |
| --- | --- |
| `docs/screenshot-en.png` | Live site, English, moving-home plan (1280 × 4838, full page) |
| `docs/screenshot-ko.png` | Live site with `?lang=ko`, Korean interface (1280 × 4675, full page) |

Both were captured from the live URL on 2026-12-18 after the final deploy. Devpost shows image thumbnails, so if only one is used, use `docs/screenshot-en.png`.

---

## 5. What is done and what is left

| Item | State |
| --- | --- |
| Live public site (HTTPS, CORS `*` on manifest / network / links) | **Done** — https://one-trip-desk-dodamy.netlify.app/ (Netlify free tier, no card) |
| Agent network JSON + browser runtime + bridge | **Done** — served from the same origin |
| Stage-1 conformance check, live URL | **PASS** — files and page (scripted model); P2 (real model call) skipped — no Otari key |
| Node tests (10) | **10/10 pass** |
| Screenshots | **Done** — re-captured from live site 2026-12-18 |
| Submission text, testing instructions | **Done** — this file, §1–§3 |
| Architecture note | **Done** — `docs/ARCHITECTURE.md` |
| 2-minute demo video — silent screen guide (English captions) | **Done** — `docs/demo-guide-en.mp4` (1:53) |
| 2-minute demo video — **entrant's own voice** | **Done** — `docs/demo-final-en.mp4` (1:55.92, 1080p, 13.81 MiB, voice only, no music; two-pass check in `evidence/demo-final-en-verification.md`) |
| YouTube upload (Public) | **Done** — https://youtu.be/v5BvYxGG7XE on **Dodamy Studio** (`UCcgRYyE4-XLnjA0DdKiFmag`), 2026-12-18 15:00 KST |
| Public source repository | **Done** — https://github.com/dodamyofficial/one-trip-desk (public, MIT) |
| Devpost final Submit | **Done** — https://devpost.com/software/one-trip-desk, submitted 2026-12-18 15:14 KST (editable until 2027-01-12 01:00 KST) |
| Otari key test (P2) | **Not done** — would need the entrant's own Otari key in the settings panel |

Note on source: the rules require the submission to be the entrant's original work and do not require a public repository; the hackathon's own wording encourages open source. `LICENSE` (MIT for the site, Apache-2.0 notice for `site/runtime/`) is in the folder ready to publish if the entrant wants to.

---

## 6. Korean notes for the entrant (not for Devpost)

- **지금 바로 되는 링크:** https://one-trip-desk-dodamy.netlify.app/ (영문 기본, `?lang=ko` 또는 헤더의 `한국어` 버튼으로 한국어)
- **제출 완료 (2026-12-18 15:14 KST).** Devpost 프로젝트 https://devpost.com/software/one-trip-desk · 데모 영상 https://youtu.be/v5BvYxGG7XE (Dodamy Studio 공개, 1:55) · GitHub https://github.com/dodamyofficial/one-trip-desk
- **마감(2027-01-12 01:00 KST)까지는 Devpost에서 수정 가능** — 바꿀 것이 생기면 `Edit hackathon submission`으로 고치면 됩니다.
- **꼭 지켜야 할 규칙:** 영상 2분 미만, 브라우저에서 실행되는 화면 포함, 해설은 **본인 육성**(AI 음성 금지), YouTube **공개**, 음악·타사 상표 미포함. 2026-12-18 규칙 페이지 재확인 기준 마감·상금·자격·AI 관련 조항 변동 없음(참가자 7,024명).
- **0원 확인:** Netlify 무료 플랜(카드 등록 없음), 도메인 `*.netlify.app` 무료. 유료 기능(배지 제거 등)은 쓰지 않았습니다.
- **알려진 한계(정직하게):** P2(실제 Otari 모델 호출)는 키가 없어 미검증. `.well-known/nsdeploy*.json`은 Netlify Drop이 숨김폴더를 올리지 않아 404이며, 스펙상 선택(conformance 무관)입니다.
