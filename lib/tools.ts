export type ToolCategory =
  | "Nutrition"
  | "Strength"
  | "Conditioning"
  | "Monitoring";

export type ToolMeta = {
  slug: string;
  title: string;
  category: ToolCategory;
  description: string;
  mostUsed?: boolean;
};

export const TOOL_CATEGORIES: ToolCategory[] = [
  "Nutrition",
  "Strength",
  "Conditioning",
  "Monitoring",
];

export const TOOLS: ToolMeta[] = [
  {
    slug: "bmr",
    title: "BMR Calculator",
    category: "Nutrition",
    description: "Mifflin-St Jeor and Katch-McArdle resting calorie estimates.",
    mostUsed: true,
  },
  {
    slug: "tdee",
    title: "TDEE Calculator",
    category: "Nutrition",
    description: "Maintenance calorie estimate from activity-adjusted BMR.",
    mostUsed: true,
  },
  {
    slug: "macros",
    title: "Macro Calculator",
    category: "Nutrition",
    description: "Split calories across protein, carbs, and fats.",
    mostUsed: true,
  },
  {
    slug: "goal-weight",
    title: "Target Body Weight",
    category: "Nutrition",
    description: "Goal weight projection from desired body fat or weekly rate.",
  },
  {
    slug: "one-rep-max",
    title: "One Rep Max",
    category: "Strength",
    description: "Epley and Brzycki 1RM estimates and percentage table.",
    mostUsed: true,
  },
  {
    slug: "powerlifting-score",
    title: "Powerlifting Score",
    category: "Strength",
    description: "DOTS score from bodyweight, total, and sex.",
  },
  {
    slug: "plate-calculator",
    title: "Plate Calculator",
    category: "Strength",
    description: "Plate loading per side for target barbell weight.",
  },
  {
    slug: "heart-rate-zones",
    title: "Target Heart Rate Zones",
    category: "Conditioning",
    description: "Karvonen zones from resting and max heart rate estimates.",
  },
  {
    slug: "pace-converter",
    title: "Pace Converter",
    category: "Conditioning",
    description: "Convert pace and speed between metric and imperial units.",
  },
  {
    slug: "sweat-rate",
    title: "Sweat Rate & Hydration",
    category: "Monitoring",
    description: "Fluid-loss rate and session hydration planning.",
  },
  {
    slug: "calipers",
    title: "Body Fat from Calipers",
    category: "Monitoring",
    description: "Jackson-Pollock 3-site body fat estimate.",
  },
];

export function getToolBySlug(slug: string) {
  return TOOLS.find((tool) => tool.slug === slug);
}
