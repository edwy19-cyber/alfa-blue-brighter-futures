import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { FRAMEWORK_SUMMARY_AVAILABLE, FRAMEWORK_SUMMARY_URL } from "@/content/financial-framework";

describe("framework summary PDF", () => {
  it("serves the supplied PDF unchanged at the requested public path", () => {
    expect(FRAMEWORK_SUMMARY_AVAILABLE).toBe(true);
    expect(FRAMEWORK_SUMMARY_URL).toBe(
      "/downloads/alfa-blue-financial-literacy-framework-summary.pdf",
    );
    const pdf = readFileSync(`public${FRAMEWORK_SUMMARY_URL}`);
    expect(pdf.subarray(0, 4).toString()).toBe("%PDF");
    expect(createHash("sha256").update(pdf).digest("hex")).toBe(
      "525c1b8305cb1fc6fddd2724131f2066675efca95fe3645ae2258042c9ca2350",
    );
  });
});
