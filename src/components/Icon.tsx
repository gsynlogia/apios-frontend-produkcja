import {
  Activity,
  Award,
  BadgeCheck,
  BookMarked,
  BookOpen,
  Bot,
  Brain,
  BrainCircuit,
  Bug,
  Building2,
  CalendarClock,
  Circle,
  Code2,
  DatabaseBackup,
  Eye,
  FileBarChart,
  FileSearch,
  FileStack,
  Gauge,
  Globe,
  Handshake,
  KeyRound,
  LayoutDashboard,
  LayoutGrid,
  LifeBuoy,
  LineChart,
  Link2,
  ListChecks,
  Lock,
  Mail,
  MapPin,
  MonitorSmartphone,
  Network,
  PenTool,
  Plug,
  ScrollText,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Target,
  Workflow,
  Wrench,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

/**
 * Ikony dostępne w treści serwisu — jawny spis, nie cała biblioteka.
 *
 * Powód obecności: wcześniej komponent robił `import * as Lucide`, przez co do
 * budowania wchodził komplet ponad tysiąca ikon. Do przeglądarki nie trafiały
 * (to komponent serwerowy), ale budowanie było o to cięższe, a nazwa ikony
 * z pliku treści nie była w żaden sposób sprawdzana — literówkę widać było
 * dopiero na ekranie, jako kółko zastępcze.
 *
 * Dodanie ikony do treści wymaga dopisania jej tutaj. To celowe: spis jest
 * jednocześnie listą tego, co wolno wpisać w polu `icon`.
 */
const IKONY = {
  Activity,
  Award,
  BadgeCheck,
  BookMarked,
  BookOpen,
  Bot,
  Brain,
  BrainCircuit,
  Bug,
  Building2,
  CalendarClock,
  Code2,
  DatabaseBackup,
  Eye,
  FileBarChart,
  FileSearch,
  FileStack,
  Gauge,
  Globe,
  Handshake,
  KeyRound,
  LayoutDashboard,
  LayoutGrid,
  LifeBuoy,
  LineChart,
  Link2,
  ListChecks,
  Lock,
  Mail,
  MapPin,
  MonitorSmartphone,
  Network,
  PenTool,
  Plug,
  ScrollText,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Target,
  Workflow,
  Wrench,
} satisfies Record<string, React.ComponentType<LucideProps>>;

/** Nazwa ikony dopuszczalna w plikach treści. */
export type IconName = keyof typeof IKONY;

export type IconProps = { name: string } & LucideProps;

/**
 * Ikona wskazana nazwą z pliku treści.
 *
 * Nazwa spoza spisu daje kółko zastępcze zamiast błędu — brakująca ikona nie
 * jest powodem, żeby cała strona przestała się wyświetlać.
 */
export function Icon({ name, ...props }: IconProps) {
  const Wybrana = (IKONY as Record<string, React.ComponentType<LucideProps>>)[name] ?? Circle;
  return <Wybrana {...props} />;
}
