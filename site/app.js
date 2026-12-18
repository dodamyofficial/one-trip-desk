// One Trip Desk — the page itself.
//
// The page and the agent's tools run the same functions: the visitor's ticks, the plan
// and the counter script all come from App.page, so the chat can never say something the
// page would not compute. Nothing here stores or sends a personal detail: the checklist
// is a list of certificate ids, and the plan is arithmetic on the public fee table.
import {
  CHECKED_ON,
  DOCUMENTS,
  EVENTS,
  OFFICES,
  PORTALS,
  SOURCES,
  deskFacts,
  documentIds,
  getDocument,
  planFor,
  scriptFor,
} from "./data/catalog.js";

/** The words on the page, in the two languages the desk speaks. */
const TEXT = {
  ko: {
    pickEvent: "무엇을 하시나요?",
    pickDocs: "필요한 서류를 직접 고르셔도 됩니다.",
    self: "제가 직접 갑니다",
    proxy: "다른 사람이 대신 갑니다",
    planTitle: "방문 계획",
    empty: "서류를 하나 이상 고르면 계획이 여기에 나옵니다.",
    online: "오늘 온라인으로 끝내기",
    visits: "창구 방문",
    noVisit: "방문할 곳이 없습니다.",
    blockers: "본인만 받을 수 있는 서류",
    total: "합계",
    whoGroup: "누가 가나요?",
    docList: "서류 목록",
    saved: "줄어든 방문",
    savedWon: "아낀 수수료",
    free: "무료",
    won: "원",
    scriptTitle: "창구에서 할 말",
    scriptEmpty: "방문할 곳이 생기면 여기에 안내 문장이 나옵니다.",
    readAloud: "소리 내어 읽기",
    stopReading: "읽기 멈춤",
    before: "가기 전에 확인",
    lock: "이 계획으로 확정",
    clear: "처음부터",
    lockedNote: "확정된 계획",
    sources: "출처",
    checked: "확인일",
    bring: "가져갈 것",
    validity: "유효기간",
    fee: "수수료",
    kiosk: "무인발급기",
    processing: "처리",
    note: "참고",
    eventSteps: "서류 외에 챙길 일",
    docsCount: "선택한 서류",
    disclaimer: "공개 정보로 만든 안내입니다. 공식 안내가 아니며, 최종 판단은 발급 기관이 합니다.",
  },
  en: {
    pickEvent: "What are you doing?",
    pickDocs: "Or pick the certificates yourself.",
    self: "I am going myself",
    proxy: "Someone is going for me",
    planTitle: "Your visit plan",
    empty: "Pick at least one certificate and the plan appears here.",
    online: "Finish online tonight",
    visits: "Counter visits",
    noVisit: "No counter visit is needed.",
    blockers: "Certificates only the person can collect",
    total: "Total",
    whoGroup: "Who is going?",
    docList: "Certificates",
    saved: "Visits saved",
    savedWon: "Fees saved",
    free: "free",
    won: " won",
    scriptTitle: "What to say at the window",
    scriptEmpty: "The words appear here once there is a counter to visit.",
    readAloud: "Read aloud",
    stopReading: "Stop reading",
    before: "Check before you go",
    lock: "Lock this plan",
    clear: "Start again",
    lockedNote: "Locked plan",
    sources: "Sources",
    checked: "Checked",
    bring: "Take",
    validity: "Validity",
    fee: "Fee",
    kiosk: "Kiosk",
    processing: "Processing",
    note: "Note",
    eventSteps: "Steps beyond the certificates",
    docsCount: "Certificates chosen",
    disclaimer: "Built from public information. Not official advice; the issuing office decides.",
  },
};

/**
 * The desk's state and everything the page draws from it.
 *
 * One instance is shared by the page and the agent tools, so a tick in the chat and a
 * tick on the page are the same tick.
 */
class Desk {
  constructor() {
    /** The certificate ids the visitor needs. It starts with the moving-home example. */
    this.ids = [...EVENTS[0].docs];
    /** True when a deputy will go to the counter. */
    this.proxy = false;
    /** "ko" or "en". English first, since the submission and the docs are English. */
    this.lang = "en";
    /** The locked plan, or null. */
    this.locked = null;
    /** The life event whose certificates are on the list, or null after a manual change. */
    this.eventId = EVENTS[0].id;
    /** Bumped whenever the checklist or the mode changes. */
    this.version = 0;
    this.started = false;
  }

