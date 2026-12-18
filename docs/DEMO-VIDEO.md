# 2-minute demo video — shot list, English narration, Korean pronunciation guide

> Rule check (Devpost rules, re-read 2026-12-18): the video **should be less than two (2) minutes**, show the Project running in a web browser, and include the Entrant explaining the Project. It must be public on YouTube. It must not include third-party trademarks, or copyrighted music/material without permission. **No background music.**
>
> Everything below is ready except the voice: `docs/demo-guide-en.mp4` is a silent screen recording (1:53) with the English narration burned in as captions. Record your own voice reading the same lines over it (or while you click through the live site yourself), upload to YouTube as **Public**, and paste the link into Devpost.

Files:

| File | What it is |
| --- | --- |
| `docs/demo-final-en.mp4` | **Final demo video — 1:55.92, 1920 × 1080, 25 fps, H.264 + AAC, 13.81 MiB, the entrant's own voice (no AI voice, no music), burned-in captions retimed to the voice.** Public: https://youtu.be/v5BvYxGG7XE |
| `docs/demo-final-en.srt` | The 13 caption lines retimed to the final video (0 / 14.36 / 25.20 / 34.60 / 46.88 / 58.32 / 68.16 / 76.84 / 84.92 / 90.88 / 98.24 / 107.36 / 112.92 s) |
| `tools/assemble_demo_voice.py` | Builds the final video from the voice recording + this guide: pauses ≥ 0.35 s → 0.15 s (36 cuts, 22.53 s removed), 1.10× tempo, −16.0 LUFS / TP −1.4 dBFS, channel balance +1.3/−1.3 dB, caption-line retiming |
| `evidence/demo-final-en-verification.md` | Two-pass verification record (duration, loudness, clipping, transcript, caption sync, frame review, ending) |
| `docs/demo-guide-en.mp4` | Silent screen-guide video, 1920 × 1080, 1:53, English captions burned in + a small cue label top-left. No audio track. |
| `docs/demo-guide-en.srt` | The same captions as a subtitle file (YouTube captions / editing). |
| `docs/screenshot-en.png`, `docs/screenshot-ko.png` | Still screenshots from the live site. |

**Delivered 2026-12-18:** uploaded to YouTube as **Public** on the Dodamy Studio channel (`UCcgRYyE4-XLnjA0DdKiFmag`) at 15:00 KST → **https://youtu.be/v5BvYxGG7XE** (title, description and captions below; AI-use disclosure set to "No", YouTube auto-captions published). The Devpost project with this video URL was **submitted** at 15:14 KST → https://devpost.com/software/one-trip-desk.

Live URL used in the video: **https://one-trip-desk-dodamy.netlify.app/** (recorded 2026-12-18, English interface).

---

## 1. The 7 beats (1:53 total)

| # | Time | Cue label | What happens on screen | English narration (read this) |
| --- | --- | --- | --- | --- |
| 1 | 0:00–0:23 | `1/7 · The problem` | Top of the live page (hero), then a slow scroll past the event chips and the "Who is going?" switch | In Korea, the papers for a life event live at three counters and three websites: a residents register copy, a family certificate, a seal certificate, a building register. The fees differ. A relative can collect some, but not apply online. One, only you can collect. So people lose a morning, and bring the wrong paper. |
| 2 | 0:23–0:44 | `2/7 · Pick a life event` | Click "Checking a lease" (plan changes), then "Moving home" (plan appears), scroll to **4 Your visit plan**: 1 visit · 600 won · Fees saved 900 won | This is One Trip Desk. I pick what I am doing: moving home ticks three certificates, and the plan appears. Two can be issued online tonight, for free. One needs the community centre: six hundred won, one visit. It saves a visit and nine hundred won. |
| 3 | 0:44–1:03 | `3/7 · Sourced numbers` | Scroll to the visit card, the total, "Steps beyond the certificates" and the "Checked 2026-12-16" line | Every number comes from a table with a source on every row: Government24, the family register system, Hometax, city fee pages. And the page says the day it was checked. The arithmetic is code, not a model. The extra steps are listed too. |
| 4 | 1:03–1:20 | `4/7 · A deputy goes` | Click "Someone is going for me", tick "Signature confirmation", scroll to the plan: 2 visits · 1,500 won, and the blocker "Signature confirmation — The person must apply in person" | If someone goes for me, the online portals stop being an option, so those papers move to the counter. And a signature confirmation, which only I can apply for, comes back as a blocker, not counted in the trip. |
| 5 | 1:20–1:35 | `5/7 · What to say` | Scroll to **5 What to say at the window**: the Korean sentences, the fee line "I understand the total is 1,000 won. Is that right?", and the "Check before you go" box; the cursor rests on "Read aloud" | Here is what to say at the window. The fee in the sentence is the fee in the plan. Press Read aloud, and the browser reads it in Korean. That helps when small print is hard. |
| 6 | 1:35–1:49 | `6/7 · The assistant` | Scroll to **Ask One Trip Desk**: the chat panel, the three agents panel, "6 website actions connected", the BYOK settings | The assistant uses the visitor's own model key and the same page actions, so it cannot invent a fee. Other agent sites call its three public reads through the action bridge. |
| 7 | 1:49–1:53 | `7/7 · One trip` | Scroll back up to the top of the plan (1 visit · 600 won · Fees saved 900 won) | One trip, not four. Thank you. |

