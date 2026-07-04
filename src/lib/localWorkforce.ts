import type { PumpReading } from "@/types/pump";

export type LocalTechnician = {
  name: string;
  taluka: string;
  certified: boolean;
  pumpsAssigned: number;
};

export const localTechnicians: LocalTechnician[] = [
  { name: "Sanjay Rathod", taluka: "Yavatmal", certified: true, pumpsAssigned: 18 },
  { name: "Meera Bhoyar", taluka: "Hinganghat", certified: true, pumpsAssigned: 15 },
  { name: "Rahul Gawande", taluka: "Wardha", certified: true, pumpsAssigned: 21 },
  { name: "Kiran Uike", taluka: "Pandharkawda", certified: false, pumpsAssigned: 9 },
  { name: "Asha Kale", taluka: "Arvi", certified: true, pumpsAssigned: 13 },
  { name: "Vilas Meshram", taluka: "Digras", certified: true, pumpsAssigned: 16 },
  { name: "Nikhil Mankar", taluka: "Wani", certified: false, pumpsAssigned: 7 },
  { name: "Prerna Deshmukh", taluka: "Pusad", certified: true, pumpsAssigned: 12 }
];

export function assignTechnician(pump: PumpReading, index = 0): LocalTechnician {
  const villageMatch = localTechnicians.find((technician) => technician.taluka === pump.village);

  if (villageMatch) {
    return villageMatch;
  }

  return localTechnicians[index % localTechnicians.length];
}
