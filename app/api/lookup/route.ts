import { NextResponse } from "next/server";
import { buildBuyerReport } from "@/lib/report/buildBuyerReport";
import type { LookupRequest, LookupResponse } from "@/lib/report/reportTypes";
import { decodeVinWithNhtsa } from "@/lib/vin/nhtsaClient";
import { normalizeDecode } from "@/lib/vin/normalizeDecode";
import { validateVin } from "@/lib/vin/validateVin";

export async function POST(request: Request) {
  let payload: LookupRequest;

  try {
    payload = (await request.json()) as LookupRequest;
  } catch {
    return NextResponse.json<LookupResponse>({ ok: false, message: "Request body must be valid JSON." }, { status: 400 });
  }

  const validation = validateVin(payload.vin ?? "");
  if (!validation.ok) {
    return NextResponse.json<LookupResponse>({ ok: false, message: validation.message }, { status: 400 });
  }

  try {
    const nhtsaResponse = await decodeVinWithNhtsa(validation.vin);
    const decoded = normalizeDecode(validation.vin, nhtsaResponse);
    const report = await buildBuyerReport(decoded, payload.sellerClaims ?? {});

    return NextResponse.json<LookupResponse>({ ok: true, report });
  } catch {
    return NextResponse.json<LookupResponse>(
      { ok: false, message: "VIN decode service is unavailable. Try again in a moment." },
      { status: 502 },
    );
  }
}
