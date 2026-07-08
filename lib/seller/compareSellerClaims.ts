import type { DecodedVehicle } from "@/lib/vin/nhtsaTypes";
import type { SellerClaims, SellerComparison, SellerFieldComparison } from "./sellerTypes";

function clean(value: string | undefined | null): string | null {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

function sameValue(left: string, right: string): boolean {
  return left.localeCompare(right, undefined, { sensitivity: "accent" }) === 0;
}

function compareField(
  field: SellerFieldComparison["field"],
  label: string,
  sellerValue: string | undefined,
  decodedValue: string | null,
): SellerFieldComparison {
  const seller = clean(sellerValue);
  const decoded = clean(decodedValue);

  if (!seller) {
    return { field, label, sellerValue: null, decodedValue: decoded, status: "not_provided", confidence: "medium" };
  }

  if (!decoded) {
    return { field, label, sellerValue: seller, decodedValue: null, status: "unknown", confidence: "low" };
  }

  return {
    field,
    label,
    sellerValue: seller,
    decodedValue: decoded,
    status: sameValue(seller, decoded) ? "match" : "mismatch",
    confidence: field === "trim" ? "low" : "high",
  };
}

export function compareSellerClaims(decoded: DecodedVehicle, claims: SellerClaims): SellerComparison {
  const fields = [
    compareField("year", "Year", claims.year, decoded.year),
    compareField("make", "Make", claims.make, decoded.make),
    compareField("model", "Model", claims.model, decoded.model),
    compareField("trim", "Trim", claims.trim, decoded.trim),
  ];

  const mismatches = fields.filter((field) => field.status === "mismatch");
  const matches = fields.filter((field) => field.status === "match");

  let summary = "Enter seller claims to compare them with the VIN decode.";
  if (mismatches.length > 0) {
    summary = `Potential mismatch: ${mismatches.map((field) => field.label.toLowerCase()).join(", ")} differs from the VIN decode.`;
  } else if (matches.length > 0) {
    summary = `VIN matches the seller claim for ${matches.map((field) => field.label.toLowerCase()).join(", ")}.`;
  }

  return {
    fields,
    summary,
    hasMismatch: mismatches.length > 0,
  };
}
