"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** After logout the in-memory router cache still holds the previous
 * session's screens. A hard reload wipes it, so Back cannot resurrect a
 * signed-out workspace. On a plain login visit, refresh clears any stale
 * cache before a different user signs in on the same tab. */
export function CacheWipe({ signedOut }: { signedOut: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (signedOut) window.location.replace("/login");
    else router.refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signedOut]);
  return null;
}
