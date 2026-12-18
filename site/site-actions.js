// Registers One Trip Desk's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// Every action wraps App.page or the pure planner in data/catalog.js, so a tick in the
// chat and a tick on the page are the same tick, and no fee is ever written by a model.
import { App } from "./app.js";
import {
  CHECKED_ON,
  DOCUMENTS,
  SOURCES,
  documentIds,
  getDocument,
  planFor,
  scriptFor,
} from "./data/catalog.js";

/**
 * Describes the desk's operations as actions the agents can call.
 *
 * The runtime checks arguments against inputSchema before execute runs, and asks the
 * visitor to confirm "irreversible" actions first.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.setNeedsAction());
    actions.register(SiteActions.lookupDocumentAction());
    actions.register(SiteActions.planDocumentsAction());
    actions.register(SiteActions.counterScriptAction());
    actions.register(SiteActions.lockPlanAction());
  }

  /** Read the page: the table, the ticks, the plan and the script. */
  static readStateAction() {
    return {
      name: "get_desk_state",
      description:
        "Read this page: the certificate table (id, Korean and English name, office, counter fee, online portal), the life events, the visitor's current ticks and deputy mode, the computed plan, the counter script, any locked plan, and the sources. Call it before answering about fees, offices or the plan, and again in each turn that needs it: the visitor can also tick boxes on the page.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: SiteActions.readState,
    };
  }

  /** Return the page's state. */
  static readState() {
    return App.page.getState();
  }

  /** Put a life event's certificates, or an explicit list, on the page. */
  static setNeedsAction() {
    return {
      name: "set_needs",
      description:
        "Call it only when the visitor asks to change which certificates they need. Give eventId to use a life event's usual set, or ids to replace the list outright; both may be given, and the event's certificates come first. proxy says whether a deputy will go to the counter. It ticks the boxes on the visible page and returns the new plan summary, or ok false with a reason. Use ids from website_get_desk_state.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          eventId: {
            type: "string",
            enum: ["move", "lease", "family", "business", "car"],
            description: "A life event id from website_get_desk_state. Its certificates are added.",
          },
          ids: {
            type: "array",
            maxItems: 11,
            description: "Certificate ids from website_get_desk_state. They replace the current list unless eventId is also given.",
            items: { type: "string", enum: documentIds() },
          },
          proxy: {
            type: "boolean",
            description: "True when someone else will go to the counter for the visitor.",
          },
        },
      },
      execute: SiteActions.setNeeds,
    };
  }

  /** Set the checklist through the page's own operation. */
  static setNeeds(args) {
    return App.page.setNeeds(args);
  }

  /** Read one certificate's row. */
  static lookupDocumentAction() {
    return {
      name: "lookup_document",
      description:
        "Read one certificate's row: which office issues it, the counter fee, the online portal and its fee, the kiosk fee, the processing time, who may collect it and with which papers, its validity and any note, with the source each figure came from. Call it before quoting a fee or a rule for a certificate. It reads public data only and changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: documentIds(),
            description: "The certificate id from website_get_desk_state.",
          },
        },
      },
      execute: SiteActions.lookupDocument,
    };
  }

  /** Return one certificate's row. */
  static lookupDocument(args) {
    const doc = getDocument(args.id);
    if (!doc) {
      return { ok: false, reason: `No certificate with the id "${args.id}".` };
    }
    return {
      ok: true,
      checkedOn: CHECKED_ON,
      id: doc.id,
      ko: doc.ko,
      en: doc.en,
      office: doc.office,
      whatKo: doc.whatKo,
      whatEn: doc.whatEn,
      counterFee: doc.fee,
      feeNoteKo: doc.feeNoteKo,
      feeNoteEn: doc.feeNoteEn,
      online: doc.online,
      kioskFee: doc.kioskFee,
      processingKo: doc.processingKo,
      processingEn: doc.processingEn,
      proxy: doc.proxy,
      validityKo: doc.validityKo,
      validityEn: doc.validityEn,
      bringKo: doc.bringKo,
      bringEn: doc.bringEn,
      notesKo: doc.notesKo || null,
      notesEn: doc.notesEn || null,
      sources: doc.sources.map((id) => SOURCES.find((source) => source.id === id)).filter(Boolean),
    };
  }

  /** Work out the visit plan for a set of certificates. */
  static planDocumentsAction() {
    return {
      name: "plan_documents",
      description:
        "Work out the fewest counter visits for certificates: which can be issued online, which office each remaining one needs, the fee of each part, the total, the visits saved against going to a counter for everything, and any certificate only the person can collect. Leave ids out to plan the page's current ticks. This is the page's own arithmetic on its fee table. It changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          ids: {
            type: "array",
            maxItems: 11,
            description: "Certificate ids to plan. Leave it out to use the page's current ticks.",
            items: { type: "string", enum: documentIds() },
          },
          proxy: {
            type: "boolean",
            description: "True when a deputy will go. Leave it out to use the page's mode.",
          },
        },
      },
      execute: SiteActions.planDocuments,
    };
  }

  /** Plan through the same function the page uses. */
  static planDocuments(args) {
    const state = App.page.getState().needs;
    const ids = Array.isArray(args.ids) ? args.ids : state.ids;
    const proxy = typeof args.proxy === "boolean" ? args.proxy : state.proxy;
    for (const id of ids) {
      if (!getDocument(id)) {
        return { ok: false, reason: `No certificate with the id "${id}".`, field: "ids" };
      }
    }
    const plan = planFor(ids, { proxy: proxy });
    return {
      ok: true,
      checkedOn: CHECKED_ON,
      plan: plan,
      note: plan.empty
        ? "No certificate is chosen yet."
        : `${plan.visitsNeeded} counter visit(s) and ${plan.totalFee} won, saving ${plan.savedVisits} visit(s) and ${plan.savedWon} won.`,
    };
  }

  /** Read the words for the counter. */
  static counterScriptAction() {
    return {
      name: "get_counter_script",
      description:
        "Read the sentences to say at each counter, the questions to ask, and the checks before leaving, all built from the plan's own offices and fees. Leave ids out to use the page's current ticks. Use its numbers as they are; do not rewrite a fee. It changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          ids: {
            type: "array",
            maxItems: 11,
            description: "Certificate ids to build the script for. Leave it out to use the page's current ticks.",
            items: { type: "string", enum: documentIds() },
          },
          proxy: {
            type: "boolean",
            description: "True when a deputy will go. Leave it out to use the page's mode.",
          },
        },
      },
      execute: SiteActions.counterScript,
    };
  }

  /** Build the script for the ticks or for the given certificates. */
  static counterScript(args) {
    const state = App.page.getState().needs;
    const ids = Array.isArray(args.ids) ? args.ids : state.ids;
    const proxy = typeof args.proxy === "boolean" ? args.proxy : state.proxy;
    for (const id of ids) {
      if (!getDocument(id)) {
        return { ok: false, reason: `No certificate with the id "${id}".`, field: "ids" };
      }
    }
    const plan = planFor(ids, { proxy: proxy });
    if (plan.empty) {
      return { ok: false, reason: "No certificate is chosen yet, so there is nothing to say at a counter." };
    }
    return { ok: true, script: scriptFor(plan), plan: { visits: plan.visitsNeeded, totalFee: plan.totalFee } };
  }

  /** Lock the plan, which the visitor confirms first. */
  static lockPlanAction() {
    return {
      name: "lock_plan",
      description:
        "Lock the visitor's current plan and put a short code on the page. Ask first whether they want the plan kept, then call it only when they ask. In the turn you call it, first call website_get_desk_state and wait for its result: the plan must not be empty. The browser asks the visitor to confirm. It stores nothing outside this tab and sends nothing.",
      effect: "irreversible",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: SiteActions.lockPlan,
    };
  }

  /** Lock through the page's own operation. */
  static lockPlan() {
    return App.page.lockPlan();
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
