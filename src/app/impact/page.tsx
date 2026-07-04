import ImpactCalculator from "@/components/ImpactCalculator";
import { agencySummary, demoImpact } from "@/lib/mockData";

const assumptions = [
  "Average recovered runtime per repaired pump: 2.8 hours per day",
  "Crop value protected per irrigation hour: Rs 650",
  "Diesel fallback avoided: 0.9 litres per irrigation hour",
  "CO2 factor: 2.68 kg per litre of diesel",
  "Kits redeployed is a demo circularity assumption, not an audited field figure"
];

export default function ImpactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slateInk">
            District impact calculator
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600">
            A simple competition-demo model that translates a service queue into irrigation hours,
            avoided farmer income loss, diesel displacement, and CO2 reduction for Vidarbha
            smallholder solar-pump farmers.
          </p>
          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
            <h2 className="text-lg font-black text-slateInk">Model assumptions</h2>
            <ul className="mt-4 space-y-3">
              {assumptions.map((assumption) => (
                <li key={assumption} className="flex gap-3 text-sm font-semibold text-slate-600">
                  <span className="mt-1 h-2 w-2 rounded-full bg-field" />
                  <span>{assumption}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ImpactCalculator />
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        <ImpactMetric label="Service queue" value={agencySummary.pumpsNeedingService} />
        <ImpactMetric label="Hours recovered" value={demoImpact.irrigationHoursRecovered} />
        <ImpactMetric label="Diesel litres avoided" value={demoImpact.dieselEquivalentAvoided} />
        <ImpactMetric label="CO2 kg avoided" value={demoImpact.co2EmissionsAvoidedKg} />
      </section>
      <p className="mt-4 rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold leading-6 text-slate-600 shadow-panel">
        Demo circularity assumption: {demoImpact.kitsRedeployed} retrofit kits redeployed from
        decommissioned pumps to active pumps.
      </p>
    </main>
  );
}

function ImpactMetric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
      <p className="text-3xl font-black text-slateInk">{value}</p>
      <p className="mt-2 text-sm font-bold text-slate-500">{label}</p>
    </div>
  );
}