Total narration: **~255 words** — at a calm reading pace that is 1:45–1:55. If you read a beat a little faster, just pause until the next caption appears; if you need a little more time, the video ends on "Thank you" and there are 7 spare seconds before the 2:00 mark.

### Korean meaning of each beat (for understanding — not for the recording)

1. 한국에서는 인생의 사건마다 필요한 서류가 세 곳의 창구와 세 개의 웹사이트에 흩어져 있습니다. 주민등록등본, 가족관계증명서, 인감증명서, 건축물대장. 수수료도 다릅니다. 가족이 대신 떼 올 수 있는 것도 있지만 온라인 신청은 안 되고, 본인만 뗄 수 있는 것도 있습니다. 그래서 사람들은 오전을 통째로 잃고, 잘못된 서류까지 챙겨 옵니다.
2. 이게 One Trip Desk입니다. 할 일을 고르면 됩니다. 이사를 고르면 서류 세 개가 체크되고 계획이 나옵니다. 두 개는 오늘 밤 온라인으로 무료 발급, 하나는 주민센터에서 600원, 한 번 방문. 방문 한 번과 900원을 아낍니다.
3. 모든 숫자는 출처가 붙은 표에서 나옵니다. 정부24, 전자가족관계등록시스템, 홈택스, 지자체 수수료 안내. 페이지에는 확인한 날짜(2026-12-16)도 적혀 있습니다. 계산은 모델이 아니라 코드가 합니다. 서류 외에 챙길 일도 나옵니다.
4. 다른 사람이 대신 가면 온라인 포털은 선택지가 아니게 되어 그 서류들이 창구로 옮겨집니다. 그리고 본인만 신청할 수 있는 본인서명사실확인서는 방문 횟수에 넣지 않고 막는 항목(블로커)으로 알려 줍니다.
5. 창구에서 할 말입니다. 문장 속 수수료는 계획에 있는 수수료와 같은 값입니다. '소리 내어 읽기'를 누르면 브라우저가 한국어로 읽어 줍니다. 작은 글씨가 힘들 때 도움이 됩니다.
6. 도우미는 방문객 본인의 모델 키와 페이지의 같은 액션들을 사용합니다. 그래서 수수료를 지어낼 수 없습니다. 다른 에이전트 사이트는 이 사이트의 공개 읽기 3개를 액션 브리지로 호출할 수 있습니다.
7. 네 번이 아니라 한 번. 감사합니다.

---

## 2. Korean pronunciation guide (한글 발음 가이드 — 초등학생도 읽을 수 있게)

> 대괄호 `[ ]` 안은 소리 나는 대로 적은 것입니다. 문장 부호(쉼표·마침표)에서 반 박자씩 쉬세요.
> - `won`(화폐 '원')은 숫자 `one`과 똑같이 **"원"**이라고 읽으면 됩니다. (`six hundred won` = 식스 헌드러드 원)
> - `certificate`는 **"서티피킷"** (끝의 t는 약하게), `counter`는 **"카운터"**, `register`는 **"레지스터"**.
> - `the`는 "더"라고 가볍게, `a`는 "어"라고 짧게. `of`는 "어브/ㅇ브"처럼 가볍게 넘어가세요.

**Beat 1 (0:00–0:23)**
[인 코리아, 더 페이퍼스 포 어 라이프 이벤트 리브 앳 쓰리 카운터스 앤 쓰리 웹사이트스: 어 레지던츠 레지스터 카피, 어 패밀리 서티피킷, 어 씰 서티피킷, 어 빌딩 레지스터. 더 피즈 디퍼. 어 렐러티브 캔 컬렉트 썸, 벗 낫 어플라이 온라인. 원, 온리 유 캔 컬렉트. 소 피플 루즈 어 모닝, 앤 브링 더 롱 페이퍼.]

**Beat 2 (0:23–0:44)**
[디스 이즈 원 트립 데스크. 아이 픽 왓 아이 앰 두잉: 무빙 홈 틱스 쓰리 서티피킷츠, 앤 더 플랜 어피어즈. 투 캔 비 이슈드 온라인 투나잇, 포 프리. 원 니즈 더 커뮤니티 센터: 식스 헌드러드 원, 원 비짓. 잇 세이브즈 어 비짓 앤 나인 헌드러드 원.]

**Beat 3 (0:44–1:03)**
[에브리 넘버 컴즈 프롬 어 테이블 위드 어 소스 온 에브리 로우: 거번먼트 트웬티포, 더 패밀리 레지스터 시스템, 홈택스, 시티 피 페이지스. 앤 더 페이지 세즈 더 데이 잇 워즈 체크트. 디 어리스매틱 이즈 코드, 낫 어 모델. 디 엑스트라 스텝스 아 리스티드 투.]
> `Government24`는 "거번먼트 트웬티포", `Hometax`는 "홈택스" 한 단어처럼.

