import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { STORAGE } from "@/constants/storage-keys";

export type LocaleCode = "en" | "ar";

interface LocaleState {
  locale: LocaleCode;
  setLocale: (l: LocaleCode) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: "en",
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: STORAGE.locale,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
