import { randomUUID } from "node:crypto";
import { ParentWorkflow } from "@/components/parents/workflow";
import { DashboardHeading } from "@/components/dashboard/heading";
import { GuardianClaimForm } from "@/components/parents/guardian-forms";
export const dynamic = "force-dynamic";
export default function Invitation() {
  return (
    <ParentWorkflow active="invitation">
      <DashboardHeading
        title="Relier le carnet de mon enfant"
        description="Utilisez l’invitation personnelle remise par le professionnel."
        section="children"
      />
      <section className="panel">
        <h2>Votre invitation personnelle</h2>
        <p>
          Collez l’invitation remise par le soignant. Le carnet s’ouvrira
          après vérification de votre identité par le professionnel.
        </p>
        <GuardianClaimForm operationId={randomUUID()} />
      </section>
    </ParentWorkflow>
  );
}
