import { aiWorkflowAlerts, aiWorkflowTasks } from "@/data/ai-workflows";
import { mockDelay } from "@/services/mock-delay";
import type { AiWorkflowAlert, AiWorkflowTask } from "@/types";

export async function fetchAiWorkflowData() {
  await mockDelay(380);
  return {
    tasks: structuredClone(aiWorkflowTasks) as AiWorkflowTask[],
    alerts: structuredClone(aiWorkflowAlerts) as AiWorkflowAlert[],
  };
}

export async function patchAiWorkflowTaskStatus(id: string, status: AiWorkflowTask["status"]) {
  await mockDelay(280);
  return { id, status };
}

export async function dismissAiWorkflowAlert(id: string) {
  await mockDelay(240);
  return { id };
}
