import type { BuyerReport } from "@/lib/report/reportTypes";
import { NextStepsPanel } from "./NextStepsPanel";
import { PriceSignalPanel } from "./PriceSignalPanel";
import { SellerMatchPanel } from "./SellerMatchPanel";
import { TechnicalDetails } from "./TechnicalDetails";
import { VehicleIdentityCard } from "./VehicleIdentityCard";

export function ReportSummary({ report }: { report: BuyerReport }) {
  return (
    <section className="report-stack" aria-label="Buyer report">
      <div className={report.sellerComparison.hasMismatch ? "verdict verdict-warning" : "verdict"}>
        <p className="kicker">Verdict</p>
        <h2>{report.verdict}</h2>
        <p>{report.sellerComparison.summary}</p>
      </div>

      <VehicleIdentityCard report={report} />
      <SellerMatchPanel comparison={report.sellerComparison} />
      <PriceSignalPanel pricing={report.pricing} />
      <NextStepsPanel warnings={report.warnings} nextSteps={report.nextSteps} />
      <TechnicalDetails report={report} />
    </section>
  );
}
