import type { DecodedVehicle, NhtsaDecodeResponse, NhtsaDecodeResult } from "./nhtsaTypes";

function clean(value: string | null | undefined): string | null {
  const normalized = typeof value === "string" ? value.trim() : "";
  return normalized.length > 0 ? normalized : null;
}

export function normalizeDecode(vin: string, response: NhtsaDecodeResponse): DecodedVehicle {
  const result: NhtsaDecodeResult = response.Results?.[0] ?? {};
  const rawFields = {
    ModelYear: clean(result.ModelYear),
    Make: clean(result.Make),
    Model: clean(result.Model),
    Trim: clean(result.Trim),
    VehicleType: clean(result.VehicleType),
    BodyClass: clean(result.BodyClass),
    EngineCylinders: clean(result.EngineCylinders),
    DisplacementL: clean(result.DisplacementL),
    FuelTypePrimary: clean(result.FuelTypePrimary),
    PlantCountry: clean(result.PlantCountry),
    ErrorCode: clean(result.ErrorCode),
    ErrorText: clean(result.ErrorText),
  };

  return {
    vin,
    year: rawFields.ModelYear,
    make: rawFields.Make,
    model: rawFields.Model,
    trim: rawFields.Trim,
    vehicleType: rawFields.VehicleType,
    bodyClass: rawFields.BodyClass,
    engineCylinders: rawFields.EngineCylinders,
    displacementLiters: rawFields.DisplacementL,
    fuelType: rawFields.FuelTypePrimary,
    plantCountry: rawFields.PlantCountry,
    errorCode: rawFields.ErrorCode,
    errorText: rawFields.ErrorText,
    rawFields,
  };
}
