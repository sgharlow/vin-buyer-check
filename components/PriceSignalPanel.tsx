import type { PricingSignal } from "@/lib/pricing/pricingTypes";

export function PriceSignalPanel({ pricing }: { pricing: PricingSignal }) {
  return (
    <section className="report-card">
      <p className="kicker">Price signal</p>
      {pricing.status === "range_available" ? (
        <h3>
          ${pricing.low.toLocaleString()} - ${pricing.high.toLocaleString()}
        </h3>
      ) : (
        <h3>Insufficient market data</h3>
      )}
      <p>{pricing.explanation}</p>
      <span className="source-pill">{pricing.source}</span>
    </section>
  );
}
