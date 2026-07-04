import SmsPreview from "@/components/SmsPreview";
import { pumpsNeedingService } from "@/lib/mockData";

export default function FarmerPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-black tracking-tight text-slateInk">Farmer advisory flow</h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          SustaiNet keeps messages simple enough for SMS and local support calls. The prototype
          proves that a dashboard plus farmer advisory is enough to turn telemetry into action
          without replacing the pump controller.
        </p>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {pumpsNeedingService.slice(0, 6).map((pump) => (
          <SmsPreview key={pump.pumpId} pump={pump} />
        ))}
      </div>
    </main>
  );
}
