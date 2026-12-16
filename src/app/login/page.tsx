import { AuthShell } from "@/components/auth-shell";
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{
    confirmation?: string;
    password?: string;
    audience?: string;
    next?: string;
    deletion?: string;
  }>;
}) {
  const { confirmation, password, audience, next, deletion } =
    await searchParams;
  return (
    <>
      {confirmation === "invalid" && (
        <div className="confirmation-error" role="alert">
          Le lien de confirmation est invalide ou a expiré. Demandez un nouveau
          lien à votre administrateur.
        </div>
      )}
      {deletion === "requested" && (
        <div className="notice" role="status">
          Votre demande de suppression de compte est enregistrée. Elle sera
          traitée manuellement sous 30 jours ; votre accès sera révoqué au
          moment du traitement.
        </div>
      )}
      {password === "updated" && (
        <div className="notice" role="status">
          Votre mot de passe a été modifié. Connectez-vous avec le nouveau mot
          de passe.
        </div>
      )}
      <AuthShell
        mode="login"
        parent={audience !== "clinician"}
        invitation={next === "invitation"}
      />
    </>
  );
}
