"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  CircleDollarSign,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Filter,
  Globe2,
  Leaf,
  Network,
  ShieldAlert,
  Sparkles,
  Timer,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn, formatCurrency } from "@/lib/utils";

const procurementTheme = "bg-background text-foreground dark:bg-slate-950 dark:text-slate-100";

const suppliers = [
  { id: "acme-industrial", name: "Acme Industrial Systems", legal: "Acme Industrial Systems LLC", category: "Manufacturing", segment: "Strategic", region: "North America", spend: 68400000, risk: 28, esg: 91, status: "Active", onboarding: "Approved", concentration: 18, owner: "Maya Chen" },
  { id: "helio-logistics", name: "Helio Logistics Group", legal: "Helio Logistics GmbH", category: "Logistics", segment: "Critical", region: "EMEA", spend: 51200000, risk: 67, esg: 74, status: "Watch", onboarding: "Enhanced review", concentration: 32, owner: "Jon Bell" },
  { id: "northwind-energy", name: "Northwind Energy Partners", legal: "Northwind Energy Partners PLC", category: "Energy", segment: "Preferred", region: "EMEA", spend: 43800000, risk: 35, esg: 88, status: "Active", onboarding: "Approved", concentration: 21, owner: "Priya Raman" },
  { id: "vertex-packaging", name: "Vertex Packaging Co.", legal: "Vertex Packaging Corporation", category: "Packaging", segment: "Approved", region: "APAC", spend: 22600000, risk: 49, esg: 82, status: "Active", onboarding: "Renewal due", concentration: 14, owner: "Luis Ortega" },
  { id: "quantum-chipworks", name: "Quantum Chipworks", legal: "Quantum Chipworks Pte Ltd", category: "Semiconductors", segment: "Sole source", region: "APAC", spend: 76600000, risk: 76, esg: 69, status: "Restricted", onboarding: "Risk exception", concentration: 44, owner: "Nadia Ali" },
  { id: "evergreen-facilities", name: "Evergreen Facilities", legal: "Evergreen Facilities Inc.", category: "Facilities", segment: "Tail spend", region: "North America", spend: 8700000, risk: 22, esg: 93, status: "Active", onboarding: "Approved", concentration: 6, owner: "Tomas Ivers" },
];

const spendByMonth = [
  { month: "Jan", managed: 94, tail: 18, savings: 7.8, risk: 42 },
  { month: "Feb", managed: 102, tail: 17, savings: 8.4, risk: 40 },
  { month: "Mar", managed: 118, tail: 21, savings: 10.2, risk: 44 },
  { month: "Apr", managed: 111, tail: 16, savings: 11.1, risk: 39 },
  { month: "May", managed: 126, tail: 19, savings: 13.8, risk: 36 },
  { month: "Jun", managed: 137, tail: 15, savings: 15.4, risk: 34 },
];

const categories = [
  { name: "Mfg", spend: 146, suppliers: 118, risk: 43, savings: 18 },
  { name: "Logistics", spend: 92, suppliers: 64, risk: 61, savings: 11 },
  { name: "Energy", spend: 84, suppliers: 36, risk: 38, savings: 9 },
  { name: "IT", spend: 76, suppliers: 92, risk: 29, savings: 14 },
  { name: "Facilities", spend: 34, suppliers: 228, risk: 24, savings: 5 },
  { name: "Marketing", spend: 29, suppliers: 184, risk: 47, savings: 3 },
];

const contractRows = [
  { id: "MSA-4821", supplier: "Acme Industrial Systems", title: "Global manufacturing MSA", expiry: "2026-08-18", value: "$68.4M", risk: "Low", obligation: "Quarterly capacity audit", stage: "Legal review" },
  { id: "SOW-1190", supplier: "Helio Logistics Group", title: "EMEA freight SOW", expiry: "2026-06-04", value: "$21.8M", risk: "High", obligation: "Late delivery credit", stage: "Commercial redline" },
  { id: "NDA-7732", supplier: "Quantum Chipworks", title: "Advanced chipset NDA", expiry: "2026-07-22", value: "$76.6M", risk: "Critical", obligation: "Subprocessor notice", stage: "Privacy hold" },
  { id: "MSA-6304", supplier: "Evergreen Facilities", title: "Facilities master services", expiry: "2026-11-12", value: "$8.7M", risk: "Low", obligation: "Living wage audit", stage: "Approved" },
];

const rfxEvents = [
  { id: "RFP-2408", title: "Global logistics network redesign", type: "RFP", status: "Evaluation", vendors: 7, bestBid: "$42.8M", savings: "11.6%", due: "2d", score: 86 },
  { id: "RFQ-8112", title: "Packaging resin FY27", type: "RFQ", status: "Bidding", vendors: 12, bestBid: "$9.4M", savings: "7.2%", due: "5d", score: 74 },
  { id: "AUC-4420", title: "Data center energy auction", type: "Auction", status: "Live", vendors: 5, bestBid: "$18.1M", savings: "14.1%", due: "4h", score: 91 },
];

const verificationQueue = [
  { id: "VR-9102", supplier: "Helio Logistics Group", task: "Beneficial ownership mismatch", sla: "01:12", ai: 0.77, fraud: "Medium", reviewer: "A. Novak", status: "Escalated" },
  { id: "VR-9088", supplier: "Quantum Chipworks", task: "Sanctions fuzzy match", sla: "00:39", ai: 0.62, fraud: "High", reviewer: "M. Chen", status: "Legal hold" },
  { id: "VR-9041", supplier: "Evergreen Facilities", task: "Insurance COI extraction", sla: "05:45", ai: 0.94, fraud: "Low", reviewer: "J. Bell", status: "Review" },
  { id: "VR-8992", supplier: "Northwind Energy Partners", task: "Bank token validation", sla: "08:20", ai: 0.89, fraud: "Low", reviewer: "P. Raman", status: "Pending" },
];

