import type { NhtsaDecodeResponse } from "@/lib/vin/nhtsaTypes";

export const demoVin = "1HGCM82633A004352";

export const nhtsaDemoResponse: NhtsaDecodeResponse = {
  Count: 1,
  Message: "Results returned successfully",
  SearchCriteria: `VIN: ${demoVin}`,
  Results: [
    {
      VIN: demoVin,
      ModelYear: "2003",
      Make: "HONDA",
      Model: "Accord",
      Trim: "EX-V6",
      VehicleType: "PASSENGER CAR",
      BodyClass: "Coupe",
      EngineCylinders: "6",
      DisplacementL: "3.0",
      FuelTypePrimary: "Gasoline",
      PlantCountry: "UNITED STATES (USA)",
      ErrorCode: "0",
      ErrorText: "0 - VIN decoded clean. Check Digit (9th position) is correct",
    },
  ],
};
