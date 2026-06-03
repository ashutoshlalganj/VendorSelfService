"use client";

import * as React from "react";
import { Sun, Moon } from "lucide-react";
import { useThemeStore } from "@/stores/theme-store";
import { SignupForm } from "@/features/auth/signup-form";
import { ChainLinkIcon } from "@/features/auth/login-form";

export default function SignupPage() {
  const { resolved, setTheme } = useThemeStore();

  const toggleTheme = () => {
    setTheme(resolved === "dark" ? "light" : "dark");
  };

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-2 bg-background dark:bg-[#090D16] transition-colors duration-300">
      {/* Left split: Brand panel with premium trade/logistics backdrop and teal/navy gradient overlay */}
      <div className="relative hidden lg:flex flex-col justify-between p-16 overflow-hidden bg-teal-950 bg-[url('/images/vendor_sidebar_bg.png')] bg-cover bg-center">
        {/* Rich Glassmorphic overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D9488]/92 via-[#0D9488]/75 to-[#1A365D]/96 z-0" />

        {/* Content container */}
        <div className="relative z-10 flex items-center gap-3">
          <ChainLinkIcon className="h-11 w-11 shadow-lg bg-teal-500/20 backdrop-blur-md border border-white/20" />
          <span className="text-2xl font-bold tracking-tight text-white font-sans">
            VertexLink
          </span>
        </div>

        <div className="relative z-10 space-y-6 max-w-xl">
          <h1 className="text-5xl font-extrabold text-white tracking-tight leading-[1.15] drop-shadow-sm">
            Accelerate your
            <br />
            supplier partnership.
          </h1>
          <p className="text-slate-100/90 text-[16px] leading-relaxed max-w-md font-medium">
            Complete onboarding, pass automated compliance checks, and unlock immediate commercial opportunities with global buyers.
          </p>
        </div>

        <div className="relative z-10">
          <p className="text-xs text-white/60 font-medium tracking-wide">
            © 2026 VertexLink Enterprise Vendor Cloud. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right split: Interactive signup form */}
      <div className="relative flex flex-col items-center justify-center p-8 sm:p-12 lg:p-20 bg-background dark:bg-[#090D16]">
        {/* Dynamic Light/Dark Mode Switcher on top right */}
        <div className="absolute top-8 right-8">
          <button
            onClick={toggleTheme}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
            title={resolved === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {resolved === "dark" ? (
              <Sun className="h-[18px] w-[18px] text-amber-400 stroke-[2.2]" />
            ) : (
              <Moon className="h-[18px] w-[18px] text-slate-700 stroke-[2.2]" />
            )}
          </button>
        </div>

        {/* Mobile Header Branding (visible only on smaller screens) */}
        <div className="lg:hidden flex items-center gap-2 mb-8 mt-4">
          <ChainLinkIcon className="h-9 w-9" />
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            VertexLink
          </span>
        </div>

        {/* SignupForm Container */}
        <SignupForm />
      </div>
    </div>
  );
}
