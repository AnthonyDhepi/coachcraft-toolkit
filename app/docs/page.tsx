import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DOCS = [
  {
    href: "/docs/calculator-notes",
    title: "Calculator Notes",
    description: "Inputs, formulas, assumptions, and references for each tool.",
  },
  {
    href: "/docs/vercel-deployment",
    title: "Vercel Deployment",
    description: "Step-by-step deployment guide for production hosting.",
  },
  {
    href: "/docs/future-enhancements",
    title: "Future Enhancements TODO",
    description: "Structured backlog for post-v1 improvements.",
  },
];

export default function DocsPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Documentation</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Operational notes and implementation references for CoachCraft Toolkit.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DOCS.map((doc) => (
          <Card key={doc.href}>
            <CardHeader>
              <CardTitle className="text-lg">{doc.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">{doc.description}</p>
              <Link href={doc.href} className="text-sm font-medium text-primary hover:underline">
                Open document
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
