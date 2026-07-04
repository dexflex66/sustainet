import type { PumpReading, PumpStatus } from "@/types/pump";
import { classifyPumpFault, servicePriorityScore } from "./faultRules";

const villages = [
  "Borgaon",
  "Sawangi",
  "Karanja",
  "Ashti",
  "Ner",
  "Digras",
  "Arvi",
  "Maregaon",
  "Hinganghat",
  "Seloo",
  "Kalamb",
  "Ralegaon",
  "Ghatanji",
  "Pandharkawda",
  "Darwha",
  "Wani",
  "Deoli",
  "Wardha",
  "Yavatmal",
  "Pusad"
];

const plannedStatuses: PumpStatus[] = [
  "healthy",
  "underperforming",
  "healthy",
  "dry-run risk",
  "offline",
  "healthy",
  "motor fault",
  "healthy",
  "underperforming",
  "healthy",
  "dry-run risk",
  "healthy",
  "offline",
  "healthy",
  "motor fault",
  "healthy",
  "underperforming",
  "healthy",
  "healthy",
  "dry-run risk"
];

function round(value: number, decimals = 1): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function buildReading(index: number, plannedStatus: PumpStatus): PumpReading {
  const irradiance = 610 + ((index * 37) % 230);
  const expectedPower = round(4200 * (irradiance / 850), 0);
  let voltage = 225 + ((index * 7) % 18) - 8;
  let current = round(expectedPower / voltage, 1);
  let power = round(expectedPower * (0.88 + ((index % 5) * 0.025)), 0);
  let dailyRuntimeHours = round(6.1 + (index % 6) * 0.35, 1);
  let uptimePercentage = round(91 + (index % 8), 1);
  let instabilityIndex = round(0.12 + (index % 4) * 0.06, 2);
  let lowLoadIndex = round(0.18 + (index % 3) * 0.08, 2);
  let lastSeenMinutesAgo = 4 + index * 2;

  if (plannedStatus === "offline") {
    power = 32 + index;
    current = 0.2;
    dailyRuntimeHours = round(1.4 + (index % 2) * 0.4, 1);
    uptimePercentage = round(54 + (index % 3) * 4, 1);
    lastSeenMinutesAgo = 125 + index * 5;
  }

  if (plannedStatus === "underperforming") {
    power = round(expectedPower * 0.52, 0);
    current = round(power / voltage, 1);
    dailyRuntimeHours = round(4.4 + (index % 3) * 0.3, 1);
    uptimePercentage = round(76 + (index % 5), 1);
    instabilityIndex = 0.28;
  }

  if (plannedStatus === "dry-run risk") {
    power = round(expectedPower * 0.44, 0);
    current = round(2.4 + (index % 3) * 0.35, 1);
    lowLoadIndex = 0.82;
    dailyRuntimeHours = round(4.9 + (index % 3) * 0.25, 1);
    uptimePercentage = round(82 + (index % 4), 1);
  }

  if (plannedStatus === "motor fault") {
    voltage -= 10;
    current = round(10.4 + (index % 3) * 0.7, 1);
    power = round(expectedPower * 0.72, 0);
    instabilityIndex = 0.74;
    dailyRuntimeHours = round(3.7 + (index % 3) * 0.4, 1);
    uptimePercentage = round(69 + (index % 4), 1);
  }

  const baseReading = {
    pumpId: `VDR-${String(index + 1).padStart(3, "0")}`,
    village: villages[index],
    status: "healthy" as PumpStatus,
    voltage,
    current,
    power,
    expectedPower,
    irradiance,
    dailyRuntimeHours,
    uptimePercentage,
    servicePriorityScore: 0,
    instabilityIndex,
    lowLoadIndex,
    lastSeenMinutesAgo
  };

  const status = classifyPumpFault(baseReading);
  const reading = { ...baseReading, status };

  return {
    ...reading,
    servicePriorityScore: servicePriorityScore(reading)
  };
}

export function generatePumpReadings(count = 20): PumpReading[] {
  return Array.from({ length: count }, (_, index) =>
    buildReading(index, plannedStatuses[index % plannedStatuses.length])
  );
}
