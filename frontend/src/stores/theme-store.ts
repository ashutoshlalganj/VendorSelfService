import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { STORAGE } from "@/constants/storage-keys";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeState {
  theme: ThemeMode;
  resolved: "light" | "dark";
  setTheme: (t: ThemeMode) => void;
  setResolved: (r: "light" | "dark") => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",
      resolved: "light",
      setTheme: (theme) => set({ theme }),
      setResolved: (resolved) => set({ resolved }),
    }),
    {
      name: STORAGE.theme,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ theme: s.theme }),
    },
  ),
);
