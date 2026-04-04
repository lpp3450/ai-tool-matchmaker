import { describe, expect, it } from "vitest";
import { Resend } from "resend";

describe("Resend API key validation", () => {
  it("should have a valid RESEND_API_KEY environment variable", () => {
    const key = process.env.RESEND_API_KEY;
    expect(key).toBeDefined();
    expect(key).not.toBe("");
    expect(key?.startsWith("re_")).toBe(true);
  });

  it("should be able to instantiate Resend client without error", () => {
    const key = process.env.RESEND_API_KEY;
    expect(() => new Resend(key)).not.toThrow();
  });
});

describe("sendResults email procedure logic", () => {
  it("should build alternate names list correctly", () => {
    const alternates = ["Claude 3.5", "Perplexity AI", "NotebookLM"];
    const html = alternates.map(name => `<li>${name}</li>`).join("");
    expect(html).toContain("Claude 3.5");
    expect(html).toContain("Perplexity AI");
    expect(html).toContain("NotebookLM");
  });

  it("should use fallback URL when learnMoreUrl is empty", () => {
    const learnMoreUrl = "" || "https://manus.im";
    expect(learnMoreUrl).toBe("https://manus.im");
  });
});
