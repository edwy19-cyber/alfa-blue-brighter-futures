import { describe, expect, it, vi } from "vitest";
import { curriculumStrands, financialStages, gradeBands } from "@/content/financial-framework";
import { frameworkRequestSchema, sendFrameworkRequest } from "@/lib/enquiry";

describe("financial curriculum grade bands", () => {
  it("has exactly four pathway stages", () => expect(financialStages).toHaveLength(4));
  it("uses K–2 for ages 5–8", () => expect(gradeBands[0]).toMatchObject({ minGrade: 0, maxGrade: 2, minAge: 5, maxAge: 8 }));
  it("uses Grades 3–5 for ages 8–11", () => expect(gradeBands[1]).toMatchObject({ minGrade: 3, maxGrade: 5, minAge: 8, maxAge: 11 }));
  it("uses Grades 6–8 for ages 11–14", () => expect(gradeBands[2]).toMatchObject({ minGrade: 6, maxGrade: 8, minAge: 11, maxAge: 14 }));
  it("uses Grades 9–12 for ages 14–18", () => expect(gradeBands[3]).toMatchObject({ minGrade: 9, maxGrade: 12, minAge: 14, maxAge: 18 }));
  it("keeps each pathway stage aligned to its framework band", () => expect(financialStages.map((stage) => stage.band)).toEqual(gradeBands));
  it("has six strands, with A–D as PISA and E–F as EU themes", () => {
    expect(curriculumStrands.map((strand) => [strand.letter, strand.crossCutting])).toEqual([
      ["A", false], ["B", false], ["C", false], ["D", false], ["E", true], ["F", true],
    ]);
  });
});

const request = { name: "Jane Doe", organisation: "Learning Foundation", email: "jane@example.org", privacyConsent: true, website: "", startedAt: 0 };

describe("framework summary requests", () => {
  it("accepts the required name, organisation, email and consent", () => expect(frameworkRequestSchema.safeParse(request).success).toBe(true));
  it("requires privacy consent", () => expect(frameworkRequestSchema.safeParse({ ...request, privacyConsent: false }).success).toBe(false));
  it("rejects invalid email addresses", () => expect(frameworkRequestSchema.safeParse({ ...request, email: "invalid" }).success).toBe(false));
  it("requires a name", () => expect(frameworkRequestSchema.safeParse({ ...request, name: "" }).success).toBe(false));
  it("requires an organisation", () => expect(frameworkRequestSchema.safeParse({ ...request, organisation: "" }).success).toBe(false));
  it("sends framework requests to the configured Formspree form", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 200 }));
    try {
      await sendFrameworkRequest(frameworkRequestSchema.parse(request));
      expect(fetchMock).toHaveBeenCalledWith(
        "https://formspree.io/f/xyejyeqg",
        expect.objectContaining({ method: "POST" }),
      );
    } finally {
      fetchMock.mockRestore();
    }
  });
});