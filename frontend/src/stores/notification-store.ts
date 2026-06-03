import { create } from "zustand";
import type { NotificationItem } from "@/types";
import { seedNotifications } from "@/data/notifications";

interface NotificationState {
  items: NotificationItem[];
  markRead: (id: string) => void;
  markAllRead: () => void;
  add: (n: Omit<NotificationItem, "read">) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  items: seedNotifications,
  markRead: (id) =>
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, read: true } : i)),
    })),
  markAllRead: () =>
    set((s) => ({
      items: s.items.map((i) => ({ ...i, read: true })),
    })),
  add: (n) =>
    set((s) => ({
      items: [{ ...n, read: false, id: `n-${Date.now()}` }, ...s.items],
    })),
}));
