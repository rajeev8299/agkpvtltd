import { describe, expect, it } from "vitest";
import {
  buildWhatsAppUrl,
  formatCurrency,
  sanitizePlainText,
  slugify,
} from "@/lib/utils";
import { enquirySchema, projectSchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";

describe("Utility functions", () => {
  it("slugifies titles cleanly", () => {
    expect(slugify("The Skyline Residences!")).toBe("the-skyline-residences");
    expect(slugify("  Arco   Financial Tower ")).toBe("arco-financial-tower");
  });

  it("formats currency and preserves undisclosed fallback", () => {
    expect(formatCurrency(null)).toBe("Available Upon Request");
    expect(formatCurrency(0)).toBe("Available Upon Request");
    expect(formatCurrency(2500000, "USD")).toBe("$2,500,000");
  });

  it("strips HTML tags and control chars in sanitizePlainText", () => {
    expect(sanitizePlainText("<script>alert(1)</script>Hello\u0000 World")).toBe(
      "alert(1)Hello World"
    );
  });

  it("builds WhatsApp links only when a valid phone number is provided", () => {
    expect(buildWhatsAppUrl("", "Hi")).toBeNull();
    expect(buildWhatsAppUrl("+44 20 7946 0958", "Hello AGK")).toBe(
      "https://wa.me/442079460958?text=Hello%20AGK"
    );
  });
});

describe("Zod validation schemas", () => {
  it("accepts valid enquiry payload and rejects honeypot spam", () => {
    const ok = enquirySchema.safeParse({
      fullName: "Jane Investor",
      email: "jane@example.com",
      message: "Interested in The Skyline Residences penthouse availability.",
      website: "",
    });
    expect(ok.success).toBe(true);

    const spam = enquirySchema.safeParse({
      fullName: "Bot User",
      email: "bot@example.com",
      message: "Buy cheap links",
      website: "https://spam.example",
    });
    expect(spam.success).toBe(false);
  });

  it("validates project payloads cleanly", () => {
    const valid = projectSchema.safeParse({
      title: "Harborview Exchange",
      slug: "harborview-exchange",
      status: "UPCOMING",
      shortDescription: "Waterfront regeneration combining cultural and residential spaces.",
      heroImageUrl: "https://images.unsplash.com/photo-1493397212122-2b85dda8106b",
      categoryId: "cat-mix",
      locationId: "loc-pending",
    });
    expect(valid.success).toBe(true);
  });
});

describe("Rate limiter", () => {
  it("blocks requests exceeding the configured window limit", () => {
    const key = `test-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(false);
  });
});
