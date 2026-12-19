"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/** Likely next screens per workspace, prefetched idle after the shell mounts
 * so the first tap is already warm. Prefetch only fills the private
 * in-memory router cache (30s stale time); nothing is persisted, and the
 * logout hard-reload wipes it. */
export const PREFETCH_ROUTES: Record<string, string[]> = {
  parent: [
    "/parent",
    "/parent/children",
    "/parent/notifications",
    "/parent/requests",
    "/parent/guide",
    "/parent/account",
  ],
  clinician: [
    "/dashboard",
    "/patients",
    "/appointments",
    "/vaccinations",
    "/consultations",
    "/follow-up",
  ],
  provisional: [
    "/provisional",
    "/provisional/children",
    "/provisional/appointments",
    "/provisional/vaccinations",
    "/provisional/consultations",
  ],
  admin: [
    "/admin",
    "/admin/verifications",
    "/admin/professionals",
    "/admin/access",
  ],
};

export function routesToPrefetch(area: string, pathname: string): string[] {
  return (PREFETCH_ROUTES[area] ?? []).filter((route) => route !== pathname);
}

export function RoutePrefetcher({ area }: { area: keyof typeof PREFETCH_ROUTES }) {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    const routes = routesToPrefetch(area, pathname);
    let cancelled = false;
    const timers: number[] = [];
    const start = () => {
      routes.forEach((route, index) => {
        timers.push(
          window.setTimeout(() => {
            if (!cancelled && document.visibilityState === "visible")
              router.prefetch(route);
          }, index * 350),
        );
      });
    };
    const idle: number =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(start, { timeout: 2500 })
        : window.setTimeout(start, 600);
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      if ("cancelIdleCallback" in window)
        window.cancelIdleCallback(idle);
    };
    // Prefetch once per workspace mount, not on every navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [area]);
  return null;
}
