// One Trip Desk — the document catalogue and the visit planner.
//
// Everything a visitor sees about a certificate comes from this file: the issuing
// office, the fee at the counter and online, who may collect it, and the source the
// figure came from. The page and the agent tools both read it, and the bridge shares it
// with other agent sites, so nothing here may touch the DOM.
//
// Every figure was read on an official page on CHECKED_ON. A figure that could not be
// confirmed is marked "check" instead of being guessed, and the site says so.
//
// This is a demo desk with public information only. It is not official advice, and it
// does not take or store anyone's personal details.

/** The day every figure below was last read on an official page. */
export const CHECKED_ON = "2026-12-16";

/** The year the fee table applies to. */
export const RULES_YEAR = 2026;

/** Where each figure came from. Shown on the page and handed to the agent. */
export const SOURCES = [
  {
    id: "gov24-resident",
    title: "정부24 — 주민등록표 등본(초본) 발급",
    url: "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015&HighCtgCD=A01010001&Mcode=10200",
    usedFor: "residents register copy: 400 won at a counter, free online, 200 won at a kiosk, proxy rules",
  },
  {
    id: "gov24-building",
    title: "정부24 — 건축물대장 등본(초본) 발급(열람)",
    url: "https://www.gov.kr/main?CappBizCD=15000000098&HighCtgCD=A02004002&Mcode=10205&a=AA020InfoCappViewApp",
    usedFor: "building register: 500 won issued and 300 won to read at a counter, free online, anyone may ask",
  },
  {
    id: "gov24-business",
    title: "정부24 — 사업자등록증명 발급",
    url: "https://www.gov.kr/main?CappBizCD=12100000016&HighCtgCD=A09002&a=AA020InfoCappViewApp",
    usedFor: "business registration certificate: no fee, tax office or online, proxy papers",
  },
  {
    id: "gov24-tax",
    title: "정부24 — 납세증명서 발급",
    url: "https://www.gov.kr/main?CappBizCD=12100000011&HighCtgCD=A09002&a=AA020InfoCappViewApp",
    usedFor: "tax payment certificate: no fee, tax office or online, proxy papers",
  },
  {
    id: "gov24-movein",
    title: "정부24 — 전입신고",
    url: "https://www.gov.kr/main?CappBizCD=13100000016&Mcode=10201&a=AA020InfoCappViewApp",
    usedFor: "moving-in report: no fee, 14 days, ID needed, no proxy online",
  },
  {
    id: "gov24-kiosk",
    title: "정부24 — 무인민원발급안내 (kiosk fees)",
    url: "https://www.gov.kr/new_info/customer/AA090_CM010_No_man_popup.jsp",
    usedFor: "kiosk fees for land register, building register and vehicle register",
  },
  {
    id: "gimpo-fees",
    title: "김포시 — 민원 제증명 수수료 안내",
    url: "https://www.gimpo.go.kr/portal/contents.do?key=8897",
    usedFor: "family relation certificates at 1,000 won, seal certificate at 600 won, who pays no fee",
  },
  {
    id: "namyangju-fees",
    title: "남양주시 — 발급창구별 제증명 수수료 안내",
    url: "https://nyj.go.kr/www/contents.do?key=4390",
    usedFor: "counter, kiosk and online fee for each certificate in one table",
  },
  {
    id: "gunsan-counters",
    title: "군산시 — 주민등록·인감·가족관계 안내",
    url: "https://www.gunsan.go.kr/main/m2830",
    usedFor: "seal certificate is counter only, proxy papers, signature certificate rules",
  },
  {
    id: "danyang-fees",
    title: "단양군 — 민원수수료안내",
    url: "https://www.dh.go.kr/www/contents.do?key=148",
    usedFor: "online fee for land register, vehicle register and building register",
  },
  {
    id: "suwon-fees",
    title: "수원시 — 민원수수료안내",
    url: "https://www.suwon.go.kr/sw-www/www01/www01-04/www01-04-11.jsp",
    usedFor: "family, marriage and basic certificates at 1,000 won",
  },
  {
    id: "jongno-move",
    title: "종로구 — 전입자 안내 (확정일자)",
    url: "https://app.jongno.go.kr/search/newResidents",
    usedFor: "fixed-date stamp at the community centre: 600 won, free with a lease report",
  },
  {
    id: "korea-briefing",
    title: "대한민국 정책브리핑 — 이사할 때 챙길 것",
    url: "https://www.korea.kr/multi/visualNewsView.do?newsId=148935682",
    usedFor: "moving-in report within 14 days, fixed-date stamp fee and the free route",
  },
];

