import type { PumpReading } from "@/types/pump";

export default function UptimeChart({ pumps }: { pumps: PumpReading[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slateInk">Uptime by pump</h2>
          <p className="mt-1 text-sm text-slate-500">Last 24 hour simulated telemetry</p>
        </div>
        <span className="text-sm font-bold text-field">
          {Math.round(pumps.reduce((sum, pump) => sum + pump.uptimePercentage, 0) / pumps.length)}%
          avg
        </span>
      </div>
      <div className="mt-5 flex h-48 items-end gap-2">
        {pumps.map((pump) => (
          <div key={pump.pumpId} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-40 w-full items-end rounded bg-slate-100">
              <div
                className={`w-full rounded ${
                  pump.status === "healthy" ? "bg-leaf" : "bg-amber-500"
                }`}
                style={{ height: `${pump.uptimePercentage}%` }}
                title={`${pump.pumpId}: ${pump.uptimePercentage}%`}
              />
            </div>
            <span className="hidden text-[10px] font-bold text-slate-400 sm:block">
              {pump.pumpId.slice(-2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
