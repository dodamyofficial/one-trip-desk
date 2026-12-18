# 대회 규정 확인 — Open Agentic Web Challenge (Cognizant · Devpost)

확인 시각: 2026-12-16 (KST). 확인한 원문:

- 대회 페이지 <https://cognizant-agenticweb.devpost.com/>
- 공식 규칙 <https://cognizant-agenticweb.devpost.com/rules>
- 기술 사양서(주최측 GitHub) <https://github.com/cognizant-ai-labs/agentic-web> · MVP 사양 `docs/worldwide_agentic_web_mvp_spec.md` (MVP Profile 0.3, 2026-11-18)

> 규정은 주최측이 바꿀 수 있습니다. 제출 전에 위 Rules 페이지를 다시 열어 대조해야 합니다.

## 0. 결론

| 질문 | 답 | 근거 |
| --- | --- | --- |
| 한국 거주자가 참가할 수 있나? | **가능** | 제외국 목록에 한국(남한)이 없음. 성년(한국 만 19세) 이상이면 개인 참가 가능 |
| AI로 만든 코드·도구를 써도 되나? | **금지 조항 없음** | 규칙 어디에도 AI 사용 제한이 없고, 대회 주제 자체가 AI 에이전트. 단 아래 3가지 제약이 실질적 |
| 데모 영상도 AI로 만들어도 되나? | **안 됨(해설 부분)** | "must include the Entrant explaining the Project (not AI generated)" |
| 팀인가 개인인가? | 둘 다 가능, **개인이 유리** | 상금은 작품당 1개, 1~3위 각 1팀 |
| 참가비 | 없음 | "NO PURCHASE OR PAYMENT NECESSARY TO ENTER OR WIN" |
| 마감 | **2027-01-12(화) 01:00 KST** | 2027-01-11 16:00 UTC / 8:00 am PST |

## 1. 참가 자격 (공식 규칙 §3 원문)

> The Hackathon IS open to: Individuals who are at least the age of majority where they reside as of the time of entry ("Eligible Individuals"); Teams of Eligible Individuals ("Teams"); and Organizations …

