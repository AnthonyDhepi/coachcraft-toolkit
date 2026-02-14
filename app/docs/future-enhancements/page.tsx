import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BACKLOG_AREAS = [
  "UX improvements and calculator comparison views.",
  "New calculators (RPE load chart, VO2 estimators, readiness score).",
  "Data export (CSV/PDF) and privacy-friendly analytics.",
  "Client profile support and templated coaching plans.",
  "Internationalization and offline-first support.",
];

export default function FutureEnhancementsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Future Enhancements</h1>
      <p className="text-sm text-muted-foreground">
        Prioritized backlog is maintained in `docs/FUTURE_ENHANCEMENTS_TODO.md`.
      </p>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Roadmap Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {BACKLOG_AREAS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
