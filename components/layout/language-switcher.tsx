"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  scrolled?: boolean;
}

export function LanguageSwitcher({ scrolled = true }: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = () => {
    const nextLocale = locale === "fr" ? "en" : "fr";
    const segments = pathname.split("/");
    if (routing.locales.includes(segments[1] as "fr" | "en")) {
      segments[1] = nextLocale;
    }
    router.push(segments.join("/"));
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={switchLocale}
      className={`gap-1.5 text-sm font-medium transition-colors duration-500 ${
        scrolled
          ? "hover:bg-primary/10"
          : "text-white/90 hover:text-white hover:bg-white/10"
      }`}
      aria-label={`Switch to ${locale === "fr" ? "English" : "Français"}`}
    >
      <Globe className="h-4 w-4" />
      {locale === "fr" ? "EN" : "FR"}
    </Button>
  );
}
