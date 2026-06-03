import { VendorGate } from "@/components/vendor-gate";

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return <VendorGate>{children}</VendorGate>;
}
