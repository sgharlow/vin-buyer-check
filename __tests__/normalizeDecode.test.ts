import { describe, expect, it } from "vitest";
import { demoVin, nhtsaDemoResponse } from "@/lib/demo/fixtures";
import { normalizeDecode } from "@/lib/vin/normalizeDecode";

describe("normalizeDecode", () => {
  it("maps NHTSA fields into buyer vehicle identity", () => {
    const decoded = normalizeDecode(demoVin, nhtsaDemoResponse);

    expect(decoded.year).toBe("2003");
    expect(decoded.make).toBe("HONDA");
    expect(decoded.model).toBe("Accord");
    expect(decoded.trim).toBe("EX-V6");
    expect(decoded.errorCode).toBe("0");
  });

  it("uses null when fields are missing", () => {
    const decoded = normalizeDecode("TESTVIN123456789", { Results: [{}] });
    expect(decoded.make).toBeNull();
  });
});
