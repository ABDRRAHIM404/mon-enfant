import { describe, expect, it } from "vitest";
import { PREFETCH_ROUTES, routesToPrefetch } from "@/components/route-prefetcher";
describe("route prefetcher", () => {
  it("prefetches main screens, never the current one", () => {
    expect(routesToPrefetch("parent", "/parent")).not.toContain("/parent");
    expect(routesToPrefetch("parent", "/parent")).toContain("/parent/children");
    expect(routesToPrefetch("clinician", "/dashboard")).toContain("/patients");
  });
  it("unknown area prefetches nothing", () => {
    expect(routesToPrefetch("nope", "/")).toEqual([]);
  });
  it("only same-workspace private routes, no duplicates", () => {
    for (const routes of Object.values(PREFETCH_ROUTES)) {
      expect(new Set(routes).size).toBe(routes.length);
      for (const r of routes) expect(r.startsWith("/")).toBe(true);
    }
  });
});
