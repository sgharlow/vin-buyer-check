export type NhtsaDecodeResult = Record<string, string | null | undefined>;

export type NhtsaDecodeResponse = {
  Count?: number;
  Message?: string;
  SearchCriteria?: string;
  Results?: NhtsaDecodeResult[];
};

export type DecodedVehicle = {
  vin: string;
  year: string | null;
  make: string | null;
  model: string | null;
  trim: string | null;
  vehicleType: string | null;
  bodyClass: string | null;
  engineCylinders: string | null;
  displacementLiters: string | null;
  fuelType: string | null;
  plantCountry: string | null;
  errorCode: string | null;
  errorText: string | null;
  rawFields: Record<string, string | null>;
};
