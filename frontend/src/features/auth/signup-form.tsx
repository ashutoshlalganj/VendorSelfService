"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Check, Factory, Sparkles, UserCog, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type SignupPersona = "enterprise" | "vendor" | "internal" | "procurement";

const personas: Array<{
  id: SignupPersona;
  label: string;
  description: string;
  icon: React.ReactNode;
}> = [
  { id: "enterprise", label: "Enterprise Client", description: "Fortune 500 buyer organization", icon: <Building2 className="h-4 w-4" /> },
  { id: "vendor", label: "Vendor / Supplier", description: "Join as a registered supplier", icon: <Factory className="h-4 w-4" /> },
  { id: "internal", label: "Internal Staff", description: "Platform or IT operations", icon: <UserCog className="h-4 w-4" /> },
  { id: "procurement", label: "Procurement Team", description: "Sourcing & vendor lifecycle", icon: <Users className="h-4 w-4" /> },
];

const baseSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid work email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
  organization: z.string().optional(),
  taxId: z.string().optional(),
  department: z.string().optional(),
});

const schema = baseSchema.refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type FormValues = z.infer<typeof schema>;

function passwordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score += 25;
  if (/[A-Z]/.test(password)) score += 25;
  if (/[0-9]/.test(password)) score += 25;
  if (/[^A-Za-z0-9]/.test(password)) score += 25;
  return score;
}

export function SignupForm() {
  const router = useRouter();
  const [persona, setPersona] = React.useState<SignupPersona>("enterprise");
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      organization: "",
      taxId: "",
      department: "",
    },
  });

  const [pwd, setPwd] = React.useState("");
  const strength = passwordStrength(pwd);

  const onSubmit = async (values: FormValues) => {
    void values;
    setSuccessMsg(null);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSuccessMsg("Account created successfully!");
    toast.success(`${personas.find((p) => p.id === persona)?.label} onboarding started`);
    setTimeout(() => router.push("/login"), 1200);
  };

  const handleDemoSignUp = (demoPersona: SignupPersona) => {
    setPersona(demoPersona);
    const demos: Record<SignupPersona, Partial<FormValues>> = {
      enterprise: { name: "Priya Desai", email: "admin@acme.com", organization: "Acme Global Procurement" },
      vendor: { name: "Elena Rossi", email: "vendor@northwind.com", organization: "Northwind Logistics GmbH", taxId: "DE123456789" },
      internal: { name: "Avery Park", email: "platform@acme.com", department: "Platform Engineering" },
      procurement: { name: "Rina Kapoor", email: "procurement@acme.com", department: "Strategic Sourcing" },
    };
    const d = demos[demoPersona];
    Object.entries(d).forEach(([k, v]) => form.setValue(k as keyof FormValues, v ?? "", { shouldValidate: true }));
    form.setValue("password", "demo", { shouldValidate: true });
    form.setValue("confirmPassword", "demo", { shouldValidate: true });
    form.handleSubmit(onSubmit)();
  };

  return (
    <div className="w-full max-w-lg space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Create your workspace</h2>
        <p className="text-sm font-medium text-slate-500 dark:text-teal-400/80">
          Choose your organization type — each path launches a tailored onboarding workflow.
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {personas.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPersona(p.id)}
            className={cn(
              "rounded-xl border p-3 text-left transition-all",
              persona === p.id
                ? "border-teal-500 bg-teal-50 shadow-sm dark:border-teal-600 dark:bg-teal-950/40"
                : "border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-900",
            )}
          >
            <div className="flex items-start gap-2">
              <span className={cn("rounded-md p-1.5", persona === p.id ? "bg-teal-600 text-white" : "bg-muted")}>{p.icon}</span>
              <div>
                <p className="text-sm font-semibold">{p.label}</p>
                <p className="text-xs text-muted-foreground">{p.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 rounded-xl border border-emerald-200/50 bg-emerald-50 p-4 text-sm font-medium text-emerald-700 dark:border-emerald-800/30 dark:bg-emerald-950/20 dark:text-emerald-400"
          >
            <Check className="h-4 w-4" />
            {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Full name</FormLabel>
                <FormControl>
                  <Input className="h-11 rounded-xl" placeholder="Elena Rossi" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Work email</FormLabel>
                <FormControl>
                  <Input type="email" className="h-11 rounded-xl" placeholder="you@company.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {(persona === "enterprise" || persona === "vendor") && (
            <FormField
              control={form.control}
              name="organization"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {persona === "vendor" ? "Legal entity name" : "Organization"}
                  </FormLabel>
                  <FormControl>
                    <Input className="h-11 rounded-xl" placeholder="Acme Global Procurement" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          {persona === "vendor" && (
            <FormField
              control={form.control}
              name="taxId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Tax / VAT ID</FormLabel>
                  <FormControl>
                    <Input className="h-11 rounded-xl" placeholder="DE123456789" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          {(persona === "internal" || persona === "procurement") && (
            <FormField
              control={form.control}
              name="department"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Department</FormLabel>
                  <FormControl>
                    <Input className="h-11 rounded-xl" placeholder="Strategic Sourcing" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Password</FormLabel>
                <FormControl>
                  <Input type="password" className="h-11 rounded-xl" {...field} />
                </FormControl>
                <Progress value={strength} className="mt-2 h-1.5" />
                <p className="text-[10px] text-muted-foreground">Strength: {strength}%</p>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Confirm password</FormLabel>
                <FormControl>
                  <Input type="password" className="h-11 rounded-xl" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={form.formState.isSubmitting} className="h-12 w-full rounded-xl bg-teal-600 hover:bg-teal-700">
            {form.formState.isSubmitting ? "Creating account…" : "Create account →"}
          </Button>
        </form>
      </Form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-teal-600 hover:underline dark:text-teal-400">
          Sign in
        </Link>
      </p>

      <div className="rounded-2xl border border-dashed p-4 space-y-3">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
          <Sparkles className="h-4 w-4 text-teal-500" />
          Quick demo signup
        </div>
        <div className="grid grid-cols-2 gap-2">
          {personas.map((p) => (
            <Button key={p.id} type="button" variant="outline" size="sm" onClick={() => handleDemoSignUp(p.id)}>
              {p.label.split(" ")[0]}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
