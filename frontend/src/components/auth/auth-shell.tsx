"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/enterprise/theme-toggle";
import { ChainLinkIcon } from "@/features/auth/login-form";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
      </div>
      <header className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-8">
        <Link href="/login" className="flex items-center gap-2">
          <ChainLinkIcon className="h-10 w-10" />
          <span className="text-lg font-bold tracking-tight">VertexLink</span>
        </Link>
        <ThemeToggle />
      </header>
      <main className="relative z-10 flex flex-col items-center justify-center px-4 pb-16 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md space-y-6"
        >
          <div className="text-center sm:text-start">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
            {subtitle ? <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p> : null}
          </div>
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-lg shadow-black/5 dark:shadow-black/20">
            {children}
          </div>
          {footer}
        </motion.div>
      </main>
    </div>
  );
}
