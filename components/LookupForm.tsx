"use client";

import { useState } from "react";
import type { LookupResponse } from "@/lib/report/reportTypes";
import type { SellerClaims } from "@/lib/seller/sellerTypes";
import { normalizeVin, validateVin } from "@/lib/vin/validateVin";
import { ReportSummary } from "./ReportSummary";

const initialClaims: SellerClaims = {
  year: "",
  make: "",
  model: "",
  trim: "",
  mileage: "",
  condition: "unknown",
  askingPrice: "",
  location: "",
};

export function LookupForm() {
  const [vin, setVin] = useState("");
  const [sellerClaims, setSellerClaims] = useState<SellerClaims>(initialClaims);
  const [response, setResponse] = useState<LookupResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submitLookup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateVin(vin);
    setResponse(null);

    if (!validation.ok) {
      setMessage(validation.message);
      return;
    }

    setIsLoading(true);
    setMessage(null);
    setVin(validation.vin);

    try {
      const apiResponse = await fetch("/api/lookup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ vin: validation.vin, sellerClaims }),
      });

      const data = (await apiResponse.json()) as LookupResponse;
      setResponse(data);
      setMessage(data.ok ? null : data.message);
    } catch {
      setMessage("Lookup failed before the VIN service responded. Check the connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function updateClaim(field: keyof SellerClaims, value: string) {
    setSellerClaims((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="tool-grid">
      <form className="lookup-card" onSubmit={submitLookup}>
        <div>
          <p className="kicker">Private buyer VIN check</p>
          <h1>Confirm the car before the conversation gets expensive.</h1>
          <p className="lede">
            Decode the VIN, compare it with the seller's description, and keep price claims honest about their limits.
          </p>
        </div>

        <label className="field-label" htmlFor="vin">
          VIN
          <input
            id="vin"
            value={vin}
            onChange={(event) => setVin(normalizeVin(event.target.value))}
            placeholder="1HGCM82633A004352"
            maxLength={20}
            autoComplete="off"
          />
        </label>

        <div className="claim-grid" aria-label="Seller description">
          <label className="field-label">
            Seller year
            <input value={sellerClaims.year} onChange={(event) => updateClaim("year", event.target.value)} placeholder="2003" />
          </label>
          <label className="field-label">
            Seller make
            <input value={sellerClaims.make} onChange={(event) => updateClaim("make", event.target.value)} placeholder="Honda" />
          </label>
          <label className="field-label">
            Seller model
            <input value={sellerClaims.model} onChange={(event) => updateClaim("model", event.target.value)} placeholder="Accord" />
          </label>
          <label className="field-label">
            Seller trim
            <input value={sellerClaims.trim} onChange={(event) => updateClaim("trim", event.target.value)} placeholder="EX-V6" />
          </label>
          <label className="field-label">
            Mileage
            <input value={sellerClaims.mileage} onChange={(event) => updateClaim("mileage", event.target.value)} placeholder="142000" />
          </label>
          <label className="field-label">
            Asking price
            <input value={sellerClaims.askingPrice} onChange={(event) => updateClaim("askingPrice", event.target.value)} placeholder="$6,500" />
          </label>
          <label className="field-label">
            Condition
            <select
              value={sellerClaims.condition}
              onChange={(event) => updateClaim("condition", event.target.value)}
            >
              <option value="unknown">Unknown</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
            </select>
          </label>
          <label className="field-label">
            Location
            <input value={sellerClaims.location} onChange={(event) => updateClaim("location", event.target.value)} placeholder="Phoenix, AZ" />
          </label>
        </div>

        <button className="primary-button" disabled={isLoading} type="submit">
          {isLoading ? "Checking VIN..." : "Check VIN"}
        </button>

        {message ? <p className="form-message">{message}</p> : null}
      </form>

      <div className="result-rail">
        {response?.ok ? (
          <ReportSummary report={response.report} />
        ) : (
          <div className="empty-report">
            <p className="kicker">Buyer report</p>
            <h2>No lookup yet</h2>
            <p>Enter a VIN and seller claims to see identity matches, mismatch warnings, price caveats, and next steps.</p>
          </div>
        )}
      </div>
    </div>
  );
}
