import {
  Bot, Code2, Smartphone, PenTool, Workflow, Layers3, Plug, Sparkles,
  Brain, Gauge, ShieldCheck, Cpu, Rocket, Search, Database, Boxes,
  LineChart, Camera, MessageSquare, Zap, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Bot, Code2, Smartphone, PenTool, Workflow, Layers3, Plug, Sparkles,
  Brain, Gauge, ShieldCheck, Cpu, Rocket, Search, Database, Boxes,
  LineChart, Camera, MessageSquare, Zap,
};

export default function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp size={size} aria-hidden="true" />;
}
