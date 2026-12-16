import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ParentMobileNav } from "../src/components/parent-mobile-nav";
const route = vi.hoisted(() => ({ path: "/" }));
vi.mock("next/navigation", () => ({
  usePathname: () => route.path,
}));
describe("parent mobile navigation context", () => {
  it("does not advertise private parent destinations on public or clinician/admin routes", () => {
    for (const path of [
      "/",
      "/login",
      "/signup",
      "/parent-requests",
      "/admin",
    ]) {
      route.path = path;
      expect(renderToStaticMarkup(ParentMobileNav())).toBe("");
    }
  });
  it("uses canonical child tabs and selects the current destination", () => {
    route.path = "/parent/children/example-child";
    const html = renderToStaticMarkup(ParentMobileNav());
    expect(html).toContain('aria-label="Accès rapides parent"');
    expect(html).toContain('href="/parent"');
    expect(html).toContain('href="/parent/children"');
    expect(html).toContain(
      'href="/parent/children/example-child/appointments"',
    );
    expect(html).toContain(
      'href="/parent/children/example-child/vaccinations"',
    );
    expect(html).not.toContain("view=");
    expect(html).not.toContain("Documents");
    const current = html.match(/<a[^>]*aria-current="page"[^>]*>/g) ?? [];
    expect(current).toHaveLength(1);
    expect(current[0]).toContain('href="/parent/children"');
  });
  it("selects vaccinations and appointments on their canonical tabs", () => {
    route.path = "/parent/children/example-child/vaccinations";
    let html = renderToStaticMarkup(ParentMobileNav());
    let current = html.match(/<a[^>]*aria-current="page"[^>]*>/g) ?? [];
    expect(current).toHaveLength(1);
    expect(current[0]).toContain("/vaccinations");
    route.path = "/parent/children/example-child/appointments";
    html = renderToStaticMarkup(ParentMobileNav());
    current = html.match(/<a[^>]*aria-current="page"[^>]*>/g) ?? [];
    expect(current).toHaveLength(1);
    expect(current[0]).toContain("/appointments");
  });
  it("falls back to the children list without a child context", () => {
    route.path = "/parent";
    const html = renderToStaticMarkup(ParentMobileNav());
    expect(html).not.toContain("/parent/children//");
    const current = html.match(/<a[^>]*aria-current="page"[^>]*>/g) ?? [];
    expect(current).toHaveLength(1);
    expect(current[0]).toContain('href="/parent"');
  });
});
