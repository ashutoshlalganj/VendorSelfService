"use client";

import { AiWorkflowHub } from "@/modules/ai-workflows/ai-workflow-hub";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function AiWorkflowPage() {
  return (
    <ProtectedRoute permission="ai.workflows.view">
      <AiWorkflowHub />
    </ProtectedRoute>
  );
}