/** The three kinds of counter a visitor may have to stand at, and when they are open. */
export const OFFICES = [
  {
    id: "community",
    ko: "주민센터",
    en: "Community centre",
    fullKo: "읍·면사무소·동 주민센터",
    fullEn: "Town or neighbourhood community centre (읍·면·동 주민센터)",
    hoursKo: "평일 09:00–18:00 (점심시간 운영은 지자체별로 다름)",
    hoursEn: "Weekdays 09:00–18:00 (lunch arrangements vary by district)",
    bringKo: "신분증",
    bringEn: "Photo ID",
    counterKo: "번호표를 뽑고 민원 창구로",
    counterEn: "Take a queue number, then go to a service window",
  },
  {
    id: "district",
    ko: "시·군·구청",
    en: "City or district office",
    fullKo: "시·군·구청 민원실",
    fullEn: "City, county or district office service hall (시·군·구청 민원실)",
    hoursKo: "평일 09:00–18:00",
    hoursEn: "Weekdays 09:00–18:00",
    bringKo: "신분증 (건축물대장·토지대장은 없어도 됨)",
    bringEn: "Photo ID (not needed for the building or land register)",
    counterKo: "종합민원실에서 번호표를 뽑고 접수",
    counterEn: "Take a queue number in the general service hall, then submit",
  },
  {
    id: "tax",
    ko: "세무서",
    en: "Tax office",
    fullKo: "세무서 민원봉사실 (시·군·구 및 읍·면·동 출장소에서도 접수)",
    fullEn: "Tax office service room (city, district and town offices also accept these)",
    hoursKo: "평일 09:00–18:00",
    hoursEn: "Weekdays 09:00–18:00",
    bringKo: "신분증",
    bringEn: "Photo ID",
    counterKo: "민원봉사실 창구에서 발급",
    counterEn: "Ask at the service room counter",
  },
];

/** The websites a visitor can use instead of a counter. */
export const PORTALS = [
  {
    id: "gov24",
    ko: "정부24",
    en: "Government24",
    url: "https://www.gov.kr",
    noteKo: "공동인증서나 금융인증서로 본인 확인. 발급분은 PDF로 저장하거나 출력.",
    noteEn: "Sign in with a Korean certificate. Save the PDF or print it.",
  },
  {
    id: "efamily",
    ko: "전자가족관계등록시스템",
    en: "Electronic family register system",
    url: "https://efamily.scourt.go.kr",
    noteKo: "대법원 운영. 가족관계·기본·혼인관계증명서를 무료로 발급.",
    noteEn: "Run by the Supreme Court. Family, basic and marriage certificates are free.",
  },
  {
    id: "hometax",
    ko: "홈택스",
    en: "Hometax",
    url: "https://www.hometax.go.kr",
    noteKo: "국세청. 사업자등록증명과 납세증명서를 무료로 발급.",
    noteEn: "National Tax Service. Business and tax certificates are free.",
  },
];

/**
 * One certificate a visitor may need.
 *
 * fee: won at a counter. online.fee: won on the portal. kioskFee: won at an unmanned
 * kiosk, or null when the kiosk does not issue it. proxy.allowed: whether someone else
 * may collect it, and with which papers. Unknown figures are null with a "check" note,
 * never a guess.
 */
