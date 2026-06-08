"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Search, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

// Placeholder served areas — client will provide real data later
const SERVED_POSTAL_PREFIXES = [
  "H1", "H2", "H3", "H4", "H7", "H8", "H9", // Montreal area
  "J4", "J5", "J6", "J7",                      // South Shore / Laval / Laurentides
  "G1", "G2",                                    // Quebec City
  "K1", "K2",                                    // Ottawa area
];

type CheckResult = "idle" | "checking" | "served" | "not-served";

export function ServiceAreaChecker() {
  const t = useTranslations("serviceArea");
  const [postalCode, setPostalCode] = useState("");
  const [result, setResult] = useState<CheckResult>("idle");

  const checkArea = async () => {
    if (!postalCode.trim() || postalCode.trim().length < 3) return;

    setResult("checking");
    // Simulate API check delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const prefix = postalCode.trim().toUpperCase().replace(/\s/g, "").slice(0, 2);
    const isServed = SERVED_POSTAL_PREFIXES.includes(prefix);
    setResult(isServed ? "served" : "not-served");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") checkArea();
  };

  const reset = () => {
    setPostalCode("");
    setResult("idle");
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      {/* Background — warm gradient with texture */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.06] via-primary/[0.02] to-gold/[0.04]" />
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      {/* Decorative map pin SVGs */}
      <svg className="absolute top-8 right-12 w-20 h-20 text-primary/[0.06] pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
      </svg>
      <svg className="absolute bottom-8 left-16 w-14 h-14 text-gold/[0.06] pointer-events-none rotate-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
      </svg>

      <div className="container-site relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6"
            >
              <MapPin className="h-7 w-7" />
            </motion.div>

            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] mb-3">
              {t("title")}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base mb-8 max-w-lg mx-auto">
              {t("description")}
            </p>

            {/* Search Input */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={postalCode}
                  onChange={(e) => {
                    setPostalCode(e.target.value.toUpperCase());
                    if (result !== "idle") setResult("idle");
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={t("placeholder")}
                  maxLength={7}
                  className="pl-10 rounded-xl h-12 border-border/50 focus:border-primary text-base"
                />
              </div>
              <Button
                onClick={checkArea}
                disabled={result === "checking" || postalCode.trim().length < 3}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-12 px-8 font-semibold shadow-md shadow-primary/20 transition-all"
              >
                {result === "checking" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  t("button")
                )}
              </Button>
            </div>

            {/* Result */}
            <AnimatePresence mode="wait">
              {result === "served" && (
                <motion.div
                  key="served"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary/10 text-primary font-medium text-sm"
                >
                  <CheckCircle className="h-5 w-5" />
                  {t("served")}
                </motion.div>
              )}
              {result === "not-served" && (
                <motion.div
                  key="not-served"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 flex flex-col items-center gap-3"
                >
                  <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-destructive/10 text-destructive font-medium text-sm">
                    <XCircle className="h-5 w-5" />
                    {t("notServed")}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {t("notServedHint")}
                  </p>
                  <button onClick={reset} className="text-xs text-primary hover:underline">
                    {t("tryAnother")}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
