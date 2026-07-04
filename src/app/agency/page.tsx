import FaultPriorityTable from "@/components/FaultPriorityTable";
import { assignTechnician, localTechnicians } from "@/lib/localWorkforce";
import { agencySummary, pumpReadings, pumpsNeedingService } from "@/lib/mockData";

const routedServiceCases = pumpsNeedingService.map((pump, index) => ({
  pump,
  technician: assignTechnician(pump, index)
}));

export default function AgencyPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-black tracking-tight text-slateInk">Agency command view</h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Built for a State Nodal Agency, DISCOM, O&M contractor, or FPO cluster that needs
          vendor-neutral uptime proof across mixed public solar-pump fleets.
        </p>
        <p className="mt-4 rounded-lg border-l-4 border-field bg-emerald-50 px-4 py-3 text-base font-black leading-7 text-field">
          SustaiNet is not a solar pump controller. It is the service-intelligence layer above
          controllers, vendors, and subsidy batches.
        </p>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        <AgencyMetric label="Total pumps" value={agencySummary.totalPumps} />
        <AgencyMetric label="Dispatchable service cases" value={agencySummary.pumpsNeedingService} />
        <AgencyMetric
          label="Estimated lost irrigation hours"
          value={agencySummary.estimatedLostIrrigationHours}
        />
        <AgencyMetric label="No-action assets" value={pumpReadings.length - pumpsNeedingService.length} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
          <h2 className="text-lg font-black text-slateInk">Dispatch logic</h2>
          <div className="mt-5 space-y-4">
            <DispatchStep
              title="1. Prevent damage"
              body="Dry-run and motor-fault signals protect pumps and water sources before damage compounds."
            />
            <DispatchStep
              title="2. Restore water"
              body="Offline pumps during solar hours are routed to technicians because farmers are losing irrigation windows now."
            />
            <DispatchStep
              title="3. Improve yield"
              body="Underperforming pumps are batched for panel cleaning, wiring checks, leak inspection, and contractor accountability."
            />
          </div>
        </div>
        <div className="space-y-6">
          <LocalWorkforceSummary />
          <ServiceRoutingTable />
        </div>
      </section>

      <section className="mt-8">
        <FaultPriorityTable pumps={pumpsNeedingService} />
      </section>
    </main>
  );
}

function AgencyMetric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
      <p className="text-3xl font-black text-slateInk">{value}</p>
      <p className="mt-2 text-sm font-bold text-slate-500">{label}</p>
    </div>
  );
}

function DispatchStep({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l-4 border-field pl-4">
      <h3 className="font-black text-slateInk">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}

function LocalWorkforceSummary() {
  const certifiedCount = localTechnicians.filter((technician) => technician.certified).length;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
      <h2 className="text-lg font-black text-slateInk">Local workforce routing</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">
        Flagged faults are routed to named local technicians across Vidarbha talukas for retrofit
        installation and field service.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4">
        <WorkforceMetric label="Technicians" value={localTechnicians.length} />
        <WorkforceMetric label="Certified" value={certifiedCount} />
        <WorkforceMetric
          label="Pumps assigned"
          value={localTechnicians.reduce((total, technician) => total + technician.pumpsAssigned, 0)}
        />
      </div>
    </div>
  );
}

function WorkforceMetric({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-2xl font-black text-slateInk">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}

function ServiceRoutingTable() {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel">
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-lg font-black text-slateInk">Assigned service cases</h2>
        <p className="mt-1 text-sm text-slate-500">
          Each flagged pump is assigned to a local technician for the demo queue.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-black">Pump</th>
              <th className="px-4 py-3 font-black">Fault</th>
              <th className="px-4 py-3 font-black">Technician</th>
              <th className="px-4 py-3 font-black">Taluka</th>
              <th className="px-4 py-3 font-black">Certification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {routedServiceCases.map(({ pump, technician }) => (
              <tr key={pump.pumpId}>
                <td className="whitespace-nowrap px-4 py-3 font-black text-slateInk">
                  {pump.pumpId}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-semibold capitalize text-slate-600">
                  {pump.status}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600">
                  {technician.name}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600">
                  {technician.taluka}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-black ${
                      technician.certified
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {technician.certified ? "Certified" : "In training"}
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
