"use client";

import * as React from "react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAppDataStore } from "@/stores/app-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockDelay } from "@/services/mock-delay";

const schema = z.object({
  name: z.string().min(2),
  legalName: z.string().min(2),
  country: z.string().min(2),
  category: z.string().min(2),
  taxId: z.string().min(3),
  status: z.enum(["draft", "onboarding", "verification", "active", "suspended", "offboarded"]),
  segment: z.enum(["strategic", "preferred", "standard", "watchlist"]),
});

type FormValues = z.infer<typeof schema>;

export default function VendorEditPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const updateVendor = useAppDataStore((s) => s.updateVendor);
  const vendors = useAppDataStore((s) => s.vendors);
  const vendor = vendors.find((v) => v.id === params.id);
  if (!vendor) notFound();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: vendor.name,
      legalName: vendor.legalName,
      country: vendor.country,
      category: vendor.category,
      taxId: vendor.taxId,
      status: vendor.status,
      segment: vendor.segment,
    },
  });

  const onSubmit = async (values: FormValues) => {
    await mockDelay(600);
    updateVendor(vendor.id, values);
    toast.success("Vendor profile updated (simulated)");
    router.push(`/vendors/${vendor.id}`);
  };

  return (
    <ProtectedRoute permission="vendors.edit">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="text-sm text-muted-foreground">
          <Link href={`/vendors/${vendor.id}`} className="hover:text-foreground">
            ← Back to vendor 360
          </Link>
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Edit vendor</h1>
          <p className="text-sm text-muted-foreground">{vendor.name}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Core profile</CardTitle>
            <CardDescription>Changes sync to directory, risk, and contract linking (simulated).</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="legalName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Legal name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="taxId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tax ID</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lifecycle status</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {(["draft", "onboarding", "verification", "active", "suspended", "offboarded"] as const).map((s) => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="segment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Segment</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {(["strategic", "preferred", "standard", "watchlist"] as const).map((s) => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Saving…" : "Save changes"}
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href={`/vendors/${vendor.id}`}>Cancel</Link>
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
