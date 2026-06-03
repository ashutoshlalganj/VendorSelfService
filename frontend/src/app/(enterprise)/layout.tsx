import { EnterpriseGate } from "@/components/enterprise-gate";

export default function EnterpriseLayout({ children }: { children: React.ReactNode }) {
  return <EnterpriseGate>{children}</EnterpriseGate>;
}
