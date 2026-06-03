"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, Lock, Mail, Shield, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth-store";
import { useThemeStore } from "@/stores/theme-store";
import { getHomeRouteForRole } from "@/config/role-home";
import { ThemeToggle } from "@/components/enterprise/theme-toggle";
import { toast } from "sonner";

type LoginRole =
  | "platform_admin"
  | "procurement_admin"
  | "vendor_user"
  | "viewer"
  | "finance_admin"
  | "security_admin"
  | "support_agent";

interface RoleOption {
  id: LoginRole;
  label: string;
  description: string;
  icon: React.ReactNode;
  theme: "dark" | "corporate" | "supplier" | "analytics";
  placeholder: string;
  email: string;
}

const roles: RoleOption[] = [
  {
    id: "platform_admin",
    label: "Platform Admin",
    description: "Global operations & infrastructure",
    icon: <Shield className="h-5 w-5" />,
    theme: "dark",
    placeholder: "platform@acme.com",
    email: "platform@acme.com",
  },
  {
    id: "procurement_admin",
    label: "Procurement Admin",
    description: "Vendor lifecycle & sourcing",
    icon: <Building2 className="h-5 w-5" />,
    theme: "corporate",
    placeholder: "admin@acme.com",
    email: "procurement@acme.com",
  },
  {
    id: "vendor_user",
    label: "Supplier Portal",
    description: "Invoices, RFx, compliance",
    icon: <UserCheck className="h-5 w-5" />,
    theme: "supplier",
    placeholder: "vendor@northwind.com",
    email: "vendor@northwind.com",
  },
  {
    id: "viewer",
    label: "Executive Viewer",
    description: "Analytics & reports",
    icon: <Mail className="h-5 w-5" />,
    theme: "analytics",
    placeholder: "viewer@acme.com",
    email: "viewer@acme.com",
  },
  {
    id: "finance_admin",
    label: "Finance Admin",
    description: "Billing, spend, and revenue controls",
    icon: <Mail className="h-5 w-5" />,
    theme: "corporate",
    placeholder: "finance@acme.com",
    email: "finance@acme.com",
  },
  {
    id: "security_admin",
    label: "Security Admin",
    description: "Threat governance and audit control",
    icon: <Shield className="h-5 w-5" />,
    theme: "dark",
    placeholder: "security@acme.com",
    email: "security@acme.com",
  },
  {
    id: "support_agent",
    label: "Support Agent",
    description: "Incident response and case operations",
    icon: <UserCheck className="h-5 w-5" />,
    theme: "analytics",
    placeholder: "support@acme.com",
    email: "support@acme.com",
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<LoginRole>("procurement_admin");
  const [email, setEmail] = useState("procurement@acme.com");
  const [password, setPassword] = useState("demo");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const resolved = useThemeStore((s) => s.resolved);

  const currentRole = roles.find((r) => r.id === selectedRole)!;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await login(email, password);
      if (!res.ok) {
        toast.error(res.error || "Login failed");
        setIsLoading(false);
        return;
      }
      toast.success("Signed in successfully");
      const userRole = useAuthStore.getState().user?.role;
      router.push(userRole ? getHomeRouteForRole(userRole) : getHomeRouteForRole(selectedRole));
    } catch {
      toast.error("Login error");
      setIsLoading(false);
    }
  };

  const getThemeClasses = () => {
    if (resolved === "dark") {
      const baseClasses = {
        dark: "bg-slate-950 text-white",
        corporate: "bg-slate-950 text-slate-100",
        supplier: "bg-slate-950 text-slate-100",
        analytics: "bg-gradient-to-br from-slate-900 to-slate-800 text-white",
      };
      return baseClasses[currentRole.theme];
    } else {
      return "bg-white text-slate-900";
    }
  };

  const getCardTheme = () => {
    if (resolved === "dark") {
      const themes = {
        dark: "bg-slate-900 border-slate-700 shadow-2xl shadow-slate-950",
        corporate: "bg-slate-900 border-slate-800 shadow-2xl",
        supplier: "bg-slate-900 border-slate-800 shadow-2xl",
        analytics: "bg-slate-800 border-slate-600 shadow-2xl shadow-slate-950",
      };
      return themes[currentRole.theme];
    } else {
      return "bg-white border-slate-200 shadow-md";
    }
  };

  const getButtonTheme = () => {
    const themes = {
      dark: "bg-cyan-600 hover:bg-cyan-700 text-white",
      corporate: "bg-blue-600 hover:bg-blue-700 text-white",
      supplier: "bg-blue-600 hover:bg-blue-700 text-white",
      analytics: "bg-purple-600 hover:bg-purple-700 text-white",
    };
    return themes[currentRole.theme];
  };

  return (
    <div className={`relative min-h-screen flex flex-col transition-all duration-300 ${getThemeClasses()}`}>
      <div className="relative z-20 flex items-center justify-end px-4 py-4 sm:px-8">
        <ThemeToggle />
      </div>
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
      {/* Animated background gradients */}
      {resolved === "dark" && currentRole.theme === "dark" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse" />
        </div>
      )}

      {resolved === "dark" && currentRole.theme === "corporate" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-80 h-80 bg-blue-200/30 rounded-full filter blur-3xl" />
        </div>
      )}

      <div className="relative z-10 w-full max-w-5xl">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Role Selector Panel */}
          <div className={`rounded-2xl border p-8 ${getCardTheme()}`}>
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest opacity-75 mb-4">
                  {resolved === "dark" && currentRole.theme === "dark" && "🔐 Operations"}
                  {resolved === "dark" && currentRole.theme === "corporate" && "💼 Business"}
                  {resolved === "dark" && currentRole.theme === "supplier" && "📦 Supplier"}
                  {resolved === "dark" && currentRole.theme === "analytics" && "📊 Analytics"}
                  {resolved !== "dark" && "👤 Access Level Selection"}
                </h2>
                <h1 className="text-3xl font-bold mb-2">Select Your Role</h1>
                <p className={`text-sm ${resolved === "dark" ? "text-slate-300" : "text-slate-600"}`}>
                  Choose how you access the platform
                </p>
              </div>

              <div className="space-y-3">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => {
                      setSelectedRole(role.id);
                      setEmail(role.email);
                    }}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedRole === role.id
                        ? resolved === "dark" && currentRole.theme === "dark"
                          ? "border-cyan-500 bg-cyan-500/10"
                          : "border-blue-500 bg-blue-500/10"
                        : resolved === "dark"
                          ? "border-slate-800 hover:border-slate-700 text-slate-300"
                          : "border-slate-200 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          selectedRole === role.id
                            ? resolved === "dark" && currentRole.theme === "dark"
                              ? "bg-cyan-500/20 text-cyan-400"
                              : "bg-blue-500/20 text-blue-600"
                            : resolved === "dark"
                              ? "bg-slate-800 text-slate-300"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {role.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{role.label}</p>
                        <p className={`text-xs ${resolved === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                          {role.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Features */}
              <div className="pt-4 space-y-2 text-xs opacity-70">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  <span>Enterprise SSO & MFA ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>Role-based access control</span>
                </div>
              </div>
            </div>
          </div>

          {/* Login Form Panel */}
          <div className={`rounded-2xl border p-8 ${getCardTheme()}`}>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">{currentRole.label}</h2>
                <p className={`text-sm ${resolved === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                  {currentRole.description}
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <Input
                    type="email"
                    placeholder={currentRole.placeholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={resolved === "dark" ? "bg-slate-800 border-slate-700 text-white" : ""}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Password</label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={resolved === "dark" ? "bg-slate-800 border-slate-700 text-white" : ""}
                  />
                </div>

                <Button type="submit" disabled={isLoading} className={`w-full font-semibold ${getButtonTheme()}`}>
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              {/* Social/SSO */}
              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <p className="text-xs text-center opacity-60">Or continue with</p>
                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" size="sm" onClick={() => toast.message("Google SSO flow started")}>
                    Google
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => toast.message("Microsoft SSO flow started")}>
                    Microsoft
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => toast.message("SAML SSO flow started")}>
                    SAML SSO
                  </Button>
                </div>
              </div>

              {/* Footer */}
              <div className="text-xs text-center space-y-2 opacity-60 pt-2">
                <div>
                  Don&apos;t have an account?{" "}
                  <Link href="/signup" className="underline hover:opacity-100">
                    Sign up
                  </Link>
                </div>
                <div>
                  <Link href="/auth/forgot-password" className="hover:opacity-100">
                    Forgot password?
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