export const DOCUMENTS = [
  {
    id: "resident_copy",
    ko: "주민등록등본",
    en: "Residents register copy",
    office: "community",
    whatKo: "한 세대의 모든 구성원과 주소가 한 장에 나오는 서류.",
    whatEn: "One page listing everyone in a household and the address.",
    fee: 400,
    feeNoteKo: "이해관계인이 남의 것을 떼면 500원.",
    feeNoteEn: "500 won when someone with a legal interest asks for another person's copy.",
    online: { portal: "gov24", fee: 0, proxyAllowed: false },
    kioskFee: 200,
    processingKo: "즉시 (근무시간 내 3시간)",
    processingEn: "Immediate (within 3 working hours)",
    proxy: {
      allowed: true,
      ko: "위임장, 위임인 신분증, 대리인 신분증",
      en: "A signed authorisation letter, the householder's ID and the collector's ID",
    },
    validityKo: "법에 정한 유효기간은 없음. 다만 내는 곳이 최근 30일 안에 발급한 것만 받는 경우가 많음.",
    validityEn: "No expiry in law, but many offices accept only a copy issued in the last 30 days.",
    bringKo: ["신분증"],
    bringEn: ["Photo ID"],
    sources: ["gov24-resident", "namyangju-fees"],
  },
  {
    id: "resident_abstract",
    ko: "주민등록초본",
    en: "Residents register abstract",
    office: "community",
    whatKo: "한 사람의 주민등록 기록. 주소 변동 이력을 넣을 수 있어 경력·거주 증명에 쓰임.",
    whatEn: "One person's record, with the option of the address history.",
    fee: 400,
    feeNoteKo: "이해관계인이 남의 것을 떼면 500원.",
    feeNoteEn: "500 won for another person with a legal interest.",
    online: { portal: "gov24", fee: 0, proxyAllowed: false },
    kioskFee: 200,
    processingKo: "즉시 (근무시간 내 3시간)",
    processingEn: "Immediate (within 3 working hours)",
    proxy: {
      allowed: true,
      ko: "위임장, 위임인 신분증, 대리인 신분증",
      en: "A signed authorisation letter, the person's ID and the collector's ID",
    },
    validityKo: "법에 정한 유효기간은 없음. 제출처 기준을 확인.",
    validityEn: "No expiry in law. Check what the receiving office asks for.",
    bringKo: ["신분증"],
    bringEn: ["Photo ID"],
    sources: ["gov24-resident", "namyangju-fees"],
  },
  {
    id: "family_cert",
    ko: "가족관계증명서",
    en: "Family relation certificate",
    office: "district",
    whatKo: "부모·배우자·자녀 관계를 증명하는 서류. 상세와 일반이 있음.",
    whatEn: "Proof of parents, spouse and children. Detailed and general versions.",
    fee: 1000,
    feeNoteKo: "일반·상세 모두 1,000원.",
    feeNoteEn: "1,000 won for the general or detailed version.",
    online: { portal: "efamily", fee: 0, proxyAllowed: false },
    kioskFee: 500,
    processingKo: "즉시",
    processingEn: "Immediate",
    proxy: {
      allowed: true,
      ko: "위임장(인감 날인), 위임인 인감증명서, 대리인 신분증",
      en: "An authorisation letter with the person's seal, their seal certificate and the collector's ID",
    },
    validityKo: "법에 정한 유효기간은 없음. 제출처 기준을 확인.",
    validityEn: "No expiry in law. Check what the receiving office asks for.",
    bringKo: ["신분증"],
    bringEn: ["Photo ID"],
    sources: ["gimpo-fees", "gunsan-counters", "suwon-fees", "danyang-fees"],
  },
  {
    id: "marriage_cert",
    ko: "혼인관계증명서",
    en: "Marriage relation certificate",
    office: "district",
    whatKo: "혼인과 이혼 이력을 증명하는 서류.",
    whatEn: "Proof of marriage and divorce history.",
    fee: 1000,
    feeNoteKo: null,
    feeNoteEn: null,
    online: { portal: "efamily", fee: 0, proxyAllowed: false },
    kioskFee: 500,
    processingKo: "즉시",
    processingEn: "Immediate",
    proxy: {
      allowed: true,
      ko: "위임장(인감 날인), 위임인 인감증명서, 대리인 신분증",
      en: "An authorisation letter with the person's seal, their seal certificate and the collector's ID",
    },
    validityKo: "법에 정한 유효기간은 없음.",
    validityEn: "No expiry in law.",
    bringKo: ["신분증"],
    bringEn: ["Photo ID"],
    sources: ["gimpo-fees", "suwon-fees", "danyang-fees"],
  },
  {
    id: "seal_cert",
    ko: "인감증명서",
    en: "Seal certificate",
    office: "community",
    whatKo: "신고해 둔 인감이 본인 것임을 증명. 부동산·금융 거래에 아직 많이 쓰임.",
    whatEn: "Proof that a registered seal is yours. Still common for property and finance.",
    fee: 600,
    feeNoteKo: "1통 600원.",
    feeNoteEn: "600 won a copy.",
    online: null,
    kioskFee: null,
    processingKo: "즉시",
    processingEn: "Immediate",
    proxy: {
      allowed: true,
      ko: "위임장, 위임인 신분증, 대리인 신분증",
      en: "A signed authorisation letter, the person's ID and the collector's ID",
    },
    validityKo: "법정 유효기간은 없지만, 내는 곳이 3개월 안에 발급한 것을 요구하는 경우가 많음.",
    validityEn: "No expiry in law, but receiving offices often want one issued in the last 3 months.",
    bringKo: ["신분증", "미리 신고해 둔 인감"],
    bringEn: ["Photo ID", "The seal you already registered"],
    notesKo: "인터넷 발급은 없음. 인감을 미리 신고해 두어야 하고, 5년마다 다시 신고해야 함.",
    notesEn: "No online issue. The seal must be registered in advance, and re-registered every 5 years.",
    sources: ["gunsan-counters", "gimpo-fees", "suwon-fees"],
  },
  {
    id: "signature_cert",
    ko: "본인서명사실확인서",
    en: "Signature confirmation",
    office: "community",
    whatKo: "인감증명을 대신하는 서류. 인감을 신고하지 않아도 되고, 그 자리에서 서명함.",
    whatEn: "The alternative to a seal certificate. No registered seal; you sign at the counter.",
    fee: 0,
    feeNoteKo: "2028년 12월 31일까지 한시적으로 무료.",
    feeNoteEn: "Free until 31 December 2028.",
    online: { portal: "gov24", fee: 0, proxyAllowed: false },
    kioskFee: null,
    processingKo: "즉시",
    processingEn: "Immediate",
    proxy: { allowed: false, ko: "본인만 발급 가능", en: "The person must apply in person" },
    validityKo: "법정 유효기간은 없음. 제출처 기준을 확인.",
    validityEn: "No expiry in law. Check with the receiving office.",
    bringKo: ["신분증"],
    bringEn: ["Photo ID"],
    notesKo: "받는 곳이 인감증명을 요구해도, 본인서명사실확인서로 갈음할 수 있는 경우가 많음.",
    notesEn: "Many receivers accept this instead of a seal certificate.",
    sources: ["gunsan-counters", "danyang-fees", "suwon-fees"],
  },
  {
    id: "building_ledger",
    ko: "건축물대장",
    en: "Building register",
    office: "district",
    whatKo: "건물의 용도·면적·층수·위반건축물 표시를 확인하는 서류.",
    whatEn: "The building's use, floor area, floors and any illegal-building note.",
    fee: 500,
    feeNoteKo: "발급 500원, 열람 300원.",
    feeNoteEn: "500 won to issue, 300 won to read.",
    online: { portal: "gov24", fee: 0, proxyAllowed: true },
    kioskFee: 400,
    processingKo: "즉시 (근무시간 내 3시간)",
    processingEn: "Immediate (within 3 working hours)",
    proxy: { allowed: true, ko: "누구나 신청 가능 (위임장 필요 없음)", en: "Anyone may ask, no authorisation needed" },
    validityKo: "법정 유효기간 없음.",
    validityEn: "No expiry in law.",
    bringKo: ["주소 (지번)"],
    bringEn: ["The address (lot number)"],
    sources: ["gov24-building", "namyangju-fees", "danyang-fees"],
  },
  {
    id: "land_ledger",
    ko: "토지(임야)대장",
    en: "Land register",
    office: "district",
    whatKo: "땅의 지번·면적·소유자·지목을 확인하는 서류.",
    whatEn: "The lot number, area, owner and land category.",
    fee: 500,
    feeNoteKo: "기본 500원, 20장을 넘으면 장당 100원 추가.",
    feeNoteEn: "500 won basic, then 100 won a sheet after 20 sheets.",
    online: { portal: "gov24", fee: 300, proxyAllowed: true },
    kioskFee: 400,
    processingKo: "즉시",
    processingEn: "Immediate",
    proxy: { allowed: true, ko: "누구나 신청 가능", en: "Anyone may ask" },
    validityKo: "법정 유효기간 없음.",
    validityEn: "No expiry in law.",
    bringKo: ["주소 (지번)"],
    bringEn: ["The address (lot number)"],
    notesKo: "본인이 온라인으로 낼 때는 무료인 지자체도 있음.",
    notesEn: "Some districts issue it free online to the owner.",
    sources: ["namyangju-fees", "danyang-fees", "gov24-kiosk"],
  },
  {
    id: "car_register",
    ko: "자동차등록원부",
    en: "Vehicle register",
    office: "district",
    whatKo: "차의 소유자·등록번호·저당 여부를 확인하는 서류.",
    whatEn: "The owner, plate number and any mortgage on the car.",
    fee: 300,
    feeNoteKo: "갑·을 각 300원.",
    feeNoteEn: "300 won each for part A and part B.",
    online: { portal: "gov24", fee: 0, proxyAllowed: true },
    kioskFee: 300,
    processingKo: "즉시",
    processingEn: "Immediate",
    proxy: { allowed: true, ko: "위임장, 위임인 신분증, 대리인 신분증", en: "Authorisation letter, the owner's ID and the collector's ID" },
    validityKo: "법정 유효기간 없음.",
    validityEn: "No expiry in law.",
    bringKo: ["신분증", "차량번호"],
    bringEn: ["Photo ID", "The plate number"],
    sources: ["namyangju-fees", "danyang-fees", "gov24-kiosk"],
  },
  {
    id: "biz_cert",
    ko: "사업자등록증명",
    en: "Business registration certificate",
    office: "tax",
    whatKo: "사업자등록 사실과 업종을 증명하는 서류. 계약·입찰·계좌 개설에 쓰임.",
    whatEn: "Proof of business registration and trade. Used for contracts, bids and bank accounts.",
    fee: 0,
    feeNoteKo: "수수료 없음.",
    feeNoteEn: "No fee.",
    online: { portal: "hometax", fee: 0, proxyAllowed: false },
    kioskFee: 0,
    processingKo: "즉시 (근무시간 내 3시간)",
    processingEn: "Immediate (within 3 working hours)",
    proxy: { allowed: true, ko: "위임장, 위임인 신분증, 대리인 신분증", en: "Authorisation letter, the owner's ID and the collector's ID" },
    validityKo: "법정 유효기간 없음.",
    validityEn: "No expiry in law.",
    bringKo: ["신분증"],
    bringEn: ["Photo ID"],
    sources: ["gov24-business", "namyangju-fees"],
  },
  {
    id: "tax_cert",
    ko: "납세증명서",
    en: "Tax payment certificate",
    office: "tax",
    whatKo: "국세를 체납하지 않았다는 증명. 입찰·보조금·대출에 쓰임.",
    whatEn: "Proof that no national tax is overdue. Used for bids, grants and loans.",
    fee: 0,
    feeNoteKo: "수수료 없음.",
    feeNoteEn: "No fee.",
    online: { portal: "hometax", fee: 0, proxyAllowed: false },
    kioskFee: 0,
    processingKo: "즉시 (근무시간 내 3시간). 해외이주용은 10일.",
    processingEn: "Immediate (within 3 working hours). Ten days for the emigration version.",
    proxy: { allowed: true, ko: "위임장, 위임인 신분증, 대리인 신분증", en: "Authorisation letter, the owner's ID and the collector's ID" },
    validityKo: "법정 유효기간 없음. 내는 곳이 최근 발급분을 요구.",
    validityEn: "No expiry in law, but receivers ask for a recent copy.",
    bringKo: ["신분증"],
    bringEn: ["Photo ID"],
    sources: ["gov24-tax"],
  },
];

