import { estimateImpact } from "./impactModel";
import { generatePumpReadings } from "./pumpSimulator";

export const pumpReadings = generatePumpReadings(20);

export const pumpsNeedingService = pumpReadings.filter(
  (pump) => pump.status !== "healthy"
);

export const agencySummary = {
  totalPumps: pumpReadings.length,
  pumpsNeedingService: pumpsNeedingService.length,
  estimatedLostIrrigationHours: Math.round(
    pumpsNeedingService.reduce((total, pump) => total + Math.max(0, 7.5 - pump.dailyRuntimeHours), 0)
  ),
  averageUptime: Math.round(
    pumpReadings.reduce((total, pump) => total + pump.uptimePercentage, 0) / pumpReadings.length
  )
};

export const demoImpact = estimateImpact({
  pumpsServiced: pumpsNeedingService.length,
  avgHoursRecoveredPerPump: 2.8,
  cropValuePerHour: 650,
  dieselLitresPerHour: 0.9,
  kitsRedeployed: 2
});
