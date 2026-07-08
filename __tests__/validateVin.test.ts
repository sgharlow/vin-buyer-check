import { describe, expect, it } from "vitest";
import { normalizeVin, validateVin } from "@/lib/vin/validateVin";

describe("validateVin", () => {
  it("normalizes whitespace and casing", () => {
    expect(normalizeVin(" 1hgcm82633a004352 ")).toBe("1HGCM82633A004352");
  });

  it("accepts valid 17-character VINs", () => {
    expect(validateVin("1HGCM82633A004352")).toEqual({ ok: true, vin: "1HGCM82633A004352" });
  });

  it("rejects empty and wrong-length VINs", () => {
    expect(validateVin("").ok).toBe(false);
    expect(validateVin("123").ok).toBe(false);
  });

  it("rejects I, O, and Q", () => {
    expect(validateVin("1HGCM82633A00435O").ok).toBe(false);
  });
});
