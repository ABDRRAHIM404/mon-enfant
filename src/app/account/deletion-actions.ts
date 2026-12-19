"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { validateDeletionRequest } from "@/lib/account-deletion";

export type DeletionState = { error?: string };

/**
 * Record an account deletion request, then sign out.
 *
 * Honest behavior: this records a request (processed manually within
 * 30 days, access revoked at processing, clinical records anonymized or
 * retained per legal obligations). It does not delete the account itself —
 * there is no service-role key in this codebase. If the RPC fails (for
 * example the migration is not applied yet), the user stays signed in and
 * sees an error; nothing is claimed to be recorded.
 */
export async function requestAccountDeletion(
  _: DeletionState,
  form: FormData,
): Promise<DeletionState> {
  const { supabase } = await requireUser();
  const role = form.get("role");
  const invalid = validateDeletionRequest({
    confirmed: form.get("confirm") === "on",
    phrase: String(form.get("phrase") ?? ""),
    role,
  });
  if (invalid) return { error: invalid };
  const { error } = await supabase.rpc("request_account_deletion", {
    p_role: role,
  });
  if (error)
    return {
      error:
        "Votre demande n’a pas pu être enregistrée. Elle n’a donc pas été transmise : réessayez plus tard, ou contactez-nous pour demander la suppression de votre compte.",
    };
  await supabase.auth.signOut();
  redirect("/login?deletion=requested&signedOut=1");
}
