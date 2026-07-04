import type { PumpReading } from "@/types/pump";
import { StatusPill } from "./PumpStatusCard";

export default function FaultPriorityTable({
  pumps,
  limit
}: {
  pumps: PumpReading[];
  limit?: number;
}) {
  const sorted = [...pumps]
    .sort((a, b) => b.servicePriorityScore - a.servicePriorityScore)
    .slice(0, limit ?? pumps.length);

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel">
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-lg font-black text-slateInk">Public fleet maintenance priority</h2>
        <p className="mt-1 text-sm text-slate-500">
          Fault-ranked queue for delayed maintenance, water-use risk, and O&M dispatch
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-black">Pump ID</th>
              <th className="px-4 py-3 font-black">Village</th>
              <th className="px-4 py-3 font-black">Status</th>
              <th className="px-4 py-3 font-black">Voltage</th>
              <th className="px-4 py-3 font-black">Current</th>
              <th className="px-4 py-3 font-black">Power</th>
              <th className="px-4 py-3 font-black">Runtime</th>
              <th className="px-4 py-3 font-black">Uptime</th>
              <th className="px-4 py-3 font-black">Service score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {sorted.map((pump) => (
              <tr key={pump.pumpId} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-3 font-black text-slateInk">
                  {pump.pumpId}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600">
                  {pump.village}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <StatusPill status={pump.status} />
                </td>
                <td className="px-4 py-3 font-semibold text-slate-600">{pump.voltage} V</td>
                <td className="px-4 py-3 font-semibold text-slate-600">{pump.current} A</td>
                <td className="px-4 py-3 font-semibold text-slate-600">{pump.power} W</td>
                <td className="px-4 py-3 font-semibold text-slate-600">
                  {pump.dailyRuntimeHours}h
                </td>
                <td className="px-4 py-3 font-semibold text-slate-600">
                  {pump.uptimePercentage}%
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex h-8 min-w-10 items-center justify-center rounded-md bg-slateInk px-2 text-sm font-black text-white">
                    {pump.servicePriorityScore}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