/**
 * A life event that usually needs a set of certificates, plus the steps that are not
 * certificates at all. Selecting one puts its documents on the checklist.
 */
export const EVENTS = [
  {
    id: "move",
    ko: "이사 · 전입",
    en: "Moving home",
    docs: ["resident_copy", "seal_cert", "building_ledger"],
    stepsKo: [
      "이사한 날부터 14일 안에 전입신고 (무료, 정부24에서도 가능, 대리 신청은 방문만)",
      "세입자라면 같은 방문에 확정일자 600원 (임대차 신고를 함께 하면 면제)",
      "보증금 6천만 원 초과 또는 월세 30만 원 초과 계약은 30일 안에 임대차 신고",
    ],
    stepsEn: [
      "Report the move within 14 days of moving in (free; also on Government24; a deputy must go in person)",
      "If you rent, get the fixed-date stamp at the same visit: 600 won, free with a lease report",
      "A lease over 60 million won deposit or 300,000 won a month must be reported within 30 days",
    ],
    sources: ["gov24-movein", "jongno-move", "korea-briefing"],
  },
  {
    id: "lease",
    ko: "전월세 계약 확인",
    en: "Checking a lease",
    docs: ["building_ledger", "land_ledger", "resident_copy"],
    stepsKo: [
      "계약 전에 건축물대장으로 용도와 위반건축물 표시를 확인",
      "토지대장으로 소유자와 지목을 확인",
      "계약 뒤 전입신고와 확정일자로 대항력과 우선변제권을 갖춤",
    ],
    stepsEn: [
      "Before signing, check the building register for use and any illegal-building note",
      "Check the land register for the owner and land category",
      "After signing, the moving-in report and fixed-date stamp give you priority against other creditors",
    ],
    sources: ["gov24-building", "jongno-move"],
  },
  {
    id: "family",
    ko: "가족관계 서류",
    en: "Family papers",
    docs: ["family_cert", "resident_copy"],
    stepsKo: ["가족관계증명서는 전자가족관계등록시스템에서 무료", "제출처가 상세·일반 중 무엇을 원하는지 먼저 확인"],
    stepsEn: ["The family certificate is free on the electronic family register system", "Ask the receiving office whether it wants the detailed or the general version"],
    sources: ["gimpo-fees", "gunsan-counters"],
  },
  {
    id: "business",
    ko: "사업 시작",
    en: "Starting a business",
    docs: ["biz_cert", "tax_cert", "resident_copy"],
    stepsKo: ["사업자등록증명과 납세증명서는 홈택스에서 무료", "홈택스는 본인 인증이 필요해서 대리 발급은 안 됨"],
    stepsEn: ["The business and tax certificates are free on Hometax", "Hometax needs your own sign-in, so a deputy cannot use it"],
    sources: ["gov24-business", "gov24-tax"],
  },
  {
    id: "car",
    ko: "중고차 사고",
    en: "Buying a used car",
    docs: ["car_register", "seal_cert", "resident_copy"],
    stepsKo: ["자동차등록원부로 소유자와 저당을 확인", "이전등록은 구청·등록관청에서", "인감증명서는 인터넷 발급이 안 됨"],
    stepsEn: ["Check the vehicle register for the owner and any mortgage", "Transfer the registration at the district office", "The seal certificate cannot be issued online"],
    sources: ["namyangju-fees", "gunsan-counters"],
  },
];

