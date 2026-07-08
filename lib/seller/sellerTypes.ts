export type SellerClaims = {
  year?: string;
  make?: string;
  model?: string;
  trim?: string;
  mileage?: string;
  condition?: "excellent" | "good" | "fair" | "unknown" | "";
  askingPrice?: string;
  location?: string;
};

export type MatchStatus = "match" | "mismatch" | "unknown" | "not_provided";

export type SellerFieldComparison = {
  field: "year" | "make" | "model" | "trim";
  label: string;
  sellerValue: string | null;
  decodedValue: string | null;
  status: MatchStatus;
  confidence: "high" | "medium" | "low";
};

export type SellerComparison = {
  fields: SellerFieldComparison[];
  summary: string;
  hasMismatch: boolean;
};