> The Hackathon IS NOT open to: Individuals who are residents of, or Organizations domiciled in, a country, state, province or territory where the laws of the United States or local law prohibits participating or receiving a prize in the Hackathon (including, but not limited to, Brazil, Quebec, Russia, Crimea, Cuba, Iran, and **North Korea** and any other country which is comprehensively sanctioned by the U.S. Treasury's Office of Foreign Assets Control)

- 열거된 제외국은 브라질·퀘벡·러시아·크림·쿠바·이란·**북한** 등이며 **한국(남한)은 포함되지 않습니다.** 남한은 2026-12 기준 미국 재무부 OFAC 포괄제재 대상국이 아닙니다.
- 나이 요건은 "거주지 기준 성년"입니다. 한국 민법상 성년은 만 19세입니다.
- 주최사(Cognizant)와 파트너사(Cognizant AI Lab, Mozilla, MIT NANDA, AWS, UT Austin, AI Commons) 임직원과 그 가족·동거인, 심사위원과 같은 팀·보고 관계는 제외됩니다(해당 없음).
- 조직(법인) 참가는 가능하지만, 이번 작품은 **개인 참가**로 내는 것이 가장 단순합니다.

## 2. AI 사용 (가장 중요)

**금지 조항은 없습니다.** 규칙 §4(How To Enter)·§4(Project Requirements)·§4(Intellectual Property) 어디에도 "AI 도구 사용 금지" 또는 "AI 생성 코드 불가"가 없습니다. 오히려 대회 소개가 "AI 에이전트를 만들어 오라"는 대회입니다.

다만 실질적 제약이 세 가지 있습니다.

1. **데모 영상의 해설은 신청인 본인 육성** — 원문:
   > Include a video of you demonstrating your Project in a browser. … **must include the Entrant explaining the Project (not AI generated)**
   → 화면 녹화는 도구를 써도 되지만, **말하는 목소리는 AI 합성이면 안 됩니다.** 2분 이내, 브라우저에서 실행되는 장면이 들어가야 합니다.
2. **모든 제출물은 영어**(또는 영어 번역 첨부) — 원문:
   > All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted.
3. **본인 원저작물·단독 소유**, 제3자 SDK/API는 이용약관상 사용 권한 필요 — 원문:
   > Your Submission must: (a) be your (or your Team, or Organization's) original work product; (b) be solely owned by you …; and (c) not violate the intellectual property rights …
   > An Entrant may contract with a third party for technical assistance to create the Submission provided the Submission components are solely the Entrant's work product and the result of the Entrant's ideas and creativity, and the Entrant owns all rights to them.

→ 즉 **AI 도움을 받아 만드는 것은 규칙과 충돌하지 않습니다.** 아이디어·창작·권리가 참가자에게 있고, 영상 해설을 본인 목소리로 하면 됩니다.

## 3. 일정·상금 (공식 규칙 §1, 대회 페이지)

- 제출 기간: 2026-11-11 20:00 PT ~ **2027-01-11 16:00 UTC** (= 2027-01-12 01:00 KST)
- 심사: 2027-01-11 10:00 PT ~ 2027-01-18 17:00 PT, 발표: 2027-01-19 전후
- 상금: **총 $10,000** — 1위 $5,000(+ Otari 크레딧 $1,500), 2위 $3,000(+ $750), 3위 $2,000(+ $500), 임직원상 별도($250 크레딧)
- 참가자 수: 2026-12-16 기준 **6,717명** (Devpost 표시)

## 4. 심사 방식 (공식 규칙 §6)

1단계는 **합격/불합격**: "whether the Project is a conforming open agentic website as described in Submission Requirements".
2단계는 동일 비중 4개 항목:

| 항목 | 원문 | 이 작품에서의 대응 |
| --- | --- | --- |
| Technological Implementation | "How well is the project built, and how effectively does it use the open agentic web specification?" | 공식 런타임·스펙 그대로, 3-에이전트 네트워크, 페이지 액션 6개(읽기 5·되돌릴 수 없음 1), 다른 사이트가 호출할 수 있는 브리지 공개 읽기 3개, 버전·거부·확인 게이트 |
| Design | "a complete, coherent product experience not just a technical proof of concept" | 한 화면에서 사건 선택 → 서류 → 계획 → 창구 문장 → 소리내어 읽기까지 끊김 없이. 한/영 전환, 인쇄용 레이아웃 |
| Potential Impact | "a credible, specific case for solving a real problem for a real audience … does it include any tools or services the Entrant built and shared with the community?" | 한국 증명서 발급이 3개 창구·3개 웹사이트로 흩어진 문제, 대리 발급·온라인 제약. 공개 읽기 3종을 모든 사이트에 공유(`"*"`) |
| Quality of the Idea | "a creative, non-obvious use … does the team show genuine understanding of the problem space?" | "최소 방문 횟수"를 코드로 계산하고, 창구에서 할 한국어 문장을 그 계산에서 생성 |

## 5. 제출물 요건 체크리스트

| 요건(원문 요약) | 이 작품의 상태 |
| --- | --- |
| 공개 사이트 URL | **호스팅 후 확정** (로컬 폴더 완성: `site/`) |
| 공개 `.json` 에이전트 네트워크 | `site/one_trip_desk.network.json` (빌드 생성) — 있음 |
| 브라우저에서 네트워크를 실행하는 런타임 | `site/runtime/` (공식 런타임 그대로) — 있음 |
| 사용자/에이전트가 상호작용하는 인터페이스 | 페이지 + 채팅 — 있음 |
| LLM·키 설정 인터페이스(선택) | 런타임 BYOK 설정 — 있음 |
| 네트워크가 사이트와 상호작용 | 페이지 액션 6개 호출 — 있음 |
| (선택) 다른 에이전트 사이트와 상호작용 | 이 사이트는 파트너를 부르지 않음. **다른 사이트가 이 네트워크를 부를 수 있음** (브리지 공개 읽기 3개) |
| 영어 텍스트 설명 | `docs/submission-kit.md` 초안 있음 |
| 2분 이내 데모 영상(브라우저 실행 장면 + 본인 해설, YouTube 공개) | **대본 준비됨, 촬영·업로드는 신청인** |
| 스크린샷 1장 이상 | `docs/screenshot-en.png` (영문 화면). 한글 화면도 별도 촬영 가능 |
| Otari 사용 시 계정 이메일 + 개선 의견 1~2문장(선택) | 사용 안 함(선택 사항) |
| 프로젝트 오픈소스 공개 | 대회 소개 문구가 "Everything you build is open source"를 전제로 함. 공식 규칙에는 명시적 의무 조항은 없으나 **공개 저장소로 내는 것을 권장**(MIT 라이선스 파일 포함) |

## 6. 신청인 본인만 할 수 있는 일 (대신 진행 불가)

1. **Devpost 계정 가입·해커톤 참가 등록** (본인 이메일·본인 확인)
2. **공개 호스팅 계정** 생성·배포 (GitHub / Netlify / Cloudflare Pages 중 1곳)
3. **데모 영상 촬영과 YouTube 공개 업로드** — 본인 목소리 해설 필수
4. **최종 제출 버튼**과 제출 폼의 본인 정보 입력
5. (선택) Otari 계정으로 실시간 채팅 확인 — P2 항목 확인용 API 키 1개

## 7. 아직 확인하지 못한 것 (정직하게 남김)

- **P2(실제 모델 응답)**: 로컬 검사에서 Otari 키가 없어 실제 모델 요청은 건너뛰었습니다. 호스팅 후 키를 한 번 넣어 확인해야 합니다.
- **상금 수령 절차**: Devpost 표준 절차(수상자 확인·세금 서류)로 진행됩니다. 한국 거주자의 수령 방법·세금 처리는 Devpost가 수상자에게 직접 안내하며, 이 문서에서 확인하지 못했습니다.
- **참가자 수·심사위원**: 2026-12-16 기준 값이며 변동될 수 있습니다.
- **규정 변경**: 주최측이 Rules를 수정할 수 있습니다. 제출 직전 재확인 필요.

## 8. 2026-12-18 재확인 (제출 전 최종 점검)

확인 시각: 2026-12-18 12:55 KST · 원문: <https://cognizant-agenticweb.devpost.com/rules>

- 마감: **2027-01-12(화) 01:00 KST** (2027-01-11 08:00 PT) — 변동 없음.
- 심사·발표: Judging 2027-01-11 10:00 PT ~ 2027-01-18 17:00 PT, Winners on or around **2027-01-19** — 변동 없음.
- 상금: 1위 $5,000(+Otari $1,500) / 2위 $3,000(+$750) / 3위 $2,000(+$500) — 변동 없음.
- 자격 제외국: 브라질·퀘벡·러시아·크림·쿠바·이란·**북한** 등 — 한국 없음(변동 없음).
- 참가자 수: **7,024명** (2026-12-16 6,717 → 7,024).
- AI 사용: 금지 조항 없음. 영상 요건 원문은 **"should include the Entrant explaining the Project"**로 적혀 있고(12-16 확인 당시에는 "must include the Entrant explaining the Project (not AI generated)"로 표기), 요지는 같다 — **해설은 도도님 본인 육성**으로 그대로 진행.
- 영상: **"less than two (2) minutes"**, 브라우저에서 실행되는 장면, YouTube **공개**, 제3자 상표·저작권 음악 불포함 — 변동 없음.
- Submission ownership·New & Existing: 제출 기간(2026-11-11~) 중 새로 만든 작품이어야 함 → 이 프로젝트는 2026-12-16~18 제작으로 충족.
- 무료: "NO PURCHASE OR PAYMENT NECESSARY TO ENTER OR WIN" — 변동 없음.