/** Every document id, the enum the agent tools use. */
export function documentIds() {
  return DOCUMENTS.map((doc) => doc.id);
}

/** Every event id. */
export function eventIds() {
  return EVENTS.map((event) => event.id);
}

/**
 * Return one document, or null.
 *
 * :param id: The document id.
 * :return: The document record.
 */
export function getDocument(id) {
  return DOCUMENTS.find((doc) => doc.id === id) || null;
}

/** The public facts about the desk, given to the agent and shared with callers. */
export function deskFacts() {
  return {
    name: "One Trip Desk",
    purpose: "Plan the fewest counter visits for Korean certificates, and write what to say at the window.",
    checkedOn: CHECKED_ON,
    rulesYear: RULES_YEAR,
    offices: OFFICES.map((office) => ({
      id: office.id,
      ko: office.ko,
      en: office.en,
      hours: office.hoursKo,
    })),
    portals: PORTALS.map((portal) => ({ id: portal.id, name: portal.ko, url: portal.url })),
    limits: [
      "Only the certificates in this desk's table, whose figures were read on official pages on " + CHECKED_ON + ".",
      "No application is filed here, and no personal detail is stored or sent.",
      "Waiting times, appointments and district-specific rules are not known.",
      "Fee exemptions and reductions are not worked out: ask the counter.",
      "This is not official advice; the issuing office has the last word.",
    ],
  };
}

