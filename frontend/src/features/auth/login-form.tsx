"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const schema = z.object({
  email: z.string().email("Please enter a valid work email address"),
  password: z.string().min(1, "Password is required"),
});

type FormValues = z.infer<typeof schema>;

export function ChainLinkIcon({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-teal-600 to-cyan-500 shadow-md text-white", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setSuccessMsg(null);
    const res = await login(values.email, values.password);
    if (!res.ok) {
      toast.error(res.error ?? "Invalid credentials");
      return;
    }
    
    setSuccessMsg("Login successful!");
    toast.success("Welcome back to VertexLink!");

    setTimeout(() => {
      router.push("/auth/otp");
    }, 1200);
  };

  const handleDemoLogin = async (role: "vendor" | "client") => {
    const email = role === "vendor" ? "vendor@northwind.com" : "admin@acme.com";
    form.setValue("email", email, { shouldValidate: true });
    form.setValue("password", "demo", { shouldValidate: true });
    
    // Automatically trigger submit to create an amazing quick login experience
    form.handleSubmit(onSubmit)();
  };

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Welcome Back
        </h2>
        <p className="text-sm font-medium text-slate-500 dark:text-teal-400/80">
          Please log in to continue.
        </p>
      </div>

      {/* Success Alert Block with smooth slide-down */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/30 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-400"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400">
              <Check className="h-3 w-3 stroke-[3]" />
            </div>
            {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-xs font-bold tracking-wider text-slate-600 dark:text-slate-400 uppercase">
                  Email Address
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="vendor@company.com"
                    autoComplete="email"
                    className="h-12 rounded-xl border-none bg-slate-100 dark:bg-zinc-800 px-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-teal-500/50 focus-visible:bg-slate-50 dark:focus-visible:bg-zinc-700/50 transition-all font-medium"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs font-semibold text-rose-500" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-xs font-bold tracking-wider text-slate-600 dark:text-slate-400 uppercase">
                  Password
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••••"
                    autoComplete="current-password"
                    className="h-12 rounded-xl border-none bg-slate-100 dark:bg-zinc-800 px-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-teal-500/50 focus-visible:bg-slate-50 dark:focus-visible:bg-zinc-700/50 transition-all"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs font-semibold text-rose-500" />
              </FormItem>
            )}
          />

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="group h-12 w-full rounded-xl bg-teal-600 dark:bg-teal-600 hover:bg-teal-700 dark:hover:bg-teal-700 text-white font-semibold text-sm transition-all shadow-md hover:shadow-teal-600/20 flex items-center justify-center gap-1 cursor-pointer border-none"
            >
              {form.formState.isSubmitting ? (
                "Logging In..."
              ) : (
                <>
                  Log In
                  <span className="inline-block transition-transform group-hover:translate-x-1 duration-200">
                    →
                  </span>
                </>
              )}
            </Button>
          </motion.div>
        </form>
      </Form>

      <div className="text-center text-sm font-medium text-slate-600 dark:text-slate-400 pt-2">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-bold text-teal-600 dark:text-teal-400 hover:underline transition-all"
        >
          Register Now
        </Link>
      </div>

      {/* Quick Demo Login Dashed Panel */}
      <div className="rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/30 p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wide uppercase">
          <Sparkles className="h-4 w-4 text-teal-500" />
          Quick Demo Login:
        </div>
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleDemoLogin("vendor")}
            className="flex-1 h-9 rounded-full bg-slate-200/60 dark:bg-zinc-800 hover:bg-slate-300/60 dark:hover:bg-zinc-700/80 border-none text-slate-700 dark:text-slate-300 font-semibold text-xs transition-all shadow-sm"
          >
            As Vendor
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleDemoLogin("client")}
            className="flex-1 h-9 rounded-full bg-slate-200/60 dark:bg-zinc-800 hover:bg-slate-300/60 dark:hover:bg-zinc-700/80 border-none text-slate-700 dark:text-slate-300 font-semibold text-xs transition-all shadow-sm"
          >
            As Client
          </Button>
        </div>
      </div>
    </div>
  );
}
