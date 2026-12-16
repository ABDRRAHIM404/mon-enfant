import { redirect } from "next/navigation";

/** Settings merged into Mon compte (Phase 4). Old URL keeps working. */
export default function Settings() {
  redirect("/parent/account");
}
