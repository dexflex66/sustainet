import FaultPriorityTable from "@/components/FaultPriorityTable";
import PumpStatusCard from "@/components/PumpStatusCard";
import UptimeChart from "@/components/UptimeChart";
import { agencySummary, pumpReadings } from "@/lib/mockData";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slateInk">
            Vidarbha district fleet dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Twenty simulated public solar-pump assets with live-style voltage, current, power,
            runtime, uptime, and maintenance priority signals.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Summary label="Fleet assets" value={agencySummary.totalPumps} />
          <Summary label="Service cases" value={agencySummary.pumpsNeedingService} />
          <Summary label="Lost irrigation h" value={agencySummary.estimatedLostIrrigationHours} />
          <Summary label="Avg uptime" value={`${agencySummary.averageUptime}%`} />
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {pumpReadings.slice(0, 8).map((pump) => (
          <PumpStatusCard key={pump.pumpId} pump={pump} />
        ))}
      </div>

      <div className="mt-8">
        <UptimeChart pumps={pumpReadings} />
      </div>

      <div className="mt-8">
        <FaultPriorityTable pumps={pumpReadings} />
      </div>
    </main>
  );
}

function Summary({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <p className="text-xl font-black text-slateInk">{value}</p>
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}
