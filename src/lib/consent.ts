/**
 * Timestamped consent records (legal launch, 16 Dec 2026).
 *
 * Every consent checkbox in the product records who accepted what, with the
 * version of the text shown, through the `record_consent` RPC
 * (supabase/migrations/20261216140000_consent_and_deletion_requests.sql).
 *
 * Recording is tolerant by design: until that migration is applied to the
 * Supabase project the RPC does not exist, and a missing or failing RPC must
 * never block the user flow that collected the consent. Failures are logged
 * (type only, no personal data) and swallowed.
 */
export const CONSENT_TEXT_VERSION = "2026-12-16";

export type ConsentType =
  | "child_record"
  | "qr_share"
  | "guardian_link"
  | "terms"
  | "clinician_attestation";

export const CONSENT_TYPES: readonly ConsentType[] = [
  "child_record",
  "qr_share",
  "guardian_link",
  "terms",
  "clinician_attestation",
];

/** Minimal shape of the Supabase client this helper needs. */
export type ConsentRpcClient = {
  rpc: (
    name: string,
    args: Record<string, unknown>,
  ) => PromiseLike<{ error: unknown }>;
};

/**
 * Record one consent acceptance. Returns true when the record was stored,
 * false when it could not be (RPC missing/failing). Never throws.
 */
export async function recordConsent(
  supabase: ConsentRpcClient,
  type: ConsentType,
  context: Record<string, unknown> = {},
): Promise<boolean> {
  try {
    const { error } = await supabase.rpc("record_consent", {
      p_type: type,
      p_version: CONSENT_TEXT_VERSION,
      p_context: context,
    });
    if (error) {
      console.error(
        JSON.stringify({
          event: "consent_record_failed",
          consent_type: type,
          text_version: CONSENT_TEXT_VERSION,
          at: new Date().toISOString(),
        }),
      );
      return false;
    }
    return true;
  } catch {
    console.error(
      JSON.stringify({
        event: "consent_record_failed",
        consent_type: type,
        text_version: CONSENT_TEXT_VERSION,
        at: new Date().toISOString(),
      }),
    );
    return false;
  }
}