/**
 * Work out the fewest visits for a set of certificates.
 *
 * The site's own code does this: which certificates can be issued online, which office
 * each remaining one needs, what the trip costs, and how much that saves against going
 * to a counter for everything. A certificate nobody may collect for you is reported as a
 * blocker instead of being counted in the trip.
 *
 * :param ids: The document ids the visitor needs.
 * :param options: {proxy: true} when someone else will go.
 * :return: The plan, as plain data.
 */
export function planFor(ids, options = {}) {
  const proxy = Boolean(options.proxy);
  const wanted = [];
  for (const id of ids || []) {
    const doc = getDocument(id);
    if (doc && !wanted.includes(doc)) {
      wanted.push(doc);
    }
  }
  const online = [];
  const blockers = [];
  const visits = new Map();
  let counterFee = 0;
  let onlineFee = 0;
  let naiveFee = 0;
  const naiveOffices = new Set();

  for (const doc of wanted) {
    naiveFee += doc.fee;
    naiveOffices.add(doc.office);
    const canGoOnline = Boolean(doc.online) && !proxy;
    if (canGoOnline) {
      online.push({
        id: doc.id,
        ko: doc.ko,
        en: doc.en,
        portal: doc.online.portal,
        fee: doc.online.fee,
        kioskFee: doc.kioskFee,
        validityKo: doc.validityKo,
        validityEn: doc.validityEn,
      });
      onlineFee += doc.online.fee;
      continue;
    }
    if (proxy && !doc.proxy.allowed) {
      blockers.push({
        id: doc.id,
        ko: doc.ko,
        en: doc.en,
        reasonKo: doc.proxy.ko,
        reasonEn: doc.proxy.en,
      });
      continue;
    }
    // Online issue needs the person's own sign-in, so with a deputy the certificate goes
    // to a counter instead.
    if (!visits.has(doc.office)) {
      visits.set(doc.office, { office: doc.office, docs: [], fee: 0, bring: {ko: [], en: []}, proxy: Boolean(proxy) && doc.proxy.allowed });
    }
    const group = visits.get(doc.office);
    group.docs.push({
      id: doc.id,
      ko: doc.ko,
      en: doc.en,
      fee: doc.fee,
      kioskFee: doc.kioskFee,
      feeNoteKo: doc.feeNoteKo,
      feeNoteEn: doc.feeNoteEn,
      processingKo: doc.processingKo,
      processingEn: doc.processingEn,
      validityKo: doc.validityKo,
      validityEn: doc.validityEn,
      proxyKo: doc.proxy.ko,
      proxyEn: doc.proxy.en,
      notesKo: doc.notesKo || null,
      notesEn: doc.notesEn || null,
      sourceIds: doc.sources,
    });
    group.fee += doc.fee;
    for (const item of doc.bringKo) {
      if (!group.bring.ko.includes(item)) group.bring.ko.push(item);
    }
    for (const item of doc.bringEn) {
      if (!group.bring.en.includes(item)) group.bring.en.push(item);
    }
    counterFee += doc.fee;
  }

  const officeOrder = OFFICES.map((office) => office.id);
  const groups = [...visits.values()].sort((a, b) => officeOrder.indexOf(a.office) - officeOrder.indexOf(b.office));
  for (const group of groups) {
    if (proxy) {
      group.bring.ko.push("위임장", "위임인 신분증", "대리인 신분증");
      group.bring.en.push("Authorisation letter", "The person's ID", "The collector's ID");
      const needsSeal = group.docs.some((doc) => doc.id === "family_cert" || doc.id === "marriage_cert");
      if (needsSeal) {
        group.bring.ko.push("위임인 인감증명서", "인감도장");
        group.bring.en.push("The person's seal certificate", "Their seal");
      }
    }
    group.officeKo = OFFICES.find((office) => office.id === group.office).ko;
    group.officeEn = OFFICES.find((office) => office.id === group.office).en;
  }

  const visitCount = groups.length;
  return {
    ids: wanted.map((doc) => doc.id),
    proxy: proxy,
    count: wanted.length,
    online: online,
    visits: groups,
    blockers: blockers,
    onlineFee: onlineFee,
    counterFee: counterFee,
    totalFee: onlineFee + counterFee,
    visitsNeeded: visitCount,
    naiveVisits: naiveOffices.size,
    naiveFee: naiveFee,
    savedVisits: Math.max(0, naiveOffices.size - visitCount),
    savedWon: Math.max(0, naiveFee - (onlineFee + counterFee)),
    empty: wanted.length === 0,
  };
}

