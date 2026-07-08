export type VinValidationResult =
  | { ok: true; vin: string }
  | { ok: false; vin: string; message: string };

const vinPattern = /^[A-HJ-NPR-Z0-9]{17}$/;

export function normalizeVin(input: string): string {
  return input.replace(/\s+/g, "").toUpperCase();
}

export function validateVin(input: string): VinValidationResult {
  const vin = normalizeVin(input);

  if (!vin) {
    return { ok: false, vin, message: "Enter a VIN before running the check." };
  }

  if (vin.length !== 17) {
    return { ok: false, vin, message: "A full VIN must be exactly 17 characters." };
  }

  if (!vinPattern.test(vin)) {
    return {
      ok: false,
      vin,
      message: "VINs use letters and numbers, but not I, O, or Q.",
    };
  }

  return { ok: true, vin };
}
