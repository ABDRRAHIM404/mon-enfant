"use client";

import { useActionState, useId, useState } from "react";
import { requestAccountDeletion } from "@/app/account/deletion-actions";
import {
  DELETION_CONFIRMATION_PHRASE,
  type DeletionRole,
} from "@/lib/account-deletion";

/**
 * « Supprimer mon compte » danger section for the parent and clinician
 * account pages. The copy is deliberately exact: a request is recorded and
 * processed manually within 30 days; access is revoked at processing;
 * clinical records are anonymized or retained per legal obligations.
 */
export function DeleteAccountSection({ role }: { role: DeletionRole }) {
  const [state, action, pending] = useActionState(
    requestAccountDeletion,
    {},
  );
  const [confirmed, setConfirmed] = useState(false);
  const [phrase, setPhrase] = useState("");
  const errorId = useId();
  const ready = confirmed && phrase.trim() === DELETION_CONFIRMATION_PHRASE;
  return (
    <section
      className="delete-account"
      aria-labelledby={`delete-account-${role}`}
    >
      <h2 id={`delete-account-${role}`}>Supprimer mon compte</h2>
      <p>
        Vous pouvez demander la suppression de votre compte. Votre demande
        est enregistrée puis traitée manuellement sous 30 jours. Votre accès
        est révoqué au moment du traitement ; les dossiers cliniques sont
        anonymisés ou conservés selon les obligations légales de
        conservation du dossier médical.
      </p>
      <p>
        Après l’envoi, vous serez déconnecté. Si la demande ne peut pas être
        enregistrée, un message vous le dira et rien ne sera transmis.
      </p>
      <form
        action={action}
        className="auth-form"
        aria-describedby={state.error ? errorId : undefined}
        aria-busy={pending}
      >
        <input type="hidden" name="role" value={role} />
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="confirm"
            required
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
          />
          Je comprends que ma demande sera traitée manuellement sous 30
          jours et que mon accès sera révoqué au traitement.
        </label>
        <label htmlFor={`delete-phrase-${role}`}>
          Tapez {DELETION_CONFIRMATION_PHRASE} pour confirmer
        </label>
        <input
          id={`delete-phrase-${role}`}
          name="phrase"
          autoComplete="off"
          spellCheck={false}
          required
          value={phrase}
          onChange={(event) => setPhrase(event.target.value)}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? errorId : undefined}
        />
        {state.error && (
          <p id={errorId} className="form-error" role="alert">
            {state.error}
          </p>
        )}
        <button
          className="button danger"
          type="submit"
          disabled={pending || !ready}
        >
          {pending
            ? "Envoi de la demande…"
            : "Demander la suppression de mon compte"}
        </button>
      </form>
    </section>
  );
}
