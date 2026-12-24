import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isKnownPath, knownPaths } from "./known-paths";

describe("known paths", () => {
  it("lists every page in the app folder, so none is answered with a 404", () => {
    const root = path.join(process.cwd(), "src/app/[locale]");
    const pages = readdirSync(root, { recursive: true, encoding: "utf8" })
      .map((file) => file.replaceAll("\\", "/"))
      .filter((file) => /(^|\/)page\.tsx$/.test(file))
      .map((file) => `/${file.replace(/\/?page\.tsx$/, "")}`)
      .filter((page) => !page.includes("[...rest]"));
    expect([...knownPaths].sort()).toEqual(pages.sort());
  });

  it("knows a page in either language, and nothing else", () => {
    for (const page of ["/en", "/ar/", "/ar/about", "/en/services/marketing-brand"]) expect(isKnownPath(page), page).toBe(true);
    for (const page of ["/ar/x", "/en/services", "/en/services/foo", "/ar/about/team", "/ar/404"]) expect(isKnownPath(page), page).toBe(false);
  });
});
