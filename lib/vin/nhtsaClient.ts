import type { NhtsaDecodeResponse } from "./nhtsaTypes";

const endpointBase = "https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended";

export async function decodeVinWithNhtsa(vin: string): Promise<NhtsaDecodeResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(`${endpointBase}/${encodeURIComponent(vin)}?format=json`, {
      signal: controller.signal,
      headers: {
        accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`NHTSA returned ${response.status}`);
    }

    return (await response.json()) as NhtsaDecodeResponse;
  } finally {
    clearTimeout(timeout);
  }
}
