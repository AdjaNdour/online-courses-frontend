import type { AppIconName } from "../../components/appIcon";

export const liveReactions = [
  { value: "\u{1F44F}", label: "Applaudir", icon: "applause" },
  { value: "\u{2764}\u{FE0F}", label: "J’aime", icon: "heart" },
  { value: "\u{1F44D}", label: "Approuver", icon: "thumbs-up" },
  { value: "\u{1F389}", label: "Célébrer", icon: "sparkles" },
  { value: "\u{1F4A1}", label: "Partager une idée", icon: "lightbulb" },
] as const satisfies ReadonlyArray<{
  value: string;
  label: string;
  icon: AppIconName;
}>;
