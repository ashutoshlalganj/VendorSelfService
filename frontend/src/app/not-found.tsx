import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="rounded-full border bg-muted/50 p-6">
        <FileQuestion className="h-10 w-10 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          The route does not exist or was moved. Use the command center to continue your workflow.
        </p>
      </div>
      <Button asChild>
        <Link href="/dashboard">Back to command center</Link>
      </Button>
    </div>
  );
}
