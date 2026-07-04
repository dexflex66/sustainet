import type { PumpReading, PumpStatus } from "@/types/pump";

export type FaultInputs = Pick<
  PumpReading,
  | "power"
  | "expectedPower"
  | "irradiance"
  | "current"
  | "instabilityIndex"
  | "lowLoadIndex"
>;

export function classifyPumpFault(reading: FaultInputs): PumpStatus {
  const expectedSolarHours = reading.irradiance >= 420;
  const powerRatio = reading.expectedPower > 0 ? reading.power / reading.expectedPower : 0;

  if (expectedSolarHours && reading.power <= 120) {
    return "offline";
  }

  if (reading.current >= 9.5 && reading.instabilityIndex >= 0.62) {
    return "motor fault";
  }

  if (reading.lowLoadIndex >= 0.72 && reading.current <= 3.8 && reading.power >= 150) {
    return "dry-run risk";
  }

  if (reading.irradiance >= 520 && powerRatio < 0.68) {
    return "underperforming";
  }

  return "healthy";
}

export function servicePriorityScore(reading: PumpReading): number {
  const statusWeight: Record<PumpStatus, number> = {
    healthy: 8,
    underperforming: 48,
    "dry-run risk": 68,
    offline: 76,
    "motor fault": 88
  };
  const runtimeLoss = Math.max(0, 7.5 - reading.dailyRuntimeHours) * 4;
  const uptimeLoss = Math.max(0, 100 - reading.uptimePercentage) * 0.35;
  const instability = reading.instabilityIndex * 10;

  return Math.min(
    100,
    Math.round(statusWeight[reading.status] + runtimeLoss + uptimeLoss + instability)
  );
}
