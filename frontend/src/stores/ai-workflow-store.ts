import { create } from "zustand";
import { fetchAiWorkflowData, patchAiWorkflowTaskStatus, dismissAiWorkflowAlert } from "@/services/ai-workflow-service";
import type { AiWorkflowAlert, AiWorkflowTask } from "@/types";

interface AiWorkflowState {
  tasks: AiWorkflowTask[];
  alerts: AiWorkflowAlert[];
  status: "idle" | "loading" | "ready" | "error";
  loadWorkflows: () => Promise<void>;
  updateTaskStatus: (id: string, status: AiWorkflowTask["status"]) => Promise<void>;
  dismissAlert: (id: string) => Promise<void>;
}

export const useAiWorkflowStore = create<AiWorkflowState>((set) => ({
  tasks: [],
  alerts: [],
  status: "idle",
  loadWorkflows: async () => {
    set({ status: "loading" });
    try {
      const data = await fetchAiWorkflowData();
      set({ tasks: data.tasks, alerts: data.alerts, status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },
  updateTaskStatus: async (id, status) => {
    try {
      await patchAiWorkflowTaskStatus(id, status);
      set((state) => ({
        tasks: state.tasks.map((task) => (task.id === id ? { ...task, status } : task)),
      }));
    } catch {
      set({ status: "error" });
    }
  },
  dismissAlert: async (id) => {
    try {
      await dismissAiWorkflowAlert(id);
      set((state) => ({ alerts: state.alerts.filter((alert) => alert.id !== id) }));
    } catch {
      set({ status: "error" });
    }
  },
}));
