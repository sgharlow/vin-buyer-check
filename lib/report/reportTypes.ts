import type { PricingSignal } from "@/lib/pricing/pricingTypes";
import type { SellerClaims, SellerComparison } from "@/lib/seller/sellerTypes";
import type { DecodedVehicle } from "@/lib/vin/nhtsaTypes";

export type BuyerReport = {
  vin: string;
  verdict: string;
  decoded: DecodedVehicle;
  sellerClaims: SellerClaims;
  sellerComparison: SellerComparison;
  pricing: PricingSignal;
  warnings: string[];
  nextSteps: string[];
};

export type LookupRequest = {
  vin: string;
  sellerClaims?: SellerClaims;
};

export type LookupResponse =
  | { ok: true; report: BuyerReport }
  | { ok: false; message: string };
