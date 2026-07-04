import type { PumpReading } from "@/types/pump";

function messageForPump(pump: PumpReading) {
  if (pump.status === "offline") {
    return {
      english: `${pump.pumpId}: Pump appears OFF during sun hours. Please check switch, fuse, and controller light.`,
      hindi: `${pump.pumpId}: Dhoop ke time pump band dikh raha hai. Switch, fuse aur controller light check karein.`
    };
  }

  if (pump.status === "dry-run risk") {
    return {
      english: `${pump.pumpId}: Dry-run risk. Stop pump for now and check water level before restarting.`,
      hindi: `${pump.pumpId}: Paani kam lag raha hai. Pump abhi rok kar water level check karein.`
    };
  }

  if (pump.status === "motor fault") {
    return {
      english: `${pump.pumpId}: Motor fault suspected. Technician visit is recommended today.`,
      hindi: `${pump.pumpId}: Motor fault ka sanket hai. Aaj technician visit karwana behtar rahega.`
    };
  }

  return {
    english: `${pump.pumpId}: Pump output is lower than expected. Clean panels and check pipe leakage.`,
    hindi: `${pump.pumpId}: Pump output kam hai. Panel saaf karein aur pipe leakage check karein.`
  };
}

export default function SmsPreview({ pump }: { pump: PumpReading }) {
  const message = messageForPump(pump);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slateInk">Farmer advisory SMS preview</h2>
          <p className="mt-1 text-sm text-slate-500">{pump.village} advisory message</p>
        </div>
        <span className="rounded-md bg-field px-3 py-1.5 text-xs font-black uppercase tracking-wide text-white">
          160 char ready
        </span>
      </div>
      <div className="mt-5 space-y-3">
        <Message label="English" value={message.english} />
        <Message label="Hindi-style plain language" value={message.hindi} />
      </div>
    </div>
  );
}

function Message({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-black uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slateInk">{value}</p>
    </div>
  );
}
