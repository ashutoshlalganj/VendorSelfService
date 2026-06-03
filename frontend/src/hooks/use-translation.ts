"use client";

import { useLocaleStore } from "@/stores/locale-store";
import { translate } from "@/i18n/messages";

export function useTranslation() {
  const locale = useLocaleStore((s) => s.locale);
  const t = (path: string) => translate(locale, path);
  return { t, locale, dir: locale === "ar" ? "rtl" : "ltr" };
}
