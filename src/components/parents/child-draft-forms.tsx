"use client";
import Link from "next/link";
import {
  useActionState,
  useEffect,
  useState,
  useTransition,
  useId,
} from "react";
import {
  addParentChildDraft,
  issueParentChildDraft,
} from "@/app/parent/actions";
import { QrCode } from "@/components/qr/code";

export function AddChildDraftForm({
  operationId,
  today,
}: {
  operationId: string;
  today: string;
}) {
  const [state, save, pending] = useActionState(addParentChildDraft, {});
  const errorId = useId();
  return (
    <form
      aria-describedby={state.error ? errorId : undefined}
      action={save}
      className="auth-form"
      onReset={(event) => event.preventDefault()}
    >
      <input type="hidden" name="operationId" value={operationId} />
      <label>
        Prénom
        <input
          name="givenName"
          maxLength={100}
          required
          autoComplete="given-name"
        />
      </label>
      <label>
        Nom
        <input
          name="familyName"
          maxLength={100}
          required
          autoComplete="family-name"
        />
      </label>
      <label>
        Date de naissance
        <input
          name="birthDate"
          type="date"
          min="1900-01-01"
          max={today}
          required
        />
      </label>
      <label className="checkbox-label">
        <input name="consent" type="checkbox" required />
        <span>
          Je suis le parent ou le tuteur légal de cet enfant. J’autorise Mon
          Enfant à créer son carnet de santé numérique et à y enregistrer les
          informations de suivi (consultations, vaccinations, croissance,
          rendez-vous) saisies par les soignants que j’autorise. J’ai lu la{" "}
          <Link href="/confidentialite">politique de confidentialité</Link>.
          Je sais que je peux consulter et exporter ce carnet, demander une
          correction et révoquer les accès à tout moment.
        </span>
      </label>
      {state.error && (
        <p id={errorId} role="alert" className="form-error">
          {state.error}
        </p>
      )}
      <button className="button primary" disabled={pending}>
        {pending ? "Enregistrement…" : "Enregistrer la fiche"}
      </button>
    </form>
  );
}

export function ChildDraftQr({ draftId }: { draftId: string }) {
  const [consent, setConsent] = useState(false);
  const [code, setCode] = useState<{ url: string; expiresAt: string }>();
  const [error, setError] = useState("");
  const errorId = useId();
  const [pending, startTransition] = useTransition();
  useEffect(() => {
    if (!code) return;
    const timer = setTimeout(
      () => setCode(undefined),
      Math.max(0, Date.parse(code.expiresAt) - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [code]);
  return (
    <div className="actions">
      {code ? (
        <div className="share-secret">
          <QrCode
            value={code.url}
            label="QR de la fiche à montrer au médecin"
          />
          <p className="fine">
            Ce QR sert une seule fois, pendant cinq minutes.
          </p>
          <label>
            Lien temporaire
            <input
              readOnly
              value={code.url}
              onFocus={(event) => event.currentTarget.select()}
            />
          </label>
        </div>
      ) : (
        <>
          <label className="parent-consent">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
            />{" "}
            J’autorise le médecin à consulter cette fiche et à traiter ma
            demande d’accès au carnet de mon enfant.
          </label>
          <button
            aria-describedby={error ? errorId : undefined}
            className="button secondary"
            type="button"
            disabled={pending || !consent}
            onClick={() => {
              setError("");
              startTransition(async () => {
                try {
                  const result = await issueParentChildDraft(draftId);
                  if (result.url && result.expiresAt)
                    setCode({ url: result.url, expiresAt: result.expiresAt });
                  else setError(result.error ?? "Impossible d’afficher le QR.");
                } catch {
                  setError("Impossible d’afficher le QR. Réessayez.");
                }
              });
            }}
          >
            {pending ? "Préparation…" : "Afficher le QR pour le médecin"}
          </button>
        </>
      )}
      {error && (
        <p id={errorId} role="alert" className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}
