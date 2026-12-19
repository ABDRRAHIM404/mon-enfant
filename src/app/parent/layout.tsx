import { WorkspaceShell } from "@/components/workspace-shell";
import { RoutePrefetcher } from "@/components/route-prefetcher";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfig } from "@/lib/supabase/config";
import "./parent.css";

export const dynamic = "force-dynamic";

/** One shell for every parent page: consistent nav, unread badge and
 * mobile bottom nav. Pages render content only. The invitation page can
 * be opened before sign-in, so auth is optional here — each page keeps
 * its own guard, and the badge simply stays hidden when signed out. */
async function unreadTotal(): Promise<number | undefined> {
  if (!supabaseConfig()) return undefined;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user || user.is_anonymous) return undefined;
    const { data, error } = await supabase.rpc("parent_home_summary");
    if (error) return undefined;
    const total = (data as { unread_total?: unknown })?.unread_total;
    return typeof total === "number" ? total : undefined;
  } catch {
    return undefined;
  }
}

export default async function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const unread = await unreadTotal();
  return (
    <WorkspaceShell area="parent" unread={unread}>
      <RoutePrefetcher area="parent" />
      {children}
    </WorkspaceShell>
  );
}
