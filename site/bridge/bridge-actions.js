// The reads this site shares with other agent sites, through its action bridge.
//
// The build names this file in bridge/agent-manifest.json. When another site's assistant
// calls this network, the bridge loads this module in a hidden frame on this site's
// origin, which has no page. So it reads only the public table in data/catalog.js and
// never touches the DOM.
//
// Every read here returns facts the public page already shows: fees, offices, validity,
// who may collect a certificate, and the arithmetic of a visit plan. Nothing personal is
// read or returned, which is why each one is shared with every site ("*").
import {
  CHECKED_ON,
  SOURCES,
  getDocument,
  documentIds,
  planFor,
  scriptFor,
} from "../data/catalog.js";

/**
 * Shares One Trip Desk's public reads with any caller.
 *
 * A caller runs these in this origin's hidden frame, on its own visitor's key, and gets
 * only what is returned here: no page state and no visitor's checklist.
 */
class BridgeActions {
  /**
   * Register the shared reads.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(BridgeActions.lookupDocumentAction());
    actions.register(BridgeActions.planDocumentsAction());
    actions.register(BridgeActions.counterScriptAction());
  }

  /** One certificate's public row. */
  static lookupDocumentAction() {
    return {
      name: "lookup_document",
      description:
        "Read one Korean certificate's public row: issuing office, counter fee, online portal and fee, kiosk fee, processing time, who may collect it and with which papers, validity, notes, and the official source of each figure. Public data only.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: { type: "string", enum: documentIds(), description: "The certificate id." },
        },
      },
      execute: BridgeActions.lookupDocument,
    };
  }

  /** Return one certificate's public row. */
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
      counterFee: doc.fee,
      online: doc.online,
      kioskFee: doc.kioskFee,
      processingKo: doc.processingKo,
      proxy: doc.proxy,
      validityKo: doc.validityKo,
      validityEn: doc.validityEn,
      notesKo: doc.notesKo || null,
      notesEn: doc.notesEn || null,
      sources: doc.sources.map((id) => SOURCES.find((source) => source.id === id)).filter(Boolean),
    };
  }

  /** The fewest-visit plan for a set of certificates. */
  static planDocumentsAction() {
    return {
      name: "plan_documents",
      description:
        "Plan the fewest Korean counter visits for a set of certificates: which can be issued online, which office each remaining one needs, the fee of each part, the total, the savings against counter visits for everything, and any certificate only the person can collect. Public fee table arithmetic; changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["ids"],
        properties: {
          ids: {
            type: "array",
            minItems: 1,
            maxItems: 11,
            items: { type: "string", enum: documentIds() },
            description: "The certificate ids to plan.",
          },
          proxy: { type: "boolean", description: "True when a deputy will go." },
        },
      },
      execute: BridgeActions.planDocuments,
    };
  }

  /** Plan for a caller that named the certificates. */
  static planDocuments(args) {
    for (const id of args.ids || []) {
      if (!getDocument(id)) {
        return { ok: false, reason: `No certificate with the id "${id}".`, field: "ids" };
      }
    }
    const plan = planFor(args.ids, { proxy: Boolean(args.proxy) });
    return { ok: true, checkedOn: CHECKED_ON, plan: plan };
  }

  /** The words for the counter. */
  static counterScriptAction() {
    return {
      name: "get_counter_script",
      description:
        "Read the Korean sentences to say at each counter for a set of certificates, the questions to ask and the checks before leaving, built from the visit plan's own offices and fees. Public data only; changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["ids"],
        properties: {
          ids: {
            type: "array",
            minItems: 1,
            maxItems: 11,
            items: { type: "string", enum: documentIds() },
            description: "The certificate ids to write the script for.",
          },
          proxy: { type: "boolean", description: "True when a deputy will go." },
        },
      },
      execute: BridgeActions.counterScript,
    };
  }

  /** Build the script for the certificates a caller named. */
  static counterScript(args) {
    for (const id of args.ids || []) {
      if (!getDocument(id)) {
        return { ok: false, reason: `No certificate with the id "${id}".`, field: "ids" };
      }
    }
    const plan = planFor(args.ids, { proxy: Boolean(args.proxy) });
    if (plan.empty) {
      return { ok: false, reason: "No certificate was named." };
    }
    return { ok: true, script: scriptFor(plan) };
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
