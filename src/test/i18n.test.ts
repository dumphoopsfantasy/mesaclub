import { describe, expect, it } from "vitest";

import { messages, pickLanguage } from "@/lib/i18n";
import { isJustUpdated } from "@/lib/presence";

/** Calls text functions with sample values so both languages can be compared as plain text. */
function flatten(value: unknown, path = ""): Record<string, string> {
  if (typeof value === "string") return { [path]: value };
  if (typeof value === "function") {
    return { [path]: String((value as (...args: unknown[]) => unknown)("Val Tomessa", 3)) };
  }
  if (Array.isArray(value)) {
    return Object.assign({}, ...value.map((item, i) => flatten(item, `${path}[${i}]`)));
  }
  if (value && typeof value === "object") {
    return Object.assign(
      {},
      ...Object.entries(value).map(([key, item]) => flatten(item, path ? `${path}.${key}` : key)),
    );
  }
  return {};
}

describe("language choice", () => {
  it("defaults to English unless the browser language is Greek", () => {
    expect(pickLanguage(null, "en-US")).toBe("en");
    expect(pickLanguage(null, "fr-FR")).toBe("en");
    expect(pickLanguage(null, null)).toBe("en");
    expect(pickLanguage(null, "el-GR")).toBe("el");
    expect(pickLanguage(null, "el")).toBe("el");
  });

  it("lets the choice saved on the device win over the browser language", () => {
    expect(pickLanguage("en", "el-GR")).toBe("en");
    expect(pickLanguage("el", "en-US")).toBe("el");
    expect(pickLanguage("something-else", "el-GR")).toBe("el");
  });
});

describe("Greek text", () => {
  const en = flatten(messages.en);
  const el = flatten(messages.el);

  it("has a Greek entry for every English entry", () => {
    expect(Object.keys(el).sort()).toEqual(Object.keys(en).sort());
  });

  it("leaves no entry in English", () => {
    const same = Object.keys(en).filter(
      (key) => en[key] === el[key] && !key.endsWith(".id") && key !== "pageTitle" && key !== "admin.actionLabel",
    );
    expect(same).toEqual([]);
  });

  it("uses the wordings the club asked for", () => {
    expect(messages.el.tagline).toBe("Δες ποιος είναι μέσα πριν πας.");
    expect(messages.el.shell.nav.here.label).toBe("Ποιος είναι εδώ");
    expect(messages.el.home.hereNow).toBe("Εδώ τώρα");
    expect(messages.el.home.updatedJustNow).toBe("Μόλις ενημερώθηκε.");
    expect(`${messages.el.demo.strong} ${messages.el.admin.banner}`).toContain(
      "Δοκιμαστικά δεδομένα. Ψεύτικα ονόματα, όχι πραγματικά μέλη.",
    );
  });

  it("keeps the sample names and app name unchanged", () => {
    expect(messages.el.admin.actions.remove.confirm("Val Tomessa")).toContain("Val Tomessa");
    expect(messages.el.pageTitle("Συναίνεση")).toContain("MesaClub");
  });
});

describe("updated just now", () => {
  it("applies only during the first minute after a reading", () => {
    const at = "2026-12-15T21:00:00.000Z";
    const t0 = new Date(at).getTime();
    expect(isJustUpdated(at, t0 + 5_000)).toBe(true);
    expect(isJustUpdated(at, t0 + 60_000)).toBe(false);
    expect(isJustUpdated(null, t0)).toBe(false);
  });
});
