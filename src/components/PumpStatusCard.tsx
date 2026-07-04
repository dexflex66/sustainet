import type { PumpReading, PumpStatus } from "@/types/pump";

const statusStyles: Record<PumpStatus, string> = {
  healthy: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  offline: "bg-red-50 text-red-700 ring-red-200",
  underperforming: "bg-amber-50 text-amber-700 ring-amber-200",
  "dry-run risk": "bg-orange-50 text-orange-700 ring-orange-200",
  "motor fault": "bg-rose-50 text-rose-700 ring-rose-200"
};

export function StatusPill({ status }: { status: PumpStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold capitalize ring-1 ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

export default function PumpStatusCard({ pump }: { pump: PumpReading }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-black text-slateInk">{pump.pumpId}</h3>
          <p className="mt-1 text-sm font-medium text-slate-500">{pump.village}</p>
        </div>
        <StatusPill status={pump.status} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <Metric label="Power" value={`${pump.power} W`} />
        <Metric label="Runtime" value={`${pump.dailyRuntimeHours} h`} />
        <Metric label="Uptime" value={`${pump.uptimePercentage}%`} />
        <Metric label="Priority" value={String(pump.servicePriorityScore)} />
      </div>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-slate-50 p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-base font-black text-slateInk">{value}</p>
    </div>
  );
}
