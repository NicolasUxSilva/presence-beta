import { Activity, CircleUserRound, MessageCircle, Presentation, Sparkles, Target, type LucideProps } from "lucide-react";

const ICONS = {
  identity: CircleUserRound,
  "body-language": Activity,
  communication: MessageCircle,
  "public-speaking": Presentation,
  "personal-image": Sparkles,
  "professional-presence": Target,
} as const;

export function PillarIcon({ slug, ...props }: { slug: string } & LucideProps) {
  const Icon = ICONS[slug as keyof typeof ICONS] ?? Target;
  return <Icon {...props} />;
}
