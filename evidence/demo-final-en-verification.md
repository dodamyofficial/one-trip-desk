# 2분 데모 영상 최종 검수 기록 — `docs/demo-final-en.mp4`

- 작성: 2026-12-18 15:00 KST
- 입력 음성: `attachments/2026-12-18/새로운 녹음-1b2d90b3bde3443bb13b48ea57c92c2c.m4a` (도도님 실제 육성, 149.504초 디코드 · 48 kHz 스테레오 AAC)
- 기준 영상: `docs/demo-guide-en.mp4` (1920×1080 · 25 fps · 1:53 · 무음 · 영어 자막 13줄 번인)
- 결과: **`docs/demo-final-en.mp4` — 115.92초(1:55.92) · 1920×1080 · 25 fps · H.264 + AAC · 13.81 MiB**
- SHA-256: `1d625069a9f6e9818c0ba3463c0357c44e0d46ba6ef1f616c7ec314f890f10c6`
- 재현 스크립트: `tools/assemble_demo_voice.py` (같은 폴더의 타임라인·음량·전사 JSON은 이 스크립트 실행 결과)

## 처리 요약

| 항목 | 값 |
| --- | --- |
| 스테레오 채널 균형 | 원본 RMS L −27.95 / R −25.35 dBFS → +1.3 / −1.3 dB로 맞춤 |
| 무음 정리 | −35 dB · ≥0.25 s 무음 43개 병합 → 36곳 절단(총 22.526 s 제거). 0.35 s 이상 무음은 0.15 s(앞 0.07 + 뒤 0.08)로 압축, 앞머리 0.30 s·뒷꼬리 0.35 s 유지. 이음매 8 ms 라이즈드코사인 페이드 |
| 템포 | `atempo=1.10` (전역 1.10x) |
| 노이즈·음량 | `highpass=f=70`, `afftdn=nr=6:nf=-50`, EBU R128 2패스 `loudnorm` I=−16 LUFS / TP=−1.5 dBTP |
| 영상 재타이밍 | 번인 자막 13줄 경계(원본 0/11/23/33/44/54/63/72/80/88/95/103/109/113초)에서 잘라 13구간 길이를 음성 문장 길이에 맞춤. 새 자막 전환 시각 0 / 14.36 / 25.20 / 34.60 / 46.88 / 58.32 / 68.16 / 76.84 / 84.92 / 90.88 / 98.24 / 107.36 / 112.92초, 마지막 자막 3.00초 유지 → 끝 115.92초 |
| 오디오 | 육성만(배경음악 없음) · AAC 192 kbps 48 kHz 스테레오 · 꼬리 0.84초 무음 패딩 |

## 1회차 검수 (최종 렌더 직후)

- **길이·규격**: 115.92초(<120초) · 1920×1080 · 25 fps · H.264(약 795 kbps) + AAC 192 kbps · 14,485,318 B(13.81 MiB < 25 MiB 업로드 한도).
- **음량·클리핑**: `ffmpeg ebur128` → Integrated **−16.0 LUFS**, LRA 4.3 LU, True peak **−1.4 dBFS**; `astats` → Flat factor 0, Number of NaNs 0, 채널 RMS L −18.61 / R −18.43 dB(0.18 dB 차). 클리핑 없음.
- **전사(내용 누락 확인)**: faster-whisper small.en으로 최종 오디오 전사 → "In Korea, …"부터 "One trip, not four." (113.10–114.36초) · "Thank you." (114.66–115.08초)까지 13줄 전체 문장이 등장. 마지막 "Thank you."가 115.08초에 끝나고 끝(115.92초)까지 0.84초 여유.
- **자막–음성 동기**: 자막 전환 12곳의 직후 20 ms 구간에서 음성이 바로 시작(전환 +0.00~+0.08초 이내 상승). 32.527/44.900초 경계는 들숨(breath) 시작점에 자막이 바뀌고 본 발성은 약 0.2초 뒤 — 자연스러움.
- **자막 텍스트**: 번인 자막 13줄을 정규화 비교 → `docs/DEMO-VIDEO.md` 영어 내레이션과 **동일(257단어)**, 오타 없음.
- **화면 프레임**: 13구간 중간 프레임 시트(`demo-final-en-check/sheet_mids.png`)와 전환 직전(−0.04초)·직후(+0.01초) 24프레임 시트(`sheet_switches.png`)를 육안 확인 — 자막이 정확히 경계에서 바뀌고, 문구 잘림·레이아웃 깨짐·겹침 없음. 전체 해상도 프레임 2장(`full_94.56.png`, `full_102.80.png`)에서 작은 글씨도 선명.
- **규정**: 배경음악 없음(오디오 트랙 1개 = 육성만) · 합성 음성 아님 · 라이브 URL(https://one-trip-desk-dodamy.netlify.app/)의 영문 화면이 브라우저에서 동작하는 장면 포함 · 2분 미만 · 타사 음악 없음.

## 2회차 검수 (독립 재측정)

- `ffprobe` 재확인: duration 115.92초, 스트림 2개(H.264 1920×1080 25 fps / AAC), 크기 14,485,318 B.
- `ebur128` 재측정: I **−16.0 LUFS**, True peak **−1.3 / −1.4 dBFS**.
- 최종 오디오 파형 이미지(`demo-final-en-check/waveform.png`) 육안 확인: 115.06초까지 끊김 없는 발화, 이후 평탄한 무음 꼬리. −45 dB 이하 간격은 앞머리 0.29초를 포함해 최대 0.24초로, 장문 멈춤 없음.
- 전사 재실행(`evidence/demo-final-en-transcript.json`): 13문장 전부 일치, 끝맺음 "Thank you." 정상.
- 자막 재타이밍 파일 `docs/demo-final-en.srt`를 최종 타임라인으로 생성(13구간 시작/끝 = 위 전환 시각). 원본 `docs/demo-guide-en.srt`는 가이드 영상용으로 그대로 보관.
- 모서리 프레임 확인: 0초(자막 1줄 표시)와 115.88초(자막 13줄 "One trip, not four. Thank you." 유지) 정상.

## 결론

**두 차례 검수 모두 PASS.** 최종 영상은 2026-12-18 15:00 KST에 Dodamy Studio 채널(`UCcgRYyE4-XLnjA0DdKiFmag`)에 **공개(Public)** 업로드 → **https://youtu.be/v5BvYxGG7XE**
(제목 "One Trip Desk — one visit for Korean certificates (Open Agentic Web Challenge)", 설명은 `docs/DEMO-VIDEO.md` §4, AI 사용 표시 "아니요", 자동 영어 자막 게시됨, 태그 8개.)
