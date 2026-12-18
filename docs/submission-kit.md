# Submission kit — One Trip Desk

> **2026-12-18 update:** the site is live at **https://one-trip-desk-dodamy.netlify.app/** (Netlify free tier).
> The current, filled-in Devpost copy is in [`../SUBMISSION.md`](../SUBMISSION.md); the architecture note is
> [`ARCHITECTURE.md`](ARCHITECTURE.md); the 7-beat video script and Korean pronunciation guide are in
> [`DEMO-VIDEO.md`](DEMO-VIDEO.md); the silent guide video is `demo-guide-en.mp4`. This older kit is kept
> for reference (its narration matches the video beats closely).

Everything an entry needs for the Devpost form is here. Fields marked **[you]** are the ones
only the entrant can fill or do (account, hosting, voice, final submit).

Deadline: **2027-01-11 16:00 UTC = 2027-01-12 (Tue) 01:00 KST**.

---

## 1. Devpost fields (copy in English)

**Project name**

```
One Trip Desk
```

**Tagline / elevator pitch** (≤ 200 chars)

```
Pick the Korean certificates you need and get the shortest counter visit plan, the real fees from a sourced table, and the words to say at the window.
```

**Try it out links**

```
Live site:        https://one-trip-desk-dodamy.netlify.app/
Agent network:    https://one-trip-desk-dodamy.netlify.app/one_trip_desk
Source (if you publish it): https://github.com/<you>/one-trip-desk   (not published yet — optional)
```

**Built with** (tags)

```
JavaScript, HTML, CSS, JSON, Neuro SAN HOCON, Open Agentic Web MVP Profile 0.3, NSDeploy browser runtime, BYOK LLM router (Otari), Web Speech API
```

**Video demo URL**

```
<your public YouTube link>          # 2 minutes, your own voice, browser footage
```

### About the project (Markdown)

```markdown
## Inspiration

In Korea, the certificates that mark a life event — a residents register copy, a family
relation certificate, a seal certificate, a building register — live at three different
counters and on three different websites. Fees differ between the counter, the kiosk and the
portal; a relative can collect some certificates but not apply online; one certificate only
the person may collect at all. People routinely lose a morning to a queue, a document they
did not know they needed, or a portal that refuses a deputy. The information exists, scattered,
on a dozen municipal pages.

## What it does

One Trip Desk turns "what do I need?" into "one visit, 600 won, and here is what to say".

1. Choose a life event (moving home, checking a lease, family papers, starting a business,
   buying a used car) or tick certificates by hand.
2. Say whether you are going in person or sending a deputy.
3. The page computes, in code, which certificates can be issued online tonight (portal and
   fee), which office each remaining one needs, the counter and kiosk fee, the processing
   time, the validity, what to take — and the saving against visiting a counter for
   everything. A certificate only the person may collect is reported as a blocker, never
   counted in the trip.
4. It writes the Korean sentences for each window, the questions to ask and the checks before
   leaving, with a read-aloud button that uses the browser's own speech engine.

A three-agent network sits behind the page. `one_trip_clerk` talks to the visitor,
`visit_planner` lays out the trip, `counter_coach` writes the words. They call the page's own
actions (`website_get_desk_state`, `website_set_needs`, `website_lookup_document`,
`website_plan_documents`, `website_get_counter_script`), so the chat cannot quote a fee the
page would not compute. `website_lock_plan` is the one irreversible action and asks before it
runs. Visitors use their own model key.

## How we built it

The site is static HTML, CSS and ES modules, built to the Open Agentic Web MVP Profile 0.3
with the reference browser runtime: a published, data-only `.network.json`, a page interface,
a BYOK settings panel, and an action bridge so other agent sites can call the network.

Every figure comes from `data/catalog.js`, one row per certificate with its issuing office,
counter fee, online portal and fee, kiosk fee, processing time, validity, collection rules and
the official source of each number, read on 2026-12-16 from Government24, the Supreme Court's
electronic family register system, Hometax and municipal fee tables. The planner is a pure
function over that table: online-first, grouped by office, with blockers pulled out — so the
same arithmetic runs in the page, in the agents' tools, and in the bridge for other sites.

## Challenges

The honest part is what the desk refuses. Fees are stable but district rules are not, so the
table carries a "checked on" date in every answer; fee exemptions and waiting times are
declared out of scope instead of guessed. A deputy cannot use the portals, which silently
turns "three online certificates" into "one counter visit" — modelling that correctly was the
difference between a nice table and a usable plan.

## Accomplishments

- The full organizers' Stage-1 conformance check passes locally, files and page.
- Ten Node tests drive the real runtime and the real page code with a scripted model: the read
  tool, the write tool, the refusal path, the irreversible action with and without
  confirmation, the dialog's details, the proxy plan and the script's numbers.
- The plan and the script agree by construction: the sentences are generated from the same
  object the page renders, so no model writes a fee.

## What we learned

A small, dated, sourced table beats a large model when the answer is a number someone will pay
at a counter. The interesting design work was the refusal surface: showing the blocker, the
"checked on" date and the district caveat without making the page feel like a disclaimer.

## What's next

More certificates and more districts, each with its own source row; a shareable plan link; and
a published list of the three public reads so a moving company, a bank or a community centre
can plan a customer's visit from its own site.
```

