import type { ImpactInputs, ImpactResult } from "@/types/pump";

const CO2_KG_PER_DIESEL_LITRE = 2.68;

export function estimateImpact(inputs: ImpactInputs): ImpactResult {
  const irrigationHoursRecovered = Math.round(
    inputs.pumpsServiced * inputs.avgHoursRecoveredPerPump
  );
  const farmerIncomeLossAvoided = Math.round(irrigationHoursRecovered * inputs.cropValuePerHour);
  const dieselEquivalentAvoided = Number(
    (irrigationHoursRecovered * inputs.dieselLitresPerHour).toFixed(1)
  );
  const co2EmissionsAvoidedKg = Number(
    (dieselEquivalentAvoided * CO2_KG_PER_DIESEL_LITRE).toFixed(1)
  );

  return {
    irrigationHoursRecovered,
    farmerIncomeLossAvoided,
    dieselEquivalentAvoided,
    co2EmissionsAvoidedKg,
    kitsRedeployed: inputs.kitsRedeployed ?? Math.max(1, Math.round(inputs.pumpsServiced * 0.12))
  };
}
