import Link from "next/link";
import FaultPriorityTable from "@/components/FaultPriorityTable";
import ImpactCalculator from "@/components/ImpactCalculator";
import PumpStatusCard from "@/components/PumpStatusCard";
import SmsPreview from "@/components/SmsPreview";
import { agencySummary, pumpReadings, pumpsNeedingService } from "@/lib/mockData";

const heroPumps = pumpReadings.slice(0, 4);

export default function HomePage() {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-16">
          <div className="flex flex-col justify-center">
            <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-tight text-slateInk sm:text-6xl">
              Public solar-pump fleets need uptime intelligence
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              SustaiNet is a low-cost retrofit layer for subsidised solar irrigation pumps. It
              converts current and power signals into downtime alerts, dry-run warnings, service
              priority, and district-level accountability.
            </p>
            <p className="mt-4 max-w-2xl rounded-lg border-l-4 border-field bg-emerald-50 px-4 py-3 text-base font-black leading-7 text-field">
              SustaiNet is not a solar pump controller. It is a vendor-neutral retrofit
              intelligence layer for public solar-pump fleets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-md bg-field px-5 py-3 text-sm font-black text-white transition hover:bg-leaf"
              >
                Open district dashboard
              </Link>
              <Link
                href="/agency"
                className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slateInk transition hover:border-field hover:text-field"
              >
                View agency queue
              </Link>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
              <HeroStat label="Vidarbha smallholder pumps" value={agencySummary.totalPumps} />
              <HeroStat label="Actionable service cases" value={agencySummary.pumpsNeedingService} />
              <HeroStat label="Fleet uptime signal" value={`${agencySummary.averageUptime}%`} />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-panel">
              <div className="grid gap-3 sm:grid-cols-2">
                {heroPumps.map((pump) => (
                  <PumpStatusCard key={pump.pumpId} pump={pump} />
                ))}
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <SmsPreview pump={pumpsNeedingService[0]} />
              <ImpactCalculator />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <StoryBlock
              title="Problem"
              body="Vidarbha smallholders lose irrigation windows when subsidised solar pumps go offline, underperform, run dry, or wait for delayed maintenance."
            />
            <StoryBlock
              title="Solution"
              body="A vendor-neutral retrofit reads current and power, classifies fault patterns, sends farmer SMS advisories, and ranks the agency service queue."
            />
            <StoryBlock
              title="Buyer"
              body="State Nodal Agencies, DISCOMs, pump O&M contractors, and FPO clusters pay for transparent uptime proof and lower avoidable field visits."
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slateInk">
                What judges should understand in 60 seconds
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                This prototype is not trying to control a pump. It proves that public fleet
                telemetry can become farmer action, maintenance priority, and impact evidence.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <ProofPoint
                title="Specific community"
                body="Vidarbha smallholder farmers using subsidised solar pumps for narrow irrigation windows."
              />
              <ProofPoint
                title="Reliability gap"
                body="Downtime, underperformance, delayed maintenance, dry-run risk, and water-use stress."
              />
              <ProofPoint
                title="Institutional buyer"
                body="State Nodal Agency, DISCOM, pump O&M contractor, or FPO cluster accountable for uptime."
              />
              <ProofPoint
                title="Prototype proof"
                body="Dashboard ranks the service queue; SMS turns telemetry into a simple farmer next step."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaultPriorityTable pumps={pumpsNeedingService} limit={6} />
        </div>
      </section>
    </main>
  );
}

function HeroStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-2xl font-black text-slateInk">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}

function StoryBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="text-2xl font-black text-slateInk">{title}</h2>
      <p className="mt-3 text-base leading-7 text-slate-600">{body}</p>
    </div>
  );
}

function ProofPoint({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <h3 className="text-base font-black text-slateInk">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
