"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockDelay } from "@/services/mock-delay";

const schema = z.object({
  company: z.string().min(2),
  email: z.string().email(),
  country: z.string().min(2),
});

type FormValues = z.infer<typeof schema>;

export default function PublicApplyPage() {
  const router = useRouter();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { company: "", email: "", country: "" },
  });

  const onSubmit = async () => {
    await mockDelay(700);
    toast.success("Application received — reference APP-90821 (simulated)");
    router.push("/public/onboard");
  };

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 py-12">
      <div className="text-center text-sm text-muted-foreground">
        <Link href="/public/onboard" className="text-primary hover:underline">
          ← Back to public assistant
        </Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Apply to become a vendor</CardTitle>
          <CardDescription>Pre-qualification intake — no tenant access until approved.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Legal company name</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                    <FormLabel>Work email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>HQ country</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button className="w-full" type="submit" disabled={form.formState.isSubmitting}>
                Submit application
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
