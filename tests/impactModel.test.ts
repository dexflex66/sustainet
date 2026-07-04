import { describe, expect, it } from "vitest";
import { estimateImpact } from "../src/lib/impactModel";

describe("estimateImpact", () => {
  it("calculates recovered hours, avoided income loss, diesel, and emissions", () => {
    expect(
      estimateImpact({
        pumpsServiced: 10,
        avgHoursRecoveredPerPump: 2.5,
        cropValuePerHour: 600,
        dieselLitresPerHour: 0.8,
        kitsRedeployed: 3
      })
    ).toEqual({
      irrigationHoursRecovered: 25,
      farmerIncomeLossAvoided: 15000,
      dieselEquivalentAvoided: 20,
      co2EmissionsAvoidedKg: 53.6,
      kitsRedeployed: 3
    });
  });
});
