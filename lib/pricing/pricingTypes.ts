import type { DecodedVehicle } from "@/lib/vin/nhtsaTypes";
import type { SellerClaims } from "@/lib/seller/sellerTypes";

export type PricingRequest = {
  decoded: DecodedVehicle;
  claims: SellerClaims;
};

export type PricingSignal =
  | {
      status: "range_available";
      low: number;
      high: number;
      source: string;
      confidence: "low" | "medium" | "high";
      explanation: string;
    }
  | {
      status: "insufficient_data";
      source: string;
      confidence: "low";
      explanation: string;
    }
  | {
      status: "provider_unavailable";
      source: string;
      confidence: "low";
      explanation: string;
    };

export type PricingProvider = {
  getPricingSignal(request: PricingRequest): Promise<PricingSignal>;
};
