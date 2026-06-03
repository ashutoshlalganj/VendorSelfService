"use client";

import * as React from "react";
import Link from "next/link";
import { Bot, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockDelay } from "@/services/mock-delay";
import { toast } from "sonner";

type Msg = { role: "user" | "assistant"; text: string };

const seed: Msg[] = [
  {
    role: "assistant",
    text: "Hi — I can help you check RFx status, invoice status, or start a vendor onboarding pre-qualification.",
  },
];

export default function PublicOnboardPage() {
  const [messages, setMessages] = React.useState<Msg[]>(seed);
  const [input, setInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setBusy(true);
    await mockDelay(650);
    setBusy(false);
    setMessages((m) => [
      ...m,
      {
        role: "assistant",
        text: "Thanks — I captured your intent. In production this bot would authenticate you via OTP and route to the correct workflow. Try the RFx and invoice status checkers below.",
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-10">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight">Vendor onboarding assistant</h1>
          <p className="text-sm text-muted-foreground">
            Public, OTP-ready experience for suppliers exploring partnership with Acme Global Procurement.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <Button asChild variant="outline">
              <Link href="/public/rfx-status">RFx status check</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/public/invoice-status">Invoice status check</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/public/apply">Apply as vendor</Link>
            </Button>
            <Button asChild>
              <Link href="/login">Client sign-in</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <Card className="border-primary/15 shadow-md">
            <CardHeader className="flex flex-row items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-base">Conversational concierge</CardTitle>
                <CardDescription>Simulated natural language interface</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <ScrollArea className="h-72 rounded-md border bg-muted/20 p-3">
                <div className="space-y-3">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={
                        m.role === "user"
                          ? "ms-auto max-w-[85%] rounded-2xl bg-primary px-3 py-2 text-sm text-primary-foreground"
                          : "me-auto max-w-[85%] rounded-2xl border bg-card px-3 py-2 text-sm text-muted-foreground"
                      }
                    >
                      {m.text}
                    </div>
                  ))}
                  {busy ? <p className="text-xs text-muted-foreground">Assistant is typing…</p> : null}
                </div>
              </ScrollArea>
              <div className="flex gap-2">
                <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about onboarding…" />
                <Button type="button" onClick={send} disabled={busy}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">OTP-gated flows</CardTitle>
              <CardDescription>Demonstration stub — no SMS sent.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>Enter a work email to receive a one-time code before viewing sensitive procurement artifacts.</p>
              <Input placeholder="you@supplier.com" />
              <Button className="w-full" variant="secondary" onClick={() => toast.success("OTP simulated: 482193")}>
                Send OTP
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
