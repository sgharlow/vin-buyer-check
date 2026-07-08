import { describe, expect, it } from "vitest";
import { buildBuyerReport } from "@/lib/report/buildBuyerReport";
import { demoVin, nhtsaDemoResponse } from "@/lib/demo/fixtures";
import { normalizeDecode } from "@/lib/vin/normalizeDecode";

describe("buildBuyerReport", () => {
  it("composes a buyer report with mismatch warnings", async () => {
    const report = await buildBuyerReport(normalizeDecode(demoVin, nhtsaDemoResponse), {
      year: "2004",
      make: "Honda",
      model: "Civic",
      askingPrice: "$6,500",
    });

    expect(report.verdict).toBe("Potential seller-description mismatch");
    expect(report.sellerComparison.hasMismatch).toBe(true);
    expect(report.pricing.status).toBe("insufficient_data");
    expect(report.nextSteps.length).toBeGreaterThan(0);
  });
});
