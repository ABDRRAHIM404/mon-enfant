import { describe, expect, it } from "vitest";
import { SKIP_LINK_SCRIPT } from "@/components/skip-link";

describe("skip link pre-hydration script", () => {
  it("registers a capture click listener and flags readiness", () => {
    expect(SKIP_LINK_SCRIPT).toContain('dataset.skipLinkReady="true"');
    expect(SKIP_LINK_SCRIPT).toContain('addEventListener("click"');
    expect(SKIP_LINK_SCRIPT).toContain('closest(".skip-link")');
    expect(SKIP_LINK_SCRIPT).toContain('getElementById("main-content")');
    expect(SKIP_LINK_SCRIPT).toContain("MutationObserver");
  });

  it("is syntactically valid JavaScript", () => {
    expect(() => new Function(SKIP_LINK_SCRIPT)).not.toThrow();
  });
});
