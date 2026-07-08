import type { BuyerReport } from "@/lib/report/reportTypes";

export function TechnicalDetails({ report }: { report: BuyerReport }) {
  return (
    <details className="technical-details">
      <summary>Decoded technical fields</summary>
      <pre>{JSON.stringify(report.decoded.rawFields, null, 2)}</pre>
    </details>
  );
}
