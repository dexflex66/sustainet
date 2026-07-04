export type PumpStatus =
  | "healthy"
  | "offline"
  | "underperforming"
  | "dry-run risk"
  | "motor fault";

export type PumpReading = {
  pumpId: string;
  village: string;
  status: PumpStatus;
  voltage: number;
  current: number;
  power: number;
  expectedPower: number;
  irradiance: number;
  dailyRuntimeHours: number;
  uptimePercentage: number;
  servicePriorityScore: number;
  instabilityIndex: number;
  lowLoadIndex: number;
  lastSeenMinutesAgo: number;
};

export type ImpactInputs = {
  pumpsServiced: number;
  avgHoursRecoveredPerPump: number;
  cropValuePerHour: number;
  dieselLitresPerHour: number;
  kitsRedeployed?: number;
};

export type ImpactResult = {
  irrigationHoursRecovered: number;
  farmerIncomeLossAvoided: number;
  dieselEquivalentAvoided: number;
  co2EmissionsAvoidedKg: number;
  kitsRedeployed: number;
};
