import { describe, expect, it } from "vitest";
import { noPricingProvider } from "@/lib/pricing/noPricingProvider";
import { demoVin, nhtsaDemoResponse } from "@/lib/demo/fixtures";
import { normalizeDecode } from "@/lib/vin/normalizeDecode";

describe("noPricingProvider", () => {
  it("does not fabricate market pricing", async () => {
    const signal = await noPricingProvider.getPricingSignal({
      decoded: normalizeDecode(demoVin, nhtsaDemoResponse),
      claims: { askingPrice: "$6,500" },
    });

    expect(signal.status).toBe("insufficient_data");
    expect(signal.explanation).toContain("NHTSA decodes vehicle specifications");
  });
});
