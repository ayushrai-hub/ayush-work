/**
 * Maps a `UniverseIconKey` from `knowledgeUniverses.ts` to a Lucide icon.
 *
 * Keeps icon rendering consistent across the POW "Other Universes" dropdown,
 * `/pow` index cards, and `KnowledgeUniversePage` headers.
 *
 * Connects to:
 * - `src/content/knowledgeUniverses.ts` (`UniverseIconKey`)
 * - `src/components/site/SiteHeader.tsx`, `src/pages/PowIndexPage.tsx`, `src/pages/KnowledgeUniversePage.tsx`
 */
import {
  Boxes,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Landmark,
  Layers,
  Network,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
} from "lucide-react";
import type { UniverseIconKey } from "../../content/universes/knowledgeUniverses";

/** Props for UniverseIcon. */
export interface UniverseIconProps {
  icon: UniverseIconKey;
  className?: string;
}

/** Renders the subtle Lucide icon assigned to a knowledge universe. */
export default function UniverseIcon({
  icon,
  className = "h-4 w-4 shrink-0",
}: UniverseIconProps) {
  switch (icon) {
    case "check-circle":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "landmark":
      return <Landmark className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "rocket":
      return <Rocket className={className} aria-hidden="true" />;
    case "blocks":
      return <Boxes className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
  }
}
