import type { SellerComparison } from "@/lib/seller/sellerTypes";

const labels = {
  match: "Match",
  mismatch: "Mismatch",
  unknown: "Unknown",
  not_provided: "Not provided",
};

export function SellerMatchPanel({ comparison }: { comparison: SellerComparison }) {
  return (
    <section className="report-card">
      <p className="kicker">Seller match</p>
      <div className="match-list">
        {comparison.fields.map((field) => (
          <div className="match-row" data-status={field.status} key={field.field}>
            <span>{field.label}</span>
            <strong>{labels[field.status]}</strong>
            <small>
              Seller: {field.sellerValue ?? "-"} | VIN: {field.decodedValue ?? "-"}
            </small>
          </div>
        ))}
      </div>
    </section>
  );
}
