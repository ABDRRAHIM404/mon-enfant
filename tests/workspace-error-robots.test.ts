import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { WorkspaceError } from "../src/components/workspace-error";
import { BetaGuide } from "../src/components/beta-guide";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";

describe("workspace error boundary content", () => {
  it("offers a retry and a way back to the workspace home", () => {
    const html = renderToStaticMarkup(
      WorkspaceError({
        reset: () => {},
        homeHref: "/parent",
        homeLabel: "Retour à mon espace parent",
      }),
    );
    expect(html).toContain("Service momentanément indisponible");
    expect(html).toContain("Réessayer");
    expect(html).toContain('href="/parent"');
  });
});

describe("robots and sitemap", () => {
  it("keeps app areas out of search engines and lists homepage + legal pages", () => {
    const rules = robots().rules;
    const rule = Array.isArray(rules) ? rules[0] : rules;
    expect(rule.allow).toBe("/");
    expect(rule.disallow).toEqual(
      expect.arrayContaining([
        "/parent",
        "/dashboard",
        "/patients",
        "/admin",
        "/account",
        "/provisional",
        "/share",
        "/verification",
      ]),
    );
    expect(sitemap()).toEqual([
      { url: "https://mon-enfant.vercel.app/" },
      { url: "https://mon-enfant.vercel.app/conditions" },
      { url: "https://mon-enfant.vercel.app/confidentialite" },
      { url: "https://mon-enfant.vercel.app/mentions-legales" },
    ]);
  });
});

describe("beta guide bug reports", () => {
  it("points to the homepage help section, not a personal mailbox", () => {
    const html = renderToStaticMarkup(BetaGuide({ audience: "parent" }));
    expect(html).toContain('href="/#aide"');
    expect(html).not.toContain("gmail");
    expect(html).not.toContain("mailto:");
  });
});
