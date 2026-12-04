import { Bird, BrushCleaning, Cctv, ClipboardCheck, Factory, Flame, Wind, Wrench, type LucideIcon } from "lucide-react";

import type { ServiceIcon as IconName } from "@/content/services";

const icons: Record<IconName, LucideIcon> = {
  sweep: BrushCleaning,
  flame: Flame,
  cctv: Cctv,
  cowl: Wind,
  wrench: Wrench,
  bird: Bird,
  factory: Factory,
  clipboard: ClipboardCheck,
};

export function ServiceIcon({ name, className = "size-11" }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={`text-brand-icon ${className}`} strokeWidth={1.5} aria-hidden />;
}
