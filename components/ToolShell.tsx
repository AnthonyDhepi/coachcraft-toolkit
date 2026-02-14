"use client";

import { Copy, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ToolShellProps = {
  title: string;
  intro: string;
  form: React.ReactNode;
  results: React.ReactNode;
  assumptions: string[];
  references: Array<{ label: string; href?: string }>;
  copyText?: string;
  onReset?: () => void;
};

export function ToolShell({
  title,
  intro,
  form,
  results,
  assumptions,
  references,
  copyText,
  onReset,
}: ToolShellProps) {
  const handleCopy = async () => {
    if (!copyText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(copyText);
      toast.success("Result copied");
    } catch {
      toast.error("Copy failed");
    }
  };

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="max-w-3xl text-sm text-muted-foreground">{intro}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Inputs</CardTitle>
            <CardDescription>Enter your details. Estimates only, not medical advice.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">{form}</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Results</CardTitle>
            <CardDescription>Review output and context before making coaching decisions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {results}
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" size="sm" onClick={handleCopy} disabled={!copyText}>
                <Copy className="h-4 w-4" />
                Copy result
              </Button>
              <Button variant="outline" size="sm" onClick={onReset} disabled={!onReset}>
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-2">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="assumptions">
              <AccordionTrigger>Assumptions</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-1 pl-5">
                  {assumptions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="references">
              <AccordionTrigger>References</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-1 pl-5">
                  {references.map((reference) => (
                    <li key={reference.label}>
                      {reference.href ? (
                        <a
                          href={reference.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary underline-offset-4 hover:underline"
                        >
                          {reference.label}
                        </a>
                      ) : (
                        reference.label
                      )}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}