/**
 * Write what to say at each window, and what to check before leaving.
 *
 * The words come from the plan, so a fee or a certificate in them is one the page
 * computed, never a number a model made up.
 *
 * :param plan: The result of planFor().
 * :return: One script per office, plus the questions to ask and the checks before going.
 */
export function scriptFor(plan) {
  const groups = plan.visits.map((group) => {
    const namesKo = group.docs.map((doc) => doc.ko).join(", ");
    const namesEn = group.docs.map((doc) => doc.en).join(", ");
    const linesKo = [`안녕하세요. ${namesKo} 발급받으러 왔습니다.`, "신분증 여기 있습니다."];
    const linesEn = [`Hello, I'm here to collect ${namesEn}.`, "Here is my ID."];
    if (group.proxy) {
      linesKo.push("본인 대신 왔고, 위임장과 위임인 신분증도 가져왔습니다.");
      linesEn.push("I'm collecting for someone else; I have the authorisation letter and their ID.");
    }
    if (group.docs.some((doc) => doc.id === "seal_cert")) {
      linesKo.push("인감증명은 신고된 인감으로 발급되는 거죠?");
      linesEn.push("The seal certificate is issued against the seal I registered, right?");
    }
    if (group.fee > 0) {
      linesKo.push(`수수료는 모두 ${group.fee.toLocaleString("ko-KR")}원으로 알고 있습니다. 맞나요?`);
      linesEn.push(`I understand the total is ${group.fee.toLocaleString("en-US")} won. Is that right?`);
    } else {
      linesKo.push("수수료는 없는 걸로 알고 있습니다. 맞나요?");
      linesEn.push("I understand there is no fee. Is that right?");
    }
    const questionsKo = ["오늘 바로 받을 수 있나요?", "감면 대상인지 확인해 주실 수 있나요?", "번호표는 어디서 뽑나요?"];
    const questionsEn = ["Can I get it today?", "Could you check whether a fee reduction applies?", "Where do I take a queue number?"];
    return {
      office: group.office,
      officeKo: group.officeKo,
      officeEn: group.officeEn,
      docs: group.docs.map((doc) => doc.ko),
      fee: group.fee,
      linesKo: linesKo,
      linesEn: linesEn,
      questionsKo: questionsKo,
      questionsEn: questionsEn,
      bringKo: group.bring.ko,
      bringEn: group.bring.en,
    };
  });
  const beforeKo = [
    "신분증 유효기간 확인",
    plan.online.length ? "온라인 발급분은 PDF로 저장하고 한 부 출력" : "출력이 필요하면 미리 확인",
    plan.visits.length ? "방문 전에 주민센터 운영시간 확인 (평일 09:00–18:00)" : "방문할 곳이 없습니다",
    plan.blockers.length
      ? "본인만 받을 수 있는 서류는 본인이 직접 가야 합니다"
      : plan.proxy
        ? "위임장과 위임인 신분증을 미리 챙기세요"
        : "본인이 직접 가면 신분증과 수수료를 챙기세요",
  ];
  const beforeEn = [
    "Check your photo ID has not expired",
    plan.online.length ? "Save the online copies as PDFs and print one of each" : "Check whether you need a printout",
    plan.visits.length ? "Check the counter's opening hours before you go (weekdays 09:00–18:00)" : "No counter visit is needed",
    plan.blockers.length
      ? "A certificate marked for the person only must be collected by them"
      : plan.proxy
        ? "Sign the authorisation letter and bring the person's ID"
        : "Bring your photo ID and the fee",
  ];
  return {
    groups: groups,
    beforeKo: beforeKo,
    beforeEn: beforeEn,
    checkedOn: CHECKED_ON,
  };
}
