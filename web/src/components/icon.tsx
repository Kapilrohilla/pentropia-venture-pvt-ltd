import {
  Award, BadgeCheck, Banknote, Building2, Clock, Factory, Flag, FlaskConical, Globe, HardHat, Handshake,
  Headset, HeartHandshake, Lock, Package, Pickaxe, Pill, Plane, Scale, ShieldCheck, Ship, Store, Truck, Users,
  Eye, Warehouse, Wheat, Zap, type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/strapi";

/** Maps the CMS icon names to one consistent line-icon set. */
const ICONS: Record<IconName, LucideIcon> = {
  globe: Globe,
  ship: Ship,
  box: Package,
  building: Building2,
  shield: ShieldCheck,
  clock: Clock,
  tag: Banknote,
  users: Users,
  handshake: Handshake,
  target: Flag,
  eye: Eye,
  heart: HeartHandshake,
  leaf: Wheat,
  cube: Pickaxe,
  crane: HardHat,
  factory: Factory,
  cart: Store,
  flask: Pill,
  certificate: BadgeCheck,
  scale: Scale,
  lock: Lock,
  award: Award,
  bolt: Zap,
  headset: Headset,
  truck: Truck,
  plane: Plane,
  warehouse: Warehouse,
};

export function Icon({ name, className, strokeWidth = 1.5 }: { name: IconName | null | undefined; className?: string; strokeWidth?: number }) {
  const Glyph = (name && ICONS[name]) || FlaskConical;
  return <Glyph aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
