import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const NOTE_SECTIONS = [
  "BMR: Mifflin-St Jeor and Katch-McArdle.",
  "TDEE: BMR multiplied by activity factor.",
  "Macros: Calories split into protein, fat, and carbohydrate.",
  "1RM: Epley and Brzycki formulas.",
  "Powerlifting Score: DOTS coefficients.",
  "Heart Rate Zones: Karvonen HRR method.",
  "Calipers: Jackson-Pollock 3-site equations.",
  "Sweat Rate: Session mass change plus intake and urine adjustments.",
  "Goal Weight: Target-BF lean-mass model and weekly-rate projection.",
  "Utilities: plate loading and pace conversion.",
];

export default function CalculatorNotesPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Calculator Notes</h1>
      <p className="text-sm text-muted-foreground">
        Detailed assumptions and references are maintained in `docs/CALCULATOR_NOTES.md`.
      </p>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Included Methods</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {NOTE_SECTIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
