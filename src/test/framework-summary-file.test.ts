import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { FRAMEWORK_SUMMARY_AVAILABLE, FRAMEWORK_SUMMARY_URL } from "@/content/financial-framework";

describe("framework summary PDF", () => {
  it("serves the supplied PDF unchanged at the requested public path", () => {
    expect(FRAMEWORK_SUMMARY_AVAILABLE).toBe(true);
    expect(FRAMEWORK_SUMMARY_URL).toBe("/downloads/alfa-blue-financial-literacy-framework-summary.pdf");
    const pdf = readFileSync(`public${FRAMEWORK_SUMMARY_URL}`);
    expect(pdf.subarray(0, 4).toString()).toBe("%PDF");
    expect(createHash("sha256").update(pdf).digest("hex")).toBe("2e81b5374135cebef66f60657b89b0641e47804b8eec0b77cb2f871f50403efa");
  });
});