import type { PricingProvider } from "./pricingTypes";

export const noPricingProvider: PricingProvider = {
  async getPricingSignal({ claims }) {
    const askingPrice = claims.askingPrice?.trim();

    return {
      status: "insufficient_data",
      source: "No market valuation provider configured",
      confidence: "low",
      explanation: askingPrice
        ? `Asking price captured as ${askingPrice}, but this app needs a real market data source before judging whether it is high or low. NHTSA decodes vehicle specifications; it does not provide market value.`
        : "NHTSA decodes vehicle specifications; it does not provide market value. Add mileage, condition, location, and a verified valuation provider before showing a dollar range.",
    };
  },
};
