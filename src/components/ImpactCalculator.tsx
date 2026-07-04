import { demoImpact } from "@/lib/mockData";

const formatter = new Intl.NumberFormat("en-IN");

export default function ImpactCalculator() {
  const metrics = [
    {
      label: "Irrigation hours recovered",
      value: `${formatter.format(demoImpact.irrigationHoursRecovered)} h`
    },
    {
      label: "Farmer income loss avoided",
      value: `Rs ${formatter.format(demoImpact.farmerIncomeLossAvoided)}`
    },
    {
      label: "Diesel equivalent avoided",
      value: `${formatter.format(demoImpact.dieselEquivalentAvoided)} L`
    },
    {
      label: "CO2 emissions avoided",
      value: `${formatter.format(demoImpact.co2EmissionsAvoidedKg)} kg`
    }
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
      <h2 className="text-lg font-black text-slateInk">Prototype impact calculator</h2>
      <p className="mt-1 text-sm text-slate-500">
        Conservative estimate for the current Vidarbha service queue.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-400">
              {metric.label}
            </p>
            <p className="mt-2 text-2xl font-black text-slateInk">{metric.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
