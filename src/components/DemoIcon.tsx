import {
  Activity,
  Cake,
  Disc3,
  Droplets,
  Dumbbell,
  Glasses,
  KeyRound,
  PartyPopper,
  PawPrint,
  PenTool,
  Scissors,
  Smile,
  Sparkles,
  Sprout,
  Truck,
  Wrench,
} from "lucide-react";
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
  smile: Smile,
  dumbbell: Dumbbell,
  droplets: Droplets,
  cake: Cake,
  disc: Disc3,
  glasses: Glasses,
  pen: PenTool,
  sprout: Sprout,
} as const;

export default function DemoIcon({ name, size = 24 }: { name: DemoIconName; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} aria-hidden />;
}