const esgScorecards = [
  { supplier: "Acme Industrial", environment: 88, social: 92, governance: 94 },
  { supplier: "Helio Logistics", environment: 69, social: 76, governance: 78 },
  { supplier: "Northwind Energy", environment: 94, social: 83, governance: 87 },
  { supplier: "Quantum Chipworks", environment: 61, social: 71, governance: 74 },
];

function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute permission="vendors.view">
      <div className={cn("min-h-full space-y-5 rounded-lg p-1", procurementTheme)}>{children}</div>
    </ProtectedRoute>
  );
}

function Hero({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description: string; actions?: string[] }) {
  return (
    <section className="rounded-lg border border-blue-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-4xl">
          <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            {eyebrow}
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">{description}</p>
        </div>
        {actions ? (
          <div className="flex flex-wrap gap-2">
            {actions.map((action, index) => (
              <Button key={action} variant={index === 0 ? "default" : "outline"} onClick={() => toast.success(`${action} opened`)}>
                {action}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Kpi({ label, value, note, icon: Icon, tone = "blue", onClick }: { label: string; value: string; note: string; icon: React.ElementType; tone?: "blue" | "amber" | "green" | "gray"; onClick?: () => void }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    green: "bg-emerald-50 text-emerald-700",
    gray: "bg-slate-100 text-slate-700",
  };
  return (
    <button type="button" onClick={onClick ?? (() => toast.message(`${label} drilldown opened`))} className="text-left">
      <Card className="h-full border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-md">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{value}</p>
            </div>
            <span className={cn("rounded-md p-2", colors[tone])}>
              <Icon className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-500">{note}</p>
        </CardContent>
      </Card>
    </button>
  );
}

function RiskBadge({ value }: { value: number | string }) {
  const label = typeof value === "number" ? (value >= 70 ? "Critical" : value >= 55 ? "High" : value >= 35 ? "Medium" : "Low") : value;
  return <Badge variant={label === "Critical" || label === "High" ? "destructive" : label === "Medium" ? "warning" : "success"}>{label}</Badge>;
}

export function ProcurementDashboard() {
  const router = useRouter();
  const [detail, setDetail] = useState<string | null>(null);
  return (
    <PageFrame>
      <Hero eyebrow="Executive procurement control center" title="Procurement command dashboard" description="Board-ready spend, supplier risk, onboarding, contract expiry, savings, and AI recommendations in one operating cockpit." actions={["Create RFx", "Approve suppliers", "Export QBR"]} />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        <Kpi label="Managed spend" value="$684M" note="92% addressable coverage" icon={CircleDollarSign} onClick={() => router.push("/spend")} />
        <Kpi label="Savings tracked" value="$42.8M" note="+$8.1M quarter over quarter" icon={TrendingUp} tone="green" />
        <Kpi label="Supplier risk" value="36" note="Weighted portfolio score" icon={ShieldAlert} tone="amber" onClick={() => router.push("/risk")} />
        <Kpi label="Onboarding funnel" value="31" note="Suppliers approved this month" icon={Workflow} />
        <Kpi label="Expiring contracts" value="36" note="12 critical inside 90 days" icon={FileText} tone="amber" onClick={() => router.push("/contracts")} />
        <Kpi label="AI insights" value="9" note="3 require sourcing action" icon={Bot} tone="gray" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-slate-200 bg-white">
          <CardHeader>
            <CardTitle>Spend heatmap and savings trajectory</CardTitle>
            <CardDescription>Managed spend, tail spend, savings, and risk overlays by month.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={spendByMonth} onClick={(e) => e?.activeLabel && setDetail(`Spend month ${e.activeLabel}`)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="managed" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
                <Bar dataKey="tail" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                <Line dataKey="savings" stroke="#16a34a" strokeWidth={3} />
                <Line dataKey="risk" stroke="#d97706" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-blue-50 text-slate-950">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bot className="h-4 w-4" />AI procurement recommendations</CardTitle>
            <CardDescription className="text-slate-600">Recommendations are actionable and auditable.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ["Rebid APAC semiconductor lane", "$7.4M potential savings", "/rfx"],
              ["Dual-source Helio EMEA freight", "Concentration exceeds 30%", "/risk"],
              ["Fast-track Northwind renewal", "High ESG, low delivery risk", "/contracts"],
              ["Consolidate tail facilities spend", "228 suppliers under $50K", "/spend"],
            ].map(([title, note, href]) => (
              <button key={title} type="button" onClick={() => router.push(href)} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-left hover:bg-slate-100">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-950">{title}</p>
                  <ArrowRight className="h-4 w-4 text-slate-600" />
                </div>
                <p className="mt-1 text-xs text-slate-500">{note}</p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="border-slate-200 bg-white">
          <CardHeader><CardTitle>Supplier concentration</CardTitle><CardDescription>Top suppliers by category dependency.</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {suppliers.slice(0, 5).map((supplier) => (
              <button key={supplier.id} onClick={() => router.push(`/vendors/${supplier.id}`)} className="w-full rounded-md border p-3 text-left hover:bg-slate-50">
                <div className="flex items-center justify-between"><span className="font-medium">{supplier.name}</span><RiskBadge value={supplier.risk} /></div>
                <Progress value={supplier.concentration} className="mt-3" />
              </button>
            ))}
          </CardContent>
        </Card>
        <Card className="border-slate-200 bg-white">
          <CardHeader><CardTitle>Sourcing pipeline</CardTitle><CardDescription>Live RFP, RFQ, and auction events.</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {rfxEvents.map((event) => (
              <button key={event.id} onClick={() => router.push("/rfx")} className="w-full rounded-md border p-3 text-left hover:bg-slate-50">
                <div className="flex justify-between gap-3"><p className="font-medium">{event.title}</p><Badge>{event.type}</Badge></div>
                <p className="mt-1 text-xs text-slate-500">{event.status} - best bid {event.bestBid} - due {event.due}</p>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card className="border-slate-200 bg-white">
          <CardHeader><CardTitle>Contract expiries</CardTitle><CardDescription>Renewal and legal workflow pressure.</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {contractRows.map((contract) => (
              <button key={contract.id} onClick={() => router.push("/contracts")} className="w-full rounded-md border p-3 text-left hover:bg-slate-50">
                <div className="flex justify-between gap-3"><p className="font-medium">{contract.id}</p><RiskBadge value={contract.risk} /></div>
                <p className="mt-1 text-xs text-slate-500">{contract.supplier} - expires {contract.expiry}</p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
      <DetailSheet title={detail} onClose={() => setDetail(null)} />
    </PageFrame>
  );
}

export function VendorDirectory() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState("All");
  const rows = useMemo(() => suppliers.filter((supplier) => `${supplier.name} ${supplier.category} ${supplier.region} ${supplier.segment}`.toLowerCase().includes(query.toLowerCase()) && (segment === "All" || supplier.segment === segment)), [query, segment]);
  return (
    <PageFrame>
      <Hero eyebrow="Supplier lifecycle management" title="Vendor directory and supplier intelligence" description="Segment suppliers by strategic value, ESG posture, onboarding state, spend class, and operational risk." actions={["Invite supplier", "Duplicate scan", "Export directory"]} />
      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="border-slate-200 bg-white">
          <CardHeader><CardTitle>Supplier segmentation cockpit</CardTitle><CardDescription>Click a segment to reshape the directory.</CardDescription></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {["All", "Strategic", "Critical", "Preferred", "Sole source", "Tail spend"].map((item) => (
              <button key={item} onClick={() => setSegment(item)} className={cn("rounded-lg border p-4 text-left", segment === item ? "border-blue-300 bg-blue-50" : "hover:bg-slate-50")}>
                <p className="font-medium">{item}</p>
                <p className="mt-1 text-xs text-slate-500">{item === "All" ? suppliers.length : suppliers.filter((s) => s.segment === item).length} suppliers</p>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card className="border-slate-200 bg-white">
          <CardHeader><CardTitle>Spend classification by supplier tier</CardTitle><CardDescription>Spend, ESG, and risk profile for category governance.</CardDescription></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart onClick={(event) => { const payload = (event as { activePayload?: Array<{ payload?: { id?: string } }> } | undefined)?.activePayload?.[0]?.payload; if (payload?.id) router.push(`/vendors/${payload.id}`); }}>
                <CartesianGrid stroke="#e2e8f0" />
                <XAxis type="number" dataKey="spend" name="Spend" tickFormatter={(v) => `$${Math.round(Number(v) / 1000000)}M`} />
                <YAxis type="number" dataKey="risk" name="Risk" />
                <ZAxis type="number" dataKey="esg" range={[80, 420]} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} formatter={(value, name) => name === "spend" ? formatCurrency(Number(value)) : value} />
                <Scatter data={suppliers} fill="#1d4ed8" />
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <Card className="border-slate-200 bg-white">
        <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div><CardTitle>Supplier lifecycle grid</CardTitle><CardDescription>Every row opens Vendor 360 with contracts, invoices, ESG, compliance, audits, and risk history.</CardDescription></div>
          <div className="flex gap-2"><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search supplier, category, region" className="w-72" /><Button variant="outline"><Filter className="h-4 w-4" /> Filters</Button></div>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader><TableRow><TableHead>Supplier</TableHead><TableHead>Segment</TableHead><TableHead>Spend</TableHead><TableHead>Risk</TableHead><TableHead>ESG</TableHead><TableHead>Onboarding</TableHead><TableHead>Owner</TableHead></TableRow></TableHeader>
            <TableBody>
              {rows.map((supplier) => (
                <TableRow key={supplier.id} className="cursor-pointer hover:bg-blue-50/50" onClick={() => router.push(`/vendors/${supplier.id}`)}>
                  <TableCell><p className="font-medium">{supplier.name}</p><p className="text-xs text-slate-500">{supplier.legal} - {supplier.region}</p></TableCell>
                  <TableCell><Badge variant="outline">{supplier.segment}</Badge></TableCell>
                  <TableCell>{formatCurrency(supplier.spend)}</TableCell>
                  <TableCell><RiskBadge value={supplier.risk} /></TableCell>
                  <TableCell><Progress value={supplier.esg} /></TableCell>
                  <TableCell>{supplier.onboarding}</TableCell>
                  <TableCell>{supplier.owner}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </PageFrame>
  );
}

export function Vendor360() {
  const params = useParams<{ id: string }>();
  const supplier = suppliers.find((item) => item.id === params.id) ?? suppliers[0];
  return (
    <PageFrame>
      <Hero eyebrow="Vendor 360" title={supplier.name} description={`${supplier.legal} - ${supplier.category} supplier in ${supplier.region}. Relationship owner: ${supplier.owner}.`} actions={["Launch review", "Create RFx", "Restrict awards"]} />
      <div className="grid gap-3 md:grid-cols-4">
        <Kpi label="Spend YTD" value={formatCurrency(supplier.spend)} note={`${supplier.concentration}% category concentration`} icon={CircleDollarSign} />
        <Kpi label="Composite risk" value={String(supplier.risk)} note="Financial, geo, cyber, sanctions" icon={ShieldAlert} tone="amber" />
        <Kpi label="ESG score" value={`${supplier.esg}%`} note="Carbon, diversity, governance" icon={Leaf} tone="green" />
        <Kpi label="Lifecycle" value={supplier.status} note={supplier.onboarding} icon={BadgeCheck} tone="gray" />
      </div>
      <Tabs defaultValue="contracts">
        <TabsList className="flex h-auto flex-wrap bg-white">
          {["contracts", "invoices", "esg", "performance", "communications", "compliance", "audits", "risk"].map((tab) => <TabsTrigger key={tab} value={tab} className="capitalize">{tab}</TabsTrigger>)}
        </TabsList>
        <TabsContent value="contracts"><VendorContracts supplier={supplier.name} /></TabsContent>
        <TabsContent value="invoices"><VendorInvoices supplier={supplier.name} /></TabsContent>
        <TabsContent value="esg"><VendorEsg supplier={supplier.name} /></TabsContent>
        <TabsContent value="performance"><VendorPerformance /></TabsContent>
        <TabsContent value="communications"><VendorComms /></TabsContent>
        <TabsContent value="compliance"><VendorCompliance /></TabsContent>
        <TabsContent value="audits"><VendorAudits /></TabsContent>
        <TabsContent value="risk"><VendorRiskHistory /></TabsContent>
      </Tabs>
    </PageFrame>
  );
}

function VendorContracts({ supplier }: { supplier: string }) {
  return <Card className="bg-white"><CardHeader><CardTitle>Contract portfolio</CardTitle><CardDescription>Clause exposure, renewals, obligations, and legal approvals for {supplier}.</CardDescription></CardHeader><CardContent className="grid gap-4 xl:grid-cols-[1fr_0.8fr]"><Table><TableHeader><TableRow><TableHead>Agreement</TableHead><TableHead>Value</TableHead><TableHead>Expiry</TableHead><TableHead>Risk</TableHead></TableRow></TableHeader><TableBody>{contractRows.map((row) => <TableRow key={row.id} onClick={() => toast.message(`${row.id} opened`)} className="cursor-pointer"><TableCell><p className="font-medium">{row.title}</p><p className="text-xs text-slate-500">{row.obligation}</p></TableCell><TableCell>{row.value}</TableCell><TableCell>{row.expiry}</TableCell><TableCell><RiskBadge value={row.risk} /></TableCell></TableRow>)}</TableBody></Table><WorkflowRail items={["Business owner", "Legal", "Privacy", "Finance", "Signature"]} /></CardContent></Card>;
}

function VendorInvoices({ supplier }: { supplier: string }) {
  return <Card className="bg-white"><CardHeader><CardTitle>Invoice intelligence</CardTitle><CardDescription>PO match, holds, credits, and payment behavior for {supplier}.</CardDescription></CardHeader><CardContent className="grid gap-4 xl:grid-cols-3">{[["INV-9041", "$1.8M", "3-way matched"], ["INV-9019", "$740K", "Quantity hold"], ["CR-119", "$82K", "SLA credit"]].map(([id, amount, state]) => <button key={id} onClick={() => toast.success(`${id} opened`)} className="rounded-lg border p-4 text-left"><p className="font-medium">{id}</p><p className="mt-2 text-2xl font-semibold">{amount}</p><p className="mt-1 text-sm text-slate-500">{state}</p></button>)}</CardContent></Card>;
}

function VendorEsg({ supplier }: { supplier: string }) {
  return <Card className="bg-white"><CardHeader><CardTitle>ESG evidence profile</CardTitle><CardDescription>Disclosure, audit, diversity, and carbon records for {supplier}.</CardDescription></CardHeader><CardContent className="h-80"><ResponsiveContainer width="100%" height="100%"><RadarChart data={[{ axis: "Carbon", score: 82 }, { axis: "Diversity", score: 76 }, { axis: "Labor", score: 91 }, { axis: "Ethics", score: 88 }, { axis: "Water", score: 69 }]}><PolarGrid /><PolarAngleAxis dataKey="axis" /><Radar dataKey="score" fill="#16a34a" fillOpacity={0.35} stroke="#16a34a" /></RadarChart></ResponsiveContainer></CardContent></Card>;
}

function VendorPerformance() {
  return <Card className="bg-white"><CardHeader><CardTitle>Performance control tower</CardTitle><CardDescription>Delivery, quality, responsiveness, and issue recovery.</CardDescription></CardHeader><CardContent className="h-80"><ResponsiveContainer width="100%" height="100%"><LineChart data={[{ m: "Jan", otif: 91, quality: 88 }, { m: "Feb", otif: 89, quality: 92 }, { m: "Mar", otif: 86, quality: 90 }, { m: "Apr", otif: 93, quality: 94 }, { m: "May", otif: 95, quality: 93 }]}><CartesianGrid stroke="#e2e8f0" /><XAxis dataKey="m" /><YAxis /><Tooltip /><Line dataKey="otif" stroke="#1d4ed8" strokeWidth={3} /><Line dataKey="quality" stroke="#16a34a" strokeWidth={3} /></LineChart></ResponsiveContainer></CardContent></Card>;
}

function VendorComms() {
  return <Card className="bg-white"><CardHeader><CardTitle>Communications and commitments</CardTitle><CardDescription>Threaded commercial, legal, and operational commitments.</CardDescription></CardHeader><CardContent className="space-y-3">{["QBR action: provide Tier-2 carbon evidence", "Legal: confirm data processing fallback clause", "Ops: weekly expedite calls until backlog clears"].map((item) => <button key={item} onClick={() => toast.message("Communication opened")} className="w-full rounded-lg border p-3 text-left hover:bg-slate-50">{item}</button>)}</CardContent></Card>;
}

function VendorCompliance() {
  return <Card className="bg-white"><CardHeader><CardTitle>Compliance document matrix</CardTitle><CardDescription>Certificates, attestations, policy exceptions, and holds.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-3">{["Insurance COI", "W-8BEN-E", "Modern slavery", "Cyber attestation", "Diversity certificate", "Export controls"].map((item, i) => <button key={item} onClick={() => toast.success(`${item} evidence opened`)} className="rounded-lg border p-4 text-left"><Badge variant={i === 2 ? "warning" : "success"}>{i === 2 ? "Refresh due" : "Current"}</Badge><p className="mt-3 font-medium">{item}</p></button>)}</CardContent></Card>;
}

function VendorAudits() {
  return <Card className="bg-white"><CardHeader><CardTitle>Audit history</CardTitle><CardDescription>Evidence-backed audits and remediation plans.</CardDescription></CardHeader><CardContent><WorkflowRail items={["Scope", "Evidence", "Field review", "CAPA", "Closed"]} /></CardContent></Card>;
}

function VendorRiskHistory() {
  return <Card className="bg-white"><CardHeader><CardTitle>Risk event history</CardTitle><CardDescription>Risk score drivers and governance decisions.</CardDescription></CardHeader><CardContent className="space-y-3">{["Sanctions provider fuzzy match cleared by legal", "Port strike exposure increased route dependency", "Cyber questionnaire exception approved for 60 days"].map((item) => <button key={item} className="w-full rounded-lg border-l-4 border-amber-400 bg-amber-50 p-3 text-left" onClick={() => toast.message("Risk event opened")}>{item}</button>)}</CardContent></Card>;
}

export function OnboardingWorkspace() {
  const [stage, setStage] = useState("KYC");
  return (
    <PageFrame>
      <Hero eyebrow="Supplier intake workflows" title="Supplier onboarding command lane" description="KYC, banking validation, sanctions screening, document workflows, and reviewer assignments in a routed approval experience." actions={["New intake", "Assign reviewers", "Run sanctions batch"]} />
      <div className="grid gap-4 xl:grid-cols-[0.75fr_1.25fr]">
        <Card className="bg-white"><CardHeader><CardTitle>Intake progress</CardTitle><CardDescription>Step workflow by control domain.</CardDescription></CardHeader><CardContent><WorkflowRail active={stage} onSelect={setStage} items={["Invite", "KYC", "Banking", "Sanctions", "Documents", "Approval"]} /></CardContent></Card>
        <Card className="bg-white"><CardHeader><CardTitle>{stage} workbench</CardTitle><CardDescription>Evidence extraction, review owner, and routing decision.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-3">{["Acme Industrial", "Evergreen Facilities", "Northwind Energy"].map((name, i) => <button key={name} onClick={() => toast.success(`${name} ${stage} task opened`)} className="rounded-lg border p-4 text-left"><Badge variant={i === 1 ? "warning" : "secondary"}>{i === 1 ? "Needs reviewer" : "In progress"}</Badge><p className="mt-3 font-medium">{name}</p><Progress value={84 - i * 18} className="mt-3" /></button>)}</CardContent></Card>
      </div>
      <Card className="bg-white"><CardHeader><CardTitle>Approval routing map</CardTitle><CardDescription>Risk-based route changes for banking, sanctions, and tax validation.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-4">{["Procurement owner", "Risk analyst", "Finance banking", "Legal compliance"].map((owner) => <button key={owner} onClick={() => toast.message(`${owner} queue opened`)} className="rounded-lg border p-4 text-left"><Users className="h-4 w-4 text-blue-700" /><p className="mt-3 font-medium">{owner}</p><p className="text-xs text-slate-500">SLA tracked</p></button>)}</CardContent></Card>
    </PageFrame>
  );
}

export function VerificationWorkspace() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <PageFrame>
      <Hero eyebrow="Compliance operations" title="Verification queue and fraud operations" description="SLA timers, AI extraction, fraud detection, reviewer queue, and escalation management for supplier evidence." actions={["Auto-assign", "Escalate high risk", "Export evidence"]} />
      <div className="grid gap-3 md:grid-cols-4"><Kpi label="SLA breaches" value="8" note="3 high-risk suppliers" icon={Timer} tone="amber" /><Kpi label="AI extraction" value="91%" note="Average field confidence" icon={Bot} /><Kpi label="Fraud holds" value="6" note="Bank and sanctions checks" icon={ShieldAlert} tone="amber" /><Kpi label="Reviewer load" value="74" note="Open queue items" icon={ClipboardCheck} tone="gray" /></div>
      <Card className="bg-white"><CardHeader><CardTitle>Reviewer queue</CardTitle><CardDescription>Different from onboarding: timed compliance case operations with fraud signals.</CardDescription></CardHeader><CardContent className="overflow-auto"><Table><TableHeader><TableRow><TableHead>Case</TableHead><TableHead>Supplier</TableHead><TableHead>Task</TableHead><TableHead>SLA</TableHead><TableHead>AI</TableHead><TableHead>Fraud</TableHead><TableHead>Reviewer</TableHead></TableRow></TableHeader><TableBody>{verificationQueue.map((row) => <TableRow key={row.id} className="cursor-pointer hover:bg-amber-50" onClick={() => setSelected(row.id)}><TableCell>{row.id}</TableCell><TableCell>{row.supplier}</TableCell><TableCell>{row.task}</TableCell><TableCell><Badge variant={row.sla.startsWith("00") ? "destructive" : "warning"}>{row.sla}</Badge></TableCell><TableCell>{Math.round(row.ai * 100)}%</TableCell><TableCell><RiskBadge value={row.fraud} /></TableCell><TableCell>{row.reviewer}</TableCell></TableRow>)}</TableBody></Table></CardContent></Card>
      <DetailSheet title={selected} description="AI extracted fields, fraud model rationale, escalation path, and reviewer action history." onClose={() => setSelected(null)} />
    </PageFrame>
  );
}

export function ContractsWorkspace() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <PageFrame>
      <Hero eyebrow="Contract lifecycle management" title="Contract command center" description="Clause AI review, renewals, obligations, version history, legal approvals, and commercial risk workflows." actions={["Launch renewal", "Open clause AI", "Export obligations"]} />
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="bg-white"><CardHeader><CardTitle>Clause comparison and renewal risk</CardTitle><CardDescription>AI compares fallback language against approved playbooks.</CardDescription></CardHeader><CardContent className="space-y-3">{contractRows.map((row) => <button key={row.id} onClick={() => setSelected(row.id)} className="w-full rounded-lg border p-4 text-left hover:bg-slate-50"><div className="flex justify-between"><p className="font-medium">{row.title}</p><RiskBadge value={row.risk} /></div><p className="mt-1 text-xs text-slate-500">{row.supplier} - {row.stage} - {row.value}</p><Progress value={row.risk === "Critical" ? 86 : row.risk === "High" ? 68 : 32} className="mt-3" /></button>)}</CardContent></Card>
        <Card className="bg-white"><CardHeader><CardTitle>Legal workflow timeline</CardTitle><CardDescription>Approval chain with policy gates.</CardDescription></CardHeader><CardContent><WorkflowRail items={["Procurement", "Legal", "Privacy", "Finance", "Executive", "Signature"]} /></CardContent></Card>
      </div>
      <Card className="bg-white"><CardHeader><CardTitle>Obligation register</CardTitle><CardDescription>Clickable controls linked to supplier performance and audit evidence.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-4">{contractRows.map((row) => <button key={row.obligation} onClick={() => toast.message(`${row.obligation} opened`)} className="rounded-lg border p-4 text-left"><FileCheck2 className="h-4 w-4 text-blue-700" /><p className="mt-3 font-medium">{row.obligation}</p><p className="text-xs text-slate-500">{row.id}</p></button>)}</CardContent></Card>
      <DetailSheet title={selected} description="Version history, redlines, fallback clause, legal approvers, and obligation impact." onClose={() => setSelected(null)} />
    </PageFrame>
  );
}

export function RfxWorkspace() {
  return (
    <PageFrame>
      <Hero eyebrow="Strategic sourcing operations" title="RFx command center" description="RFP, RFQ, auctions, vendor evaluations, bid comparisons, sourcing timelines, and award recommendations." actions={["Create RFP", "Launch auction", "Invite vendors"]} />
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-white"><CardHeader><CardTitle>Sourcing timeline</CardTitle><CardDescription>Event status with evaluation readiness.</CardDescription></CardHeader><CardContent className="space-y-3">{rfxEvents.map((event) => <button key={event.id} onClick={() => toast.success(`${event.id} event opened`)} className="w-full rounded-lg border p-4 text-left hover:bg-blue-50"><div className="flex justify-between"><p className="font-medium">{event.title}</p><Badge>{event.type}</Badge></div><p className="mt-1 text-xs text-slate-500">{event.status} - {event.vendors} vendors - due {event.due}</p><Progress value={event.score} className="mt-3" /></button>)}</CardContent></Card>
        <Card className="bg-white"><CardHeader><CardTitle>Bid comparison matrix</CardTitle><CardDescription>Commercial score, risk score, and savings opportunity.</CardDescription></CardHeader><CardContent className="h-80"><ResponsiveContainer width="100%" height="100%"><BarChart data={rfxEvents}><CartesianGrid stroke="#e2e8f0" /><XAxis dataKey="id" /><YAxis /><Tooltip /><Bar dataKey="score" fill="#1d4ed8" radius={[6, 6, 0, 0]} /><Bar dataKey="vendors" fill="#16a34a" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></CardContent></Card>
      </div>
      <Card className="bg-white"><CardHeader><CardTitle>Evaluation scorecards</CardTitle><CardDescription>Weighted scoring matrices by price, risk, ESG, delivery, and innovation.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-3">{suppliers.slice(0, 3).map((supplier) => <button key={supplier.id} onClick={() => toast.message(`${supplier.name} bid scorecard opened`)} className="rounded-lg border p-4 text-left"><p className="font-medium">{supplier.name}</p><div className="mt-3 grid gap-2 text-xs"><span>Commercial <Progress value={92 - supplier.risk / 2} /></span><span>Risk <Progress value={100 - supplier.risk} /></span><span>ESG <Progress value={supplier.esg} /></span></div></button>)}</CardContent></Card>
    </PageFrame>
  );
}

export function SpendWorkspace() {
  const [detail, setDetail] = useState<string | null>(null);
  return (
    <PageFrame>
      <Hero eyebrow="Procurement intelligence" title="Spend analytics studio" description="Category spend, supplier concentration, savings analytics, regional exposure, tail spend, heatmaps, bubbles, and Sankey-style flow." actions={["Export cube", "Find leakage", "Create savings case"]} />
      <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="bg-white"><CardHeader><CardTitle>Category spend bubble analytics</CardTitle><CardDescription>Bubble size reflects supplier count; position reflects spend and risk.</CardDescription></CardHeader><CardContent className="h-80"><ResponsiveContainer width="100%" height="100%"><ScatterChart onClick={(event) => { const payload = (event as { activePayload?: Array<{ payload?: { name?: string } }> } | undefined)?.activePayload?.[0]?.payload; if (payload?.name) setDetail(payload.name); }}><CartesianGrid stroke="#e2e8f0" /><XAxis type="number" dataKey="spend" name="Spend" /><YAxis type="number" dataKey="risk" name="Risk" /><ZAxis type="number" dataKey="suppliers" range={[80, 500]} /><Tooltip /><Scatter data={categories} fill="#1d4ed8" /></ScatterChart></ResponsiveContainer></CardContent></Card>
        <Card className="bg-white"><CardHeader><CardTitle>Sankey-style spend flow</CardTitle><CardDescription>Region to category to supplier concentration.</CardDescription></CardHeader><CardContent className="space-y-3">{["NA -> Manufacturing -> Acme Industrial $68.4M", "EMEA -> Logistics -> Helio Logistics $51.2M", "APAC -> Semiconductors -> Quantum Chipworks $76.6M", "Global -> Tail spend -> 642 suppliers $29.4M"].map((flow, i) => <button key={flow} onClick={() => setDetail(flow)} className="grid w-full grid-cols-[1fr_auto] items-center rounded-lg border p-3 text-left hover:bg-slate-50"><span>{flow}</span><span className={cn("h-3 rounded-full", i === 2 ? "w-32 bg-amber-400" : "w-20 bg-blue-600")} /></button>)}</CardContent></Card>
      </div>
      <Card className="bg-white"><CardHeader><CardTitle>Savings trend and tail spend control</CardTitle><CardDescription>Managed spend, tail spend, and realized savings.</CardDescription></CardHeader><CardContent className="h-80"><ResponsiveContainer width="100%" height="100%"><AreaChart data={spendByMonth}><CartesianGrid stroke="#e2e8f0" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Area dataKey="managed" stroke="#1d4ed8" fill="#1d4ed833" /><Area dataKey="tail" stroke="#f59e0b" fill="#f59e0b33" /><Line dataKey="savings" stroke="#16a34a" strokeWidth={3} /></AreaChart></ResponsiveContainer></CardContent></Card>
      <DetailSheet title={detail} description="Spend cube drilldown with GL accounts, cost centers, contracts, suppliers, leakage, and savings events." onClose={() => setDetail(null)} />
    </PageFrame>
  );
}

export function RiskWorkspace() {
  const [scenario, setScenario] = useState<string | null>(null);
  return (
    <PageFrame>
      <Hero eyebrow="Supplier risk governance" title="Risk intelligence and dependency network" description="Financial risk, geographic exposure, sanctions, cyber risk, operational dependency, maps, networks, and simulations." actions={["Run simulation", "Escalate supplier", "Export risk pack"]} />
      <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="bg-white"><CardHeader><CardTitle>Supplier dependency network</CardTitle><CardDescription>Operational dependency intensity by category.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-2">{suppliers.map((supplier) => <button key={supplier.id} onClick={() => setScenario(supplier.name)} className={cn("rounded-lg border p-4 text-left hover:bg-amber-50", supplier.risk > 65 && "border-amber-300 bg-amber-50")}><Network className="h-4 w-4 text-amber-700" /><p className="mt-3 font-medium">{supplier.name}</p><p className="text-xs text-slate-500">{supplier.category} - {supplier.region}</p><Progress value={supplier.risk} className="mt-3" /></button>)}</CardContent></Card>
        <Card className="bg-white"><CardHeader><CardTitle>Risk simulation</CardTitle><CardDescription>What-if impact of sanctions, route disruption, cyber event, or supplier failure.</CardDescription></CardHeader><CardContent className="space-y-3">{["Port closure in APAC", "Energy price shock in EMEA", "Cyber incident at logistics provider", "Sanctions expansion in tier-2 chain"].map((item) => <button key={item} onClick={() => setScenario(item)} className="w-full rounded-lg border p-4 text-left hover:bg-slate-50"><div className="flex justify-between"><p className="font-medium">{item}</p><Badge variant="warning">Simulate</Badge></div><p className="text-xs text-slate-500">Calculates spend at risk, alternate capacity, and contract remedies.</p></button>)}</CardContent></Card>
      </div>
      <Card className="bg-white"><CardHeader><CardTitle>Exposure heatmap</CardTitle><CardDescription>Financial, geographic, sanctions, cyber, and operational scores.</CardDescription></CardHeader><CardContent className="grid gap-2 md:grid-cols-5">{["Financial", "Geo", "Sanctions", "Cyber", "Operational"].map((axis, x) => suppliers.slice(0, 5).map((supplier, y) => <button key={`${axis}-${supplier.id}`} onClick={() => setScenario(`${supplier.name} ${axis}`)} className={cn("rounded-md p-3 text-xs", (supplier.risk + x * 7 + y * 3) % 100 > 65 ? "bg-amber-200 text-amber-950" : "bg-blue-50 text-blue-900")}>{axis}<br />{supplier.name.split(" ")[0]}</button>))}</CardContent></Card>
      <DetailSheet title={scenario} description="Scenario impact includes spend exposure, alternate suppliers, legal remedies, cyber controls, and executive recommendation." onClose={() => setScenario(null)} />
    </PageFrame>
  );
}

export function ComplianceWorkspace() {
  const [detail, setDetail] = useState<string | null>(null);
  return (
    <PageFrame>
      <Hero eyebrow="ESG governance" title="Compliance and ESG control center" description="ESG scoring, diversity certifications, carbon disclosures, audits, scorecards, sustainability trends, and governance timelines." actions={["Request disclosures", "Schedule audit", "Export ESG pack"]} />
      <div className="grid gap-3 md:grid-cols-4"><Kpi label="ESG health" value="86%" note="Weighted strategic supplier score" icon={Leaf} tone="green" /><Kpi label="Diversity certified" value="41%" note="Addressable spend coverage" icon={BadgeCheck} /><Kpi label="Carbon gaps" value="18" note="Tier-2 evidence missing" icon={Globe2} tone="amber" /><Kpi label="Open audits" value="22" note="7 corrective actions due" icon={ClipboardCheck} tone="gray" /></div>
      <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="bg-white"><CardHeader><CardTitle>ESG scorecards</CardTitle><CardDescription>Environment, social, and governance comparison.</CardDescription></CardHeader><CardContent className="h-80"><ResponsiveContainer width="100%" height="100%"><BarChart data={esgScorecards}><CartesianGrid stroke="#e2e8f0" /><XAxis dataKey="supplier" /><YAxis /><Tooltip /><Bar dataKey="environment" fill="#16a34a" /><Bar dataKey="social" fill="#1d4ed8" /><Bar dataKey="governance" fill="#64748b" /></BarChart></ResponsiveContainer></CardContent></Card>
        <Card className="bg-white"><CardHeader><CardTitle>Sustainability trend</CardTitle><CardDescription>Carbon disclosure completion and audit closure.</CardDescription></CardHeader><CardContent className="h-80"><ResponsiveContainer width="100%" height="100%"><LineChart data={[{ m: "Jan", carbon: 68, audit: 74 }, { m: "Feb", carbon: 72, audit: 78 }, { m: "Mar", carbon: 76, audit: 79 }, { m: "Apr", carbon: 81, audit: 83 }, { m: "May", carbon: 86, audit: 88 }]}><CartesianGrid stroke="#e2e8f0" /><XAxis dataKey="m" /><YAxis /><Tooltip /><Line dataKey="carbon" stroke="#16a34a" strokeWidth={3} /><Line dataKey="audit" stroke="#1d4ed8" strokeWidth={3} /></LineChart></ResponsiveContainer></CardContent></Card>
      </div>
      <Card className="bg-white"><CardHeader><CardTitle>Audit timeline and certifications</CardTitle><CardDescription>Clickable evidence workflows for sustainability and policy obligations.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-4">{["Modern slavery refresh", "Diversity certificate", "Scope 3 disclosure", "Conflict minerals", "Cyber attestation", "Human rights audit", "Waste diversion", "Ethics hotline"].map((item, i) => <button key={item} onClick={() => setDetail(item)} className="rounded-lg border p-4 text-left hover:bg-emerald-50"><Badge variant={i % 3 === 0 ? "warning" : "success"}>{i % 3 === 0 ? "Due" : "Current"}</Badge><p className="mt-3 font-medium">{item}</p></button>)}</CardContent></Card>
      <DetailSheet title={detail} description="Evidence packet with disclosure owner, supplier attestations, audit trail, corrective actions, and export-ready ESG proof." onClose={() => setDetail(null)} />
    </PageFrame>
  );
}

function WorkflowRail({ items, active, onSelect }: { items: string[]; active?: string; onSelect?: (item: string) => void }) {
  return <div className="space-y-3">{items.map((item, index) => <button key={item} type="button" onClick={() => onSelect?.(item)} className={cn("flex w-full items-center gap-3 rounded-lg border p-3 text-left", active === item || (!active && index < 3) ? "border-blue-200 bg-blue-50" : "bg-white hover:bg-slate-50")}><span className={cn("grid h-7 w-7 place-items-center rounded-full text-xs", active === item || (!active && index < 3) ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600")}>{index + 1}</span><div><p className="font-medium">{item}</p><p className="text-xs text-slate-500">{index < 3 ? "Complete or active" : "Awaiting gate"}</p></div></button>)}</div>;
}

function DetailSheet({ title, description, onClose }: { title: string | null; description?: string; onClose: () => void }) {
  return (
    <Sheet open={!!title} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description ?? "Procurement drilldown with workflow actions, evidence, analytics, owners, and audit trail."}</SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-3">
          {["Open owner task", "Attach evidence", "Route approval", "Export packet"].map((action) => <Button key={action} variant="outline" className="w-full justify-start" onClick={() => toast.success(`${action} queued`)}>{action}</Button>)}
        </div>
      </SheetContent>
    </Sheet>
  );
}
