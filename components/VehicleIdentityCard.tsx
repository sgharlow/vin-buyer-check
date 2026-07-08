import type { BuyerReport } from "@/lib/report/reportTypes";

function Detail({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="detail">
      <span>{label}</span>
      <strong>{value ?? "Unavailable"}</strong>
    </div>
  );
}

export function VehicleIdentityCard({ report }: { report: BuyerReport }) {
  const { decoded } = report;

  return (
    <section className="report-card">
      <p className="kicker">Decoded identity</p>
      <div className="identity-title">
        <h3>{[decoded.year, decoded.make, decoded.model].filter(Boolean).join(" ") || "Vehicle identity unavailable"}</h3>
        <span>{decoded.vin}</span>
      </div>
      <div className="detail-grid">
        <Detail label="Trim" value={decoded.trim} />
        <Detail label="Body" value={decoded.bodyClass} />
        <Detail label="Type" value={decoded.vehicleType} />
        <Detail label="Engine" value={decoded.engineCylinders ? `${decoded.engineCylinders} cyl` : null} />
        <Detail label="Displacement" value={decoded.displacementLiters ? `${decoded.displacementLiters} L` : null} />
        <Detail label="Plant country" value={decoded.plantCountry} />
      </div>
    </section>
  );
}
