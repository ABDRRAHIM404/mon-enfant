import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const rpc = vi.hoisted(() => vi.fn());
const signOut = vi.hoisted(() => vi.fn());
vi.mock("@/lib/auth", () => ({
  requireUser: async () => ({ supabase: { rpc, auth: { signOut } } }),
}));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`REDIRECT:${url}`);
  },
}));

import Conditions from "../src/app/conditions/page";
import Confidentialite from "../src/app/confidentialite/page";
import MentionsLegales from "../src/app/mentions-legales/page";
import sitemap from "../src/app/sitemap";
import {
  CONSENT_TEXT_VERSION,
  CONSENT_TYPES,
  recordConsent,
} from "../src/lib/consent";
import {
  DELETION_CONFIRMATION_PHRASE,
  validateDeletionRequest,
} from "../src/lib/account-deletion";
import { requestAccountDeletion } from "../src/app/account/deletion-actions";

describe("legal pages", () => {
  it("renders conditions with heading, version, links and blanks", () => {
    const html = renderToStaticMarkup(Conditions());
    expect(html).toContain("Conditions");
    expect(html).toContain("d’utilisation.");
    expect(html).toContain("Version du 16 décembre 2026");
    expect(html).toContain("[À COMPLÉTER]");
    expect(html).toContain('href="/confidentialite"');
    expect(html).toContain('href="/mentions-legales"');
    expect(html).not.toContain("BROUILLON");
  });

  it("renders confidentialite with loi 09-08 rights and hosting", () => {
    const html = renderToStaticMarkup(Confidentialite());
    expect(html).toContain("confidentialité.");
    expect(html).toContain("Vos droits (loi 09-08)");
    expect(html).toContain("Supabase (région Paris, France)");
    expect(html).toContain("Version du 16 décembre 2026");
    expect(html).toContain("[À COMPLÉTER]");
    expect(html).toContain('href="/conditions"');
    expect(html).toContain('href="/mentions-legales"');
    expect(html).not.toContain("BROUILLON");
  });

  it("renders mentions légales with identity blanks, nothing invented", () => {
    const html = renderToStaticMarkup(MentionsLegales());
    expect(html).toContain("Mentions");
    expect(html).toContain("légales.");
    expect(html).toContain("Déclaration CNDP");
    expect(html).toContain("Vercel Inc.");
    expect(html).toContain("[À COMPLÉTER]");
    expect(html).toContain('href="/conditions"');
    expect(html).toContain('href="/confidentialite"');
    expect(html).not.toContain("BROUILLON");
  });

  it("lists the three legal URLs in the sitemap", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://mon-enfant.vercel.app/",
      "https://mon-enfant.vercel.app/conditions",
      "https://mon-enfant.vercel.app/confidentialite",
      "https://mon-enfant.vercel.app/mentions-legales",
    ]);
  });
});

describe("consent recording", () => {
  it("pins the text version to the legal pages version date", () => {
    expect(CONSENT_TEXT_VERSION).toBe("2026-12-16");
    expect(CONSENT_TYPES).toEqual([
      "child_record",
      "qr_share",
      "guardian_link",
      "terms",
      "clinician_attestation",
    ]);
  });

  it("records through the RPC with type, version and context", async () => {
    const client = { rpc: vi.fn(async () => ({ error: null })) };
    await expect(
      recordConsent(client, "qr_share", { child_id: "fictif" }),
    ).resolves.toBe(true);
    expect(client.rpc).toHaveBeenCalledWith("record_consent", {
      p_type: "qr_share",
      p_version: "2026-12-16",
      p_context: { child_id: "fictif" },
    });
  });

  it("tolerates a missing RPC (migration not applied) without throwing", async () => {
    const failing = {
      rpc: vi.fn(async () => ({
        error: { code: "PGRST202", message: "function not found" },
      })),
    };
    await expect(recordConsent(failing, "terms")).resolves.toBe(false);
    const throwing = {
      rpc: vi.fn(async () => {
        throw new Error("network");
      }),
    };
    await expect(recordConsent(throwing, "child_record")).resolves.toBe(
      false,
    );
  });
});

describe("account deletion request", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    signOut.mockResolvedValue({ error: null });
  });

  it("validates checkbox, typed phrase and role", () => {
    expect(
      validateDeletionRequest({
        confirmed: true,
        phrase: DELETION_CONFIRMATION_PHRASE,
        role: "parent",
      }),
    ).toBeNull();
    expect(
      validateDeletionRequest({
        confirmed: false,
        phrase: DELETION_CONFIRMATION_PHRASE,
        role: "parent",
      }),
    ).toContain("Cochez");
    expect(
      validateDeletionRequest({
        confirmed: true,
        phrase: "supprimer",
        role: "clinician",
      }),
    ).toContain("SUPPRIMER");
    expect(
      validateDeletionRequest({
        confirmed: true,
        phrase: DELETION_CONFIRMATION_PHRASE,
        role: "admin",
      }),
    ).not.toBeNull();
  });

  function deletionForm(phrase: string) {
    const form = new FormData();
    form.set("role", "parent");
    form.set("confirm", "on");
    form.set("phrase", phrase);
    return form;
  }

  it("rejects a wrong phrase before any RPC call", async () => {
    const state = await requestAccountDeletion({}, deletionForm("non"));
    expect(state.error).toContain("SUPPRIMER");
    expect(rpc).not.toHaveBeenCalled();
    expect(signOut).not.toHaveBeenCalled();
  });

  it("shows an honest error and stays signed in when the RPC fails", async () => {
    rpc.mockResolvedValue({ error: { code: "PGRST202" } });
    const state = await requestAccountDeletion(
      {},
      deletionForm(DELETION_CONFIRMATION_PHRASE),
    );
    expect(state.error).toContain("n’a pas pu être enregistrée");
    expect(signOut).not.toHaveBeenCalled();
  });

  it("records the request, signs out and redirects to login", async () => {
    rpc.mockResolvedValue({ error: null, data: "request-id" });
    await expect(
      requestAccountDeletion({}, deletionForm(DELETION_CONFIRMATION_PHRASE)),
    ).rejects.toThrow("REDIRECT:/login?deletion=requested");
    expect(rpc).toHaveBeenCalledWith("request_account_deletion", {
      p_role: "parent",
    });
    expect(signOut).toHaveBeenCalled();
  });
});