---

## 2. Demo video — 2 minutes, your own voice

Rules: under 2 minutes, footage of the project running in a browser, **the entrant explaining
(not AI-generated)**, public on YouTube, no third-party trademarks or music you do not own.

Record the screen while you speak. A phone recording of the screen is acceptable; a screen
recording with your voice is better. Do not add background music.

### English narration (about 270 words, ~1:50 at a calm pace)

> **[0:00 – screen: the top of the page]**
> "In Korea, the papers that mark a life event live at three different counters and three
> different websites. A residents register copy, a family relation certificate, a seal
> certificate, a building register. The fees differ. A relative can collect some of them but
> cannot apply online. One of them only you can collect. So people lose a morning — and then
> find out they brought the wrong paper."
>
> **[0:18 – click "Moving home"]**
> "This is One Trip Desk. I pick what I'm doing. Moving home ticks the usual three
> certificates, and the plan appears: two of them I can issue online tonight, for free; one
> needs the community centre, 600 won. One visit, and it saves me a visit and nine hundred won
> against going to a counter for everything."
>
> **[0:42 – point at a fee line]**
> "Every number here comes from a table with a source on each row — Government24, the family
> register system, Hometax, municipal fee pages — and the page says the day it was checked.
> The arithmetic is code, not a model."
>
> **[0:58 – click "Someone is going for me"]**
> "If I send someone else, the online portals stop being an option, so those certificates move
> to the counter. And a signature confirmation, which only I can apply for, comes back as a
> blocker instead of being counted in the trip."
>
> **[1:18 – scroll to the script]**
> "Here is what I say at the window. The fee in the sentence is the fee in the plan. Press read
> aloud, and the browser reads it in Korean — useful if reading small print is hard."
>
> **[1:38 – open the assistant, type in Korean]**
> "The assistant runs on my own model key and calls the same page actions, so it can plan and
> re-tick the list, but it cannot invent a fee. Other agent sites can call its three public
> reads through the action bridge."
>
> **[1:52 – back to the plan]**
> "One trip, not four. Thank you."

### If you would rather speak Korean

That is allowed: the rules accept a non-English video **with an English translation**. Record
the same beats in Korean and add English subtitles (burned in or YouTube captions). English
narration is still the safer choice for the judges, so use it if you can read the script above.

---

## 3. Screenshots

Attached in this folder:

- `screenshot-en.png` — the English page with the moving-home plan
- (optional) take a second one with `?lang=ko` for the Korean interface

To re-take them on the hosted site: open the site, wait for the plan, then capture the whole
window (not just the fold).

---

## 4. Hosting — the steps only you can do

Target: 20–30 minutes, free.

1. **Deploy the folder** `projects/cognizant-hackathon/site/` (everything inside it, including
   `runtime/`, `bridge/`, `.well-known/`, `agent-manifest.json`, `_headers`).
   - **Cloudflare Pages**: Workers & Pages → Create → Pages → Upload assets → drag the
     `site` folder → Deploy.
   - **Netlify**: app.netlify.com → "Add new site" → "Deploy manually" → drag the `site`
     folder. `site/_headers` is applied automatically.
   - **GitHub Pages** also works for the page, but it cannot send the CORS header the agent
     network needs, so the conformance checks M2/N2 would fail. Prefer Cloudflare or Netlify.
2. **Check the header** (30 seconds):
   `curl -I https://<your-url>/agent-manifest.json` → must show
   `access-control-allow-origin: *`.
3. **Try it**: open the site, expand **⚙ AI model settings**, paste an Otari key (or pick
   another provider), Save and start, then ask: *"I'm moving next month — what do I need?"*
   This is also the one check the local run could not do (P2).
4. **Publish the source** (recommended): create a public repository, upload the contents of
   `projects/cognizant-hackathon/` (site + docs + LICENSE), and use its URL in "Try it out".
5. **Record and upload the video** (section 2), set it public, copy the link.
6. **Submit on Devpost**: Join the hackathon, "Submit a project", fill the fields from
   section 1, add the screenshot(s), paste the video link, and submit before
   **2027-01-12 01:00 KST**.

Nothing in the bundle points at `localhost`: there is no partner site to replace, and
`allowed_peers` is empty.

---

## 5. What to send back, so the entry can be finished and checked

- the live site URL (and the repository URL if you publish one)
- the YouTube link
- whether an Otari key was tested (P2), and the result

With those, the same conformance check can be run against the public URL and the submission
form filled with verified links.
