"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Check, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockDelay } from "@/services/mock-delay";

const schema = z.object({
  legalName: z.string().min(2),
  country: z.string().min(2),
  bankIban: z.string().min(5),
  taxId: z.string().min(3),
  esgPolicy: z.string().min(10),
  referenceEmail: z.string().email(),
});

type FormValues = z.infer<typeof schema>;

const steps = [
  { key: "basic", title: "Basic information", fields: ["legalName", "country"] as const },
  { key: "documents", title: "Documents", fields: [] as const },
  { key: "bank", title: "Banking", fields: ["bankIban"] as const },
  { key: "tax", title: "Tax", fields: ["taxId"] as const },
  { key: "compliance", title: "Compliance", fields: [] as const },
  { key: "esg", title: "ESG", fields: ["esgPolicy"] as const },
  { key: "references", title: "References", fields: ["referenceEmail"] as const },
  { key: "review", title: "Review & approval", fields: [] as const },
] as const;

export function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [upload, setUpload] = React.useState(0);
  const uploadTimer = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      legalName: "",
      country: "",
      bankIban: "",
      taxId: "",
      esgPolicy: "",
      referenceEmail: "",
    },
    mode: "onChange",
  });

  const startUploadSimulation = () => {
    if (uploadTimer.current) clearInterval(uploadTimer.current);
    setUpload(0);
    uploadTimer.current = setInterval(() => {
      setUpload((p) => {
        if (p >= 100) {
          if (uploadTimer.current) clearInterval(uploadTimer.current);
          return 100;
        }
        return p + 15;
      });
    }, 200);
  };

  React.useEffect(() => {
    const id = window.setInterval(() => {
      toast.message("Draft auto-saved", { duration: 1200 });
    }, 12000);
    return () => window.clearInterval(id);
  }, []);

  React.useEffect(() => {
    return () => {
      if (uploadTimer.current) clearInterval(uploadTimer.current);
    };
  }, []);

  const progress = Math.round(((step + 1) / steps.length) * 100);

  const next = async () => {
    if (step === steps.length - 1) {
      const complete = await form.trigger();
      if (!complete) return;
      await mockDelay(700);
      toast.success("Submission routed to verification queue");
      router.push("/verification");
      return;
    }
    const fields = steps[step].fields;
    const ok =
      fields.length === 0 ? true : await form.trigger(fields as unknown as (keyof FormValues)[], { shouldFocus: true });
    if (!ok) return;
    setStep((s) => s + 1);
  };

  const prev = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Vendor onboarding</h1>
            <p className="text-sm text-muted-foreground">
              Multi-step intake with AI validation hints, OCR previews, and SLA-aware approvals.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">SLA: 3d remaining</Badge>
            <Badge variant="secondary">Reviewer: Priya Desai</Badge>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Step {step + 1} of {steps.length}
            </span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>{steps[step].title}</CardTitle>
            <CardDescription>
              {steps[step].key === "review"
                ? "Validate extracted entities before routing to compliance and risk."
                : "All fields autosave locally for this simulated workspace session."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                {steps[step].key === "basic" ? (
                  <>
                    <FormField
                      control={form.control}
                      name="legalName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Legal entity name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primary country</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                ) : null}

                {steps[step].key === "documents" ? (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                      <UploadCloud className="mx-auto mb-2 h-8 w-8 opacity-70" />
                      Drag files or click to upload — OCR preview will appear here.
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Simulated upload
                      </p>
                      <Progress value={upload} />
                      <Button type="button" variant="secondary" size="sm" onClick={startUploadSimulation}>
                        Simulate OCR upload
                      </Button>
                    </div>
                  </div>
                ) : null}

                {steps[step].key === "bank" ? (
                  <FormField
                    control={form.control}
                    name="bankIban"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>IBAN / Account identifier</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : null}

                {steps[step].key === "tax" ? (
                  <FormField
                    control={form.control}
                    name="taxId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tax identifier</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : null}

                {steps[step].key === "compliance" ? (
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>Attest to export controls, anti-bribery policies, and modern slavery disclosures.</p>
                    <Separator />
                    <div className="flex items-start gap-2 rounded-md border bg-muted/30 p-3 text-foreground">
                      <Check className="mt-0.5 h-4 w-4 text-emerald-500" />
                      <div>
                        <p className="text-sm font-medium">AI validation hint</p>
                        <p className="text-sm text-muted-foreground">
                          Responses align with peer benchmarks for industrial manufacturers in the DACH region.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                {steps[step].key === "esg" ? (
                  <FormField
                    control={form.control}
                    name="esgPolicy"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ESG summary</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Describe carbon program, targets, and reporting cadence" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : null}

                {steps[step].key === "references" ? (
                  <FormField
                    control={form.control}
                    name="referenceEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reference contact email</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : null}

                {steps[step].key === "review" ? (
                  <ScrollArea className="h-64 rounded-md border p-3 text-sm text-muted-foreground">
                    <pre className="whitespace-pre-wrap text-xs text-foreground">
                      {JSON.stringify(form.getValues(), null, 2)}
                    </pre>
                  </ScrollArea>
                ) : null}

                <div className="flex flex-wrap justify-between gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={prev} disabled={step === 0}>
                    Back
                  </Button>
                  <div className="flex gap-2">
                    <Button type="button" variant="secondary" onClick={() => toast.message("Draft saved")}>
                      Save draft
                    </Button>
                    <Button type="button" onClick={next}>
                      {step === steps.length - 1 ? "Submit for approval" : "Continue"}
                    </Button>
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Approval timeline</CardTitle>
            <CardDescription>Simulated workflow clock.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <TimelineItem title="Intake submitted" status="pending" />
            <TimelineItem title="Risk screening" status="queued" />
            <TimelineItem title="Category council" status="queued" />
            <Separator />
            <p className="text-xs">
              Escalations route automatically when SLA timers breach policy thresholds for strategic vendors.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function TimelineItem({ title, status }: { title: string; status: "done" | "pending" | "queued" }) {
  const label =
    status === "done" ? "Completed" : status === "pending" ? "In progress" : "Queued";
  const variant = status === "done" ? "success" : status === "pending" ? "warning" : "secondary";
  return (
    <div className="flex items-start justify-between gap-2">
      <div>
        <p className="font-medium text-foreground">{title}</p>
        <p className="text-xs">Owner: Procurement operations</p>
      </div>
      <Badge variant={variant}>{label}</Badge>
    </div>
  );
}
