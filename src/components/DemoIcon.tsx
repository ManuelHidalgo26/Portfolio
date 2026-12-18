import { Activity, KeyRound, PartyPopper, PawPrint, Scissors, Sparkles, Truck, Wrench } from "lucide-react";
import type { DemoIcon as DemoIconName } from "@/lib/negocios";

const icons = {
  scissors: Scissors,
  key: KeyRound,
  paw: PawPrint,
  sparkles: Sparkles,
  party: PartyPopper,
  wrench: Wrench,
  truck: Truck,
  activity: Activity,
} as const;

export default function DemoIcon({ name, size = 24 }: { name: DemoIconName; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} aria-hidden />;
}
