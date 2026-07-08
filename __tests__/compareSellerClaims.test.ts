import { describe, expect, it } from "vitest";
import { compareSellerClaims } from "@/lib/seller/compareSellerClaims";
import { demoVin, nhtsaDemoResponse } from "@/lib/demo/fixtures";
import { normalizeDecode } from "@/lib/vin/normalizeDecode";

const decoded = normalizeDecode(demoVin, nhtsaDemoResponse);

describe("compareSellerClaims", () => {
  it("marks matching seller claims", () => {
    const comparison = compareSellerClaims(decoded, {
      year: "2003",
      make: "Honda",
      model: "Accord",
    });

    expect(comparison.hasMismatch).toBe(false);
    expect(comparison.fields.find((field) => field.field === "make")?.status).toBe("match");
  });

  it("marks mismatching seller claims", () => {
    const comparison = compareSellerClaims(decoded, {
      year: "2004",
      make: "Honda",
      model: "Civic",
    });

    expect(comparison.hasMismatch).toBe(true);
    expect(comparison.summary).toContain("year");
    expect(comparison.summary).toContain("model");
  });
});