**Beat 4 (1:03–1:20)**
[이프 썸원 고즈 포 미, 더 온라인 포털스 스탑 비잉 언 옵션, 소 도즈 페이퍼스 무브 투 더 카운터. 앤 어 시그너처 컨펌메이션, 위치 온리 아이 캔 어플라이 포, 컴즈 백 애즈 어 블로커, 낫 카운티드 인 더 트립.]

**Beat 5 (1:20–1:35)**
[히어 이즈 왓 투 세이 앳 더 윈도우. 더 피 인 더 센턴스 이즈 더 피 인 더 플랜. 프레스 리드 어라우드, 앤 더 브라우저 리드즈 잇 인 코리안. 댓 헬프스 웬 스몰 프린트 이즈 하드.]

**Beat 6 (1:35–1:49)**
[디 어시스턴트 유지즈 더 비지터즈 오운 모델 키 앤 더 세임 페이지 액션스, 소 잇 캐낫 인벤트 어 피. 아더 에이전트 사이트스 콜 잇츠 쓰리 퍼블릭 리즈 쓰루 더 액션 브리지.]

**Beat 7 (1:49–1:53)**
[원 트립, 낫 포. 땡큐.]

---

## 3. How to record your voice (3 ways, all free)

Pick one; all give a valid submission.

**A. Play the guide video and read over it (easiest)**
1. Play `docs/demo-guide-en.mp4` on your computer (or phone) with the captions visible.
2. On your phone, open the recorder (iPhone: 음성 메모). Read each caption aloud as it appears, in a quiet room.
3. Send me the voice memo — I will lay your voice onto the guide video, check the timing twice, and give you the final file to upload. (Or do it yourself in CapCut/Clipchamp: put the guide video on the track, add your recording as audio, export 1080p.)

**B. Record the screen and your voice together (Windows/phone)**
- Windows: press `Win + Alt + R` (Xbox Game Bar) or use PowerPoint "화면 기록" while playing the guide video — no, simpler: use the Xbox Game Bar while the site is open in the browser, click through the 7 beats yourself and read the narration at the same time.
- iPhone: 화면 기록 (제어센터) with 마이크 켜기 → open the live site in Safari → follow the 7 beats.
- Mac: QuickTime Player → 파일 → 새 화면 기록 → 마이크 선택.

**C. Record the voice memo only, then send it to me**
- Record one take per beat (or one full take), name files `beat1.m4a` … `beat7.m4a`, and send them. I will align them to the guide video.

**Timing tip:** each beat's caption stays on screen for its whole time window. Start reading when the caption changes; finish before the next caption. If a take runs long, it is fine — the guide video can be slowed slightly at the end, but the total must stay under 2:00.

---

## 4. YouTube upload

- Visibility: **Public** (rules: "uploaded to and made publicly visible on YouTube").
- Title: `One Trip Desk — one visit for Korean certificates (Open Agentic Web Challenge)`
- Description (copy):
  ```
  One Trip Desk plans the fewest counter visits for Korean certificates: which ones you can issue online tonight, which office the rest need, what they cost, and what to say at the window.

  Live site: https://one-trip-desk-dodamy.netlify.app/
  Agent manifest: https://one-trip-desk-dodamy.netlify.app/agent-manifest.json
  Network: https://one-trip-desk-dodamy.netlify.app/one_trip_desk

  Built for the Open Agentic Web Challenge. A static, open agentic website on the Open Agentic Web MVP Profile 0.3 with the reference browser runtime, three agents, six page actions and three public reads through the action bridge. Fees come from a dated, sourced table; the arithmetic is code, not a model.
  ```
- Captions: upload `docs/demo-guide-en.srt` as English subtitles (optional — they are already burned in).
- No music, no third-party logos.
- After upload: copy the link → Devpost "Video demo URL".

---

## 5. What was recorded in the guide video (for verification)

Recorded with headless Chromium (Playwright) at a 1920 × 1080 viewport with the page zoomed 1.5× (so the 1040 px layout fills the 1080p frame) → 1920 × 1080 MP4 (H.264, 25 fps, 1:53), 2026-12-18, from the live URL. The recording script is `tools/record_demo_guide.py`; the subtitle source is `docs/demo-guide-en.ass`.
Frames checked visually: no broken layout, no placeholder text, captions legible; captions were made from the same narration text as above and burned with libass.

Final checklist before pressing Submit on Devpost (all done — submitted 2026-12-18 15:14 KST):

- [x] YouTube link is **Public** and the video is under 2:00 — https://youtu.be/v5BvYxGG7XE (1:55.92)
- [x] The voice is the entrant's own (not TTS/AI)
- [x] Video shows the live site running in a browser
- [x] Devpost fields from `SUBMISSION.md` §1–§3 pasted, screenshots uploaded
- [x] Submitted before **2027-01-12 01:00 KST** — https://devpost.com/software/one-trip-desk
