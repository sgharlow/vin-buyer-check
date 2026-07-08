import { noPricingProvider } from "@/lib/pricing/noPricingProvider";
import type { PricingProvider } from "@/lib/pricing/pricingTypes";
import { compareSellerClaims } from "@/lib/seller/compareSellerClaims";
import type { SellerClaims } from "@/lib/seller/sellerTypes";
import type { DecodedVehicle } from "@/lib/vin/nhtsaTypes";
import type { BuyerReport } from "./reportTypes";

export async function buildBuyerReport(
  decoded: DecodedVehicle,
  sellerClaims: SellerClaims = {},
  pricingProvider: PricingProvider = noPricingProvider,
): Promise<BuyerReport> {
  const sellerComparison = compareSellerClaims(decoded, sellerClaims);
  const pricing = await pricingProvider.getPricingSignal({ decoded, claims: sellerClaims });
  const warnings: string[] = [];

  if (decoded.errorCode && decoded.errorCode !== "0") {
    warnings.push(decoded.errorText ?? "NHTSA returned a decode warning for this VIN.");
  }

  if (sellerComparison.hasMismatch) {
    warnings.push("Ask the seller why their description does not match the VIN decode.");
  }

  if (pricing.status !== "range_available") {
    warnings.push("Price guidance is directional only until a verified market valuation source is connected.");
  }

  const identity = [decoded.year, decoded.make, decoded.model].filter(Boolean).join(" ");
  const verdict = sellerComparison.hasMismatch
    ? "Potential seller-description mismatch"
    : identity
      ? `VIN decodes as ${identity}`
      : "VIN decoded with limited vehicle identity";

  return {
    vin: decoded.vin,
    verdict,
    decoded,
    sellerClaims,
    sellerComparison,
    pricing,
    warnings,
    nextSteps: [
      "Compare the VIN plate, title, and seller listing before purchase.",
      "Check recalls and vehicle history with a dedicated provider.",
      "Get a professional inspection before exchanging money.",
      "Use market listing tools for a true valuation check.",
    ],
  };
}
