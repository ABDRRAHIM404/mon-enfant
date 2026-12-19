import { RoutePrefetcher } from "@/components/route-prefetcher";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RoutePrefetcher area="admin" />
      {children}
    </>
  );
}
