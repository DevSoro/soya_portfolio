"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const next = locale === "ko" ? "en" : "ko";
    router.replace(pathname, { locale: next });
  };

  return (
    <button
      onClick={toggleLocale}
      className="relative flex items-center gap-2 px-3 py-1.5 rounded-full border border-green/20 text-sm font-medium text-text-primary hover:border-green/40 transition-colors"
    >
      <span
        className={
          locale === "ko" ? "text-green font-bold" : "text-text-secondary"
        }
      >
        KO
      </span>
      <span className="text-brown-lighter">/</span>
      <span
        className={
          locale === "en" ? "text-green font-bold" : "text-text-secondary"
        }
      >
        EN
      </span>
    </button>
  );
}