  /** The page's words for the current language. */
  get text() {
    return TEXT[this.lang];
  }

  /** Attach the page's own buttons, once. */
  start() {
    if (this.started) {
      return;
    }
    this.started = true;
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested === "ko" || requested === "en") {
      this.lang = requested;
      document.documentElement?.setAttribute("lang", requested);
    }
    for (const [id, handler] of [
      ["lang-toggle", () => this.setLanguage(this.lang === "ko" ? "en" : "ko")],
      ["mode-self", () => this.setProxy(false)],
      ["mode-proxy", () => this.setProxy(true)],
      ["lock-plan", () => this.lockPlan()],
      ["clear-plan", () => this.clear()],
      ["read-aloud", () => this.readAloud()],
    ]) {
      const element = document.getElementById(id);
      if (element) {
        element.addEventListener("click", handler);
      }
    }
    this.render();
  }

  /**
   * Read the counter script out loud in Korean, or stop reading.
   *
   * The browser's own speech engine does the reading: nothing is recorded, sent or
   * uploaded, and it works without an AI key. Where the browser has no speech engine the
   * button stays hidden.
   */
  readAloud() {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      return;
    }
    const synth = window.speechSynthesis;
    if (this.speaking) {
      synth.cancel();
      this.speaking = false;
      this.renderScript();
      return;
    }
    const script = this.script();
    const lines = [];
    for (const group of script.groups) {
      lines.push(group.officeKo + "에서 이렇게 말하세요.");
      lines.push(...group.linesKo, ...group.questionsKo);
    }
    if (!lines.length) {
      return;
    }
    const utterance = new window.SpeechSynthesisUtterance(lines.join(" "));
    utterance.lang = "ko-KR";
    utterance.rate = 0.95;
    utterance.onend = () => {
      this.speaking = false;
      this.renderScript();
    };
    this.speaking = true;
    synth.cancel();
    synth.speak(utterance);
    this.renderScript();
  }

  /** Change the page's language and redraw. */
  setLanguage(lang) {
    this.lang = lang === "en" ? "en" : "ko";
    document.documentElement?.setAttribute("lang", this.lang);
    this.applyLanguage();
    this.render();
    if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent("otd-language", { detail: this.lang }));
    }
    return this.lang;
  }

  /** The word for a number of counter visits: "1 visit", "2 visits", "1곳 방문". */
  visitsWord(count) {
    if (this.lang === "ko") {
      return "곳 방문";
    }
    return count === 1 ? " visit" : " visits";
  }

  /**
   * Swap the page's static words for the current language.
   *
   * Each such element carries its Korean and English text in data attributes, so the two
   * versions stay beside each other in the HTML. The Node tests have no page to walk.
   */
  applyLanguage() {
    if (typeof window === "undefined" || typeof document.querySelectorAll !== "function") {
      return;
    }
    for (const element of document.querySelectorAll("[data-ko]")) {
      // The assistant's status line is rewritten by site.js after it boots; leave it to that.
      if (element.id === "assistant-status") {
        continue;
      }
      const words = element.getAttribute(this.lang === "ko" ? "data-ko" : "data-en");
      if (words) {
        element.textContent = words;
      }
    }
  }

  /** The current plan, computed from the ticks. */
  plan() {
    return planFor(this.ids, { proxy: this.proxy });
  }

  /** The counter script for the current plan. */
  script() {
    return scriptFor(this.plan());
  }

  /**
   * Read the page's state as plain JSON, for the agent.
   *
   * :return: The catalogue summary, the ticks, the plan, the script and the sources.
   */
  getState() {
    const plan = this.plan();
    return {
      desk: deskFacts(),
      catalogue: {
        documents: DOCUMENTS.map((doc) => ({
          id: doc.id,
          ko: doc.ko,
          en: doc.en,
          office: doc.office,
          fee: doc.fee,
          online: doc.online ? { portal: doc.online.portal, fee: doc.online.fee } : null,
          proxyAllowed: doc.proxy.allowed,
        })),
        events: EVENTS.map((event) => ({ id: event.id, ko: event.ko, en: event.en, docs: event.docs })),
        offices: OFFICES.map((office) => ({ id: office.id, ko: office.ko, en: office.en, hoursKo: office.hoursKo })),
        portals: PORTALS.map((portal) => ({ id: portal.id, ko: portal.ko, url: portal.url })),
      },
      needs: {
        ids: [...this.ids],
        names: this.ids.map((id) => {
          const doc = getDocument(id);
          return doc ? { ko: doc.ko, en: doc.en } : { ko: id, en: id };
        }),
        proxy: this.proxy,
        version: this.version,
      },
      plan: plan,
      script: this.script(),
      locked: this.locked,
      sources: SOURCES.map((source) => ({ id: source.id, title: source.title, url: source.url })),
      language: this.lang,
      checkedOn: CHECKED_ON,
    };
  }

  /**
   * Set the whole checklist, as the page's event chips do.
   *
   * :param input: {ids: [...], eventId: "..."}. An event puts its own documents on the
   *   list; ids replace the list outright.
   * :return: The new state, or {ok: false, reason}.
   */
  setNeeds(input) {
    const wanted = [];
    let eventId = null;
    const event = input && input.eventId ? EVENTS.find((item) => item.id === input.eventId) : null;
    if (event) {
      eventId = event.id;
      wanted.push(...event.docs);
    }
    for (const id of (input && input.ids) || []) {
      if (!getDocument(id)) {
        return { ok: false, reason: `No certificate with the id "${id}".`, field: "ids" };
      }
      if (!wanted.includes(id)) {
        wanted.push(id);
      }
    }
    if (!event && (input && Array.isArray(input.ids)) && input.ids.length === 0) {
      // An explicit empty list clears the checklist.
      this.ids = [];
    } else if (wanted.length) {
      this.ids = wanted;
    } else if (input && input.eventId) {
      return { ok: false, reason: `No life event with the id "${input.eventId}".`, field: "eventId" };
    }
    if (event) {
      this.eventId = event.id;
    } else if (input && Array.isArray(input.ids)) {
      this.eventId = null;
    }
    if (input && typeof input.proxy === "boolean") {
      this.proxy = input.proxy;
    }
    if (typeof input?.language === "string") {
      this.lang = input.language === "en" ? "en" : "ko";
    }
    this.version += 1;
    this.render();
    return this.summary(`These certificates are on the page: ${this.namesKo().join(", ") || "none"}.`);
  }

  /**
   * Add or remove one certificate, as its tick box does.
   *
   * :param id: The certificate id.
   * :param checked: True to add it, false to remove it.
   * :return: The new state, or {ok: false, reason}.
   */
  setDocument(id, checked) {
    if (!getDocument(id)) {
      return { ok: false, reason: `No certificate with the id "${id}".`, field: "id" };
    }
    const has = this.ids.includes(id);
    if (checked && !has) {
      this.ids = [...this.ids, id];
    } else if (!checked && has) {
      this.ids = this.ids.filter((item) => item !== id);
    } else {
      return this.summary("Nothing changed.");
    }
    // A hand-picked list is no longer the life event's usual set, so its extra steps go.
    this.eventId = null;
    this.version += 1;
    this.render();
    return this.summary(`${checked ? "Added" : "Removed"} ${getDocument(id).ko}.`);
  }

  /** Select a life event's certificates. */
  chooseEvent(eventId) {
    return this.setNeeds({ eventId: eventId });
  }

  /**
   * Say whether a deputy will go.
   *
   * :param proxy: True for a deputy.
   * :return: The new state.
   */
  setProxy(proxy) {
    this.proxy = Boolean(proxy);
    this.version += 1;
    this.render();
    return this.summary(this.proxy ? "A deputy will go to the counter." : "The visitor will go in person.");
  }

  /**
   * Lock the plan, as the confirmation dialog's button does.
   *
   * The plan is kept in this tab only: the desk has no server and stores no personal
   * detail. The code is a short label for the tab, not a booking.
   *
   * :return: The receipt, or {ok: false, reason}.
   */
  lockPlan() {
    const plan = this.plan();
    if (plan.empty) {
      return { ok: false, reason: "Pick at least one certificate before locking a plan." };
    }
    const stamp = new Date();
    const code = `OT-${String(stamp.getFullYear()).slice(2)}${String(stamp.getMonth() + 1).padStart(2, "0")}${String(stamp.getDate()).padStart(2, "0")}-${String(stamp.getHours()).padStart(2, "0")}${String(stamp.getMinutes()).padStart(2, "0")}`;
    this.locked = {
      code: code,
      lockedAt: stamp.toISOString(),
      ids: [...this.ids],
      proxy: this.proxy,
      visits: plan.visitsNeeded,
      totalFee: plan.totalFee,
      savedWon: plan.savedWon,
    };
    this.render();
    return {
      ok: true,
      code: code,
      visits: plan.visitsNeeded,
      totalFee: plan.totalFee,
      certificates: plan.count,
      note: "Kept in this tab only. Print the page to take it with you.",
    };
  }

  /** Drop the ticks, the deputy mode and the locked plan. */
  clear() {
    this.ids = [];
    this.proxy = false;
    this.locked = null;
    this.eventId = null;
    this.version += 1;
    this.render();
    return this.summary("The desk is empty again.");
  }

  /**
   * Check a lock before the page offers it, so a dialog never offers a button that cannot work.
   *
   * :return: The details the dialog shows, or {refusal: reason}.
   */
  checkLock() {
    const plan = this.plan();
    if (plan.empty) {
      return { refusal: "Pick at least one certificate first." };
    }
    return {
      "Certificates": plan.count,
      "Counter visits": plan.visitsNeeded,
      "Total fee": `${plan.totalFee.toLocaleString("ko-KR")}원`,
      "Goes to a counter": this.proxy ? "A deputy" : "The visitor",
    };
  }

  /** The selected certificate names in Korean, for a short answer. */
  namesKo() {
    return this.ids.map((id) => getDocument(id)?.ko || id);
  }

  /**
   * A short summary of the plan, for a tool receipt the model reads.
   *
   * :param note: One line about what just changed.
   * :return: The summary.
   */
  summary(note) {
    const plan = this.plan();
    return {
      ok: true,
      note: note,
      certificates: plan.count,
      proxy: plan.proxy,
      online: plan.online.map((item) => item.ko),
      visits: plan.visits.map((group) => ({ office: group.officeKo, documents: group.docs.map((doc) => doc.ko), fee: group.fee })),
      blockers: plan.blockers.map((item) => item.ko),
      totalFee: plan.totalFee,
      visitsNeeded: plan.visitsNeeded,
      savedVisits: plan.savedVisits,
      savedWon: plan.savedWon,
      version: this.version,
    };
  }

  /** Draw everything the page shows. */
  render() {
    if (typeof document === "undefined") {
      return;
    }
    this.renderModes();
    this.renderEvents();
    this.renderDocuments();
    this.renderPlan();
    this.renderScript();
    this.renderLocked();
    this.applyLanguage();
  }

  /** Mark the chosen mode and the language button. */
  renderModes() {
    const self = document.getElementById("mode-self");
    const proxy = document.getElementById("mode-proxy");
    if (self) {
      self.setAttribute("aria-pressed", String(!this.proxy));
      self.textContent = this.text.self;
    }
    if (proxy) {
      proxy.setAttribute("aria-pressed", String(this.proxy));
      proxy.textContent = this.text.proxy;
    }
    const toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = this.lang === "ko" ? "English" : "한국어";
    const group = document.getElementById("mode-group");
    if (group) group.setAttribute("aria-label", this.text.whoGroup);
  }

  /** Draw the life-event chips. */
  renderEvents() {
    const list = document.getElementById("event-list");
    if (!list) return;
    list.replaceChildren();
    for (const event of EVENTS) {
      const button = document.createElement("button");
      button.className = "chip";
      button.textContent = this.lang === "ko" ? event.ko : event.en;
      button.addEventListener("click", () => this.chooseEvent(event.id));
      list.append(button);
    }
  }

  /** Draw the certificate checklist. */
  renderDocuments() {
    const list = document.getElementById("doc-list");
    if (!list) return;
    list.setAttribute("aria-label", this.text.docList);
    list.replaceChildren();
    for (const doc of DOCUMENTS) {
      const row = document.createElement("label");
      row.className = "doc";
      const box = document.createElement("input");
      box.setAttribute("type", "checkbox");
      box.checked = this.ids.includes(doc.id);
      box.addEventListener("change", () => this.setDocument(doc.id, !this.ids.includes(doc.id)));
      const name = document.createElement("span");
      name.className = "doc-name";
      name.textContent = this.lang === "ko" ? doc.ko : doc.en;
      const meta = document.createElement("span");
      meta.className = "doc-meta";
      const office = OFFICES.find((item) => item.id === doc.office);
      const fee = doc.fee === 0 ? this.text.free : `${doc.fee.toLocaleString("ko-KR")}${this.text.won}`;
      const online = doc.online ? ` · ${PORTALS.find((portal) => portal.id === doc.online.portal)[this.lang]}` : "";
      meta.textContent = `${office[this.lang]} · ${fee}${online}`;
      row.append(box, name, meta);
      list.append(row);
    }
  }

  /** Draw the plan. */
  renderPlan() {
    const box = document.getElementById("plan");
    const summary = document.getElementById("plan-summary");
    if (!box) return;
    const plan = this.plan();
    box.replaceChildren();
    if (plan.empty) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = this.text.empty;
      box.append(empty);
      if (summary) summary.textContent = "";
      return;
    }
    if (summary) {
      const saved = plan.savedWon ? ` · ${this.text.savedWon} ${plan.savedWon.toLocaleString("ko-KR")}${this.text.won}` : "";
      summary.textContent = `${plan.visitsNeeded}${this.visitsWord(plan.visitsNeeded)} · ${plan.totalFee.toLocaleString("ko-KR")}${this.text.won}${saved}`;
    }
    if (plan.online.length) {
      box.append(this.heading(`${this.text.online} (${plan.online.length})`));
      for (const item of plan.online) {
        const row = document.createElement("div");
        row.className = "row";
        const portal = PORTALS.find((entry) => entry.id === item.portal);
        const fee = item.fee === 0 ? this.text.free : `${item.fee.toLocaleString("ko-KR")}${this.text.won}`;
        row.textContent = `${item[this.lang]} — ${portal[this.lang]} · ${fee} · ${this.lang === "ko" ? item.validityKo : item.validityEn}`;
        box.append(row);
      }
    }
    box.append(this.heading(`${this.text.visits} (${plan.visitsNeeded})`));
    if (!plan.visits.length) {
      const none = document.createElement("p");
      none.className = "muted";
      none.textContent = this.text.noVisit;
      box.append(none);
    }
    for (const group of plan.visits) {
      const card = document.createElement("div");
      card.className = "visit";
      const title = document.createElement("h4");
      const office = OFFICES.find((item) => item.id === group.office);
      title.textContent = this.lang === "ko" ? office.fullKo : office.fullEn;
      const hours = document.createElement("p");
      hours.className = "muted";
      hours.textContent = this.lang === "ko" ? office.hoursKo : office.hoursEn;
      card.append(title, hours);
      for (const doc of group.docs) {
        const row = document.createElement("div");
        row.className = "row";
        const fee = doc.fee === 0 ? this.text.free : `${doc.fee.toLocaleString("ko-KR")}${this.text.won}`;
        const kiosk = doc.kioskFee === null || doc.kioskFee === undefined ? "" : ` · ${this.text.kiosk} ${doc.kioskFee.toLocaleString("ko-KR")}${this.text.won}`;
        row.textContent = `${doc[this.lang]} — ${this.text.fee} ${fee}${kiosk} · ${this.lang === "ko" ? doc.processingKo : doc.processingEn}`;
        card.append(row);
        const validity = document.createElement("div");
        validity.className = "muted small";
        validity.textContent = `${this.text.validity}: ${this.lang === "ko" ? doc.validityKo : doc.validityEn}`;
        card.append(validity);
        if (doc.notesKo && this.lang === "ko") {
          const note = document.createElement("div");
          note.className = "muted small";
          note.textContent = `${this.text.note}: ${doc.notesKo}`;
          card.append(note);
        }
        if (doc.notesEn && this.lang === "en") {
          const note = document.createElement("div");
          note.className = "muted small";
          note.textContent = `${this.text.note}: ${doc.notesEn}`;
          card.append(note);
        }
      }
      const bring = document.createElement("p");
      bring.className = "bring";
      bring.textContent = `${this.text.bring}: ${this.lang === "ko" ? group.bring.ko.join(", ") : group.bring.en.join(", ")}`;
      card.append(bring);
      box.append(card);
    }
    if (plan.blockers.length) {
      box.append(this.heading(this.text.blockers));
      for (const item of plan.blockers) {
        const row = document.createElement("div");
        row.className = "row warn";
        row.textContent = `${item[this.lang]} — ${this.lang === "ko" ? item.reasonKo : item.reasonEn}`;
        box.append(row);
      }
    }
    const total = document.createElement("p");
    total.className = "total";
    const savedText = plan.savedWon ? ` · ${this.text.savedWon} ${plan.savedWon.toLocaleString("ko-KR")}${this.text.won}` : "";
    total.textContent = `${this.text.total}: ${plan.totalFee.toLocaleString("ko-KR")}${this.text.won} · ${plan.visitsNeeded}${this.visitsWord(plan.visitsNeeded)}${savedText}`;
    box.append(total);
    const event = this.eventId ? EVENTS.find((item) => item.id === this.eventId) : null;
    if (event) {
      const steps = this.lang === "ko" ? event.stepsKo : event.stepsEn;
      if (steps && steps.length) {
        const stepsBox = document.createElement("div");
        stepsBox.className = "event-steps";
        const stepsHeading = document.createElement("h4");
        stepsHeading.textContent = this.text.eventSteps;
        const stepsList = document.createElement("ul");
        for (const line of steps) {
          const item = document.createElement("li");
          item.textContent = line;
          stepsList.append(item);
        }
        stepsBox.append(stepsHeading, stepsList);
        box.append(stepsBox);
      }
    }
    const sources = document.createElement("p");
    sources.className = "muted small";
    sources.textContent = `${this.text.checked} ${CHECKED_ON} · ${this.text.disclaimer}`;
    box.append(sources);
  }

  /** Draw the counter script. */
  renderScript() {
    const box = document.getElementById("script");
    const button = document.getElementById("read-aloud");
    if (!box) return;
    const script = this.script();
    box.replaceChildren();
    if (button) {
      const canSpeak = typeof window !== "undefined" && Boolean(window.speechSynthesis);
      button.hidden = !canSpeak || !script.groups.length;
      button.textContent = this.speaking ? this.text.stopReading : this.text.readAloud;
    }
    if (!script.groups.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = this.text.scriptEmpty;
      box.append(empty);
      return;
    }
    for (const group of script.groups) {
      const card = document.createElement("div");
      card.className = "script-card";
      const title = document.createElement("h4");
      title.textContent = this.lang === "ko" ? group.officeKo : group.officeEn;
      card.append(title);
      const list = document.createElement("ol");
      for (const line of this.lang === "ko" ? group.linesKo : group.linesEn) {
        const item = document.createElement("li");
        item.textContent = line;
        list.append(item);
      }
      card.append(list);
      const questions = document.createElement("ul");
      for (const question of this.lang === "ko" ? group.questionsKo : group.questionsEn) {
        const item = document.createElement("li");
        item.textContent = question;
        questions.append(item);
      }
      card.append(questions);
      box.append(card);
    }
    const before = document.createElement("div");
    before.className = "before";
    const heading = document.createElement("h4");
    heading.textContent = this.text.before;
    before.append(heading);
    const list = document.createElement("ul");
    for (const line of this.lang === "ko" ? script.beforeKo : script.beforeEn) {
      const item = document.createElement("li");
      item.textContent = line;
      list.append(item);
    }
    before.append(list);
    box.append(before);
  }

  /** Draw the locked plan's badge. */
  renderLocked() {
    const badge = document.getElementById("plan-badge");
    if (!badge) return;
    badge.replaceChildren();
    if (!this.locked) {
      badge.hidden = true;
      return;
    }
    badge.hidden = false;
    badge.textContent = `${this.text.lockedNote}: ${this.locked.code} · ${this.locked.visits}${this.visitsWord(this.locked.visits)} · ${this.locked.totalFee.toLocaleString("ko-KR")}${this.text.won}`;
  }

  /** Make a small heading. */
  heading(text) {
    const heading = document.createElement("h3");
    heading.textContent = text;
    return heading;
  }
}

/** The page object, imported by site.js and site-actions.js. */
export class App {}

App.page = new Desk();

// Boot only in a browser. Node tests import this file and drive App.page themselves.
if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => App.page.start());
  } else {
    App.page.start();
  }
}

export { documentIds };
