import { requireUser } from "@/lib/auth";
import { BetaGuide } from "@/components/beta-guide";

export const dynamic = "force-dynamic";
export default async function ParentGuide() {
  await requireUser();
  return <BetaGuide audience="parent" />;
}
