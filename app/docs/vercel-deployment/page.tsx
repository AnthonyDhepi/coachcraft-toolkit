import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STEPS = [
  "Push `main` to GitHub repository `AnthonyDhepi/coachcraft-toolkit`.",
  "In Vercel, click New Project and import the repository.",
  "Framework preset: Next.js (auto-detected).",
  "Build command: `npm run build`.",
  "Output setting: default for Next.js.",
  "Environment variables: none required for v1.",
  "Deploy and verify routes: /, /tools, /tools/<slug>, /docs.",
];

export default function VercelDeploymentPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Vercel Deployment</h1>
      <p className="text-sm text-muted-foreground">
        Full deployment guide is available in `docs/VERCEL_DEPLOYMENT.md`.
      </p>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </section>
  );
}
