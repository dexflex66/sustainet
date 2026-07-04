import { describe, expect, it } from "vitest";
import { classifyPumpFault } from "../src/lib/faultRules";

describe("classifyPumpFault", () => {
  it("marks a pump offline when power is near zero during expected solar hours", () => {
    expect(
      classifyPumpFault({
        power: 35,
        expectedPower: 3200,
        irradiance: 720,
        current: 0.2,
        instabilityIndex: 0.1,
        lowLoadIndex: 0.1
      })
    ).toBe("offline");
  });

  it("marks underperformance when power is low for irradiance", () => {
    expect(
      classifyPumpFault({
        power: 1500,
        expectedPower: 3200,
        irradiance: 720,
        current: 6.5,
        instabilityIndex: 0.2,
        lowLoadIndex: 0.2
      })
    ).toBe("underperforming");
  });

  it("marks dry-run risk when current suggests low load", () => {
    expect(
      classifyPumpFault({
        power: 1300,
        expectedPower: 3000,
        irradiance: 600,
        current: 2.8,
        instabilityIndex: 0.2,
        lowLoadIndex: 0.82
      })
    ).toBe("dry-run risk");
  });

  it("marks motor fault when current is high and output is unstable", () => {
    expect(
      classifyPumpFault({
        power: 2600,
        expectedPower: 3300,
        irradiance: 650,
        current: 11.1,
        instabilityIndex: 0.75,
        lowLoadIndex: 0.2
      })
    ).toBe("motor fault");
  });
});
