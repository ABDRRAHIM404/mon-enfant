/**
 * Account deletion request validation (legal launch, 16 Dec 2026).
 *
 * Deletion is a recorded request processed manually within 30 days — there
 * is no service-role key in this codebase, so the app cannot delete the
 * auth user itself. The request is stored through the
 * `request_account_deletion` RPC; access is revoked when the request is
 * processed, and clinical records are anonymized or retained according to
 * legal obligations. The UI says exactly this, nothing more.
 */
export const DELETION_CONFIRMATION_PHRASE = "SUPPRIMER";

export type DeletionRole = "parent" | "clinician";

export function isDeletionRole(value: unknown): value is DeletionRole {
  return value === "parent" || value === "clinician";
}

/**
 * Validate the explicit confirmation (checkbox + typed phrase + role).
 * Returns a French error message, or null when the request may proceed.
 */
export function validateDeletionRequest(input: {
  confirmed: boolean;
  phrase: string;
  role: unknown;
}): string | null {
  if (!isDeletionRole(input.role))
    return "Cette demande ne peut pas être traitée depuis cette page.";
  if (!input.confirmed)
    return "Cochez la case de confirmation pour envoyer la demande.";
  if (input.phrase.trim() !== DELETION_CONFIRMATION_PHRASE)
    return `Tapez ${DELETION_CONFIRMATION_PHRASE} pour confirmer la demande.`;
  return null;
}
