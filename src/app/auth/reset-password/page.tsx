import { requireUser } from "@/lib/auth";
import { AuthPageShell } from "@/components/auth-shell";
import { PasswordResetForm } from "@/components/recovery-form";
export const dynamic = "force-dynamic";
export default async function ResetPassword() {
  await requireUser();
  return (
    <AuthPageShell
      eyebrow="SÉCURITÉ DU COMPTE"
      title="Choisissez un nouveau mot de passe."
    >
      <PasswordResetForm />
    </AuthPageShell>
  );
}
