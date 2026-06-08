"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  const t = useTranslations("hero");

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { value: t("stats.years"), label: t("stats.yearsLabel") },
    { value: t("stats.projects"), label: t("stats.projectsLabel") },
    { value: t("stats.rating"), label: t("stats.ratingLabel"), icon: true },
    { value: t("stats.clients"), label: t("stats.clientsLabel") },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.webp"
          alt="Beautiful landscaped garden"
          fill
          className="object-cover"
          priority
          quality={90}
          sizes="100vw"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Floating Leaf Particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white/10 z-10 pointer-events-none"
          initial={{
            x: `${20 + i * 15}%`,
            y: `${10 + i * 18}%`,
            rotate: 0,
            scale: 0.5 + i * 0.15,
          }}
          animate={{
            y: [
              `${10 + i * 18}%`,
              `${5 + i * 18}%`,
              `${15 + i * 18}%`,
              `${10 + i * 18}%`,
            ],
            rotate: [0, 15, -10, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
          </svg>
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-20 container-site px-4 md:px-6 lg:px-8 pt-24 pb-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/90 text-xs font-medium uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              {t("badge")}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] font-[family-name:var(--font-playfair)]"
          >
            {t("titleLine1")}{" "}
            <span className="text-gold-gradient">{t("titleHighlight")}</span>
            <br />
            {t("titleLine2")}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl"
          >
            {t("description")}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#contact")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-13 px-8 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all group"
            >
              {t("ctaPrimary")}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#gallery")}
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 rounded-xl h-13 px-8 text-base font-semibold transition-all"
            >
              {t("ctaSecondary")}
            </Button>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-16 md:mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                className="flex flex-col items-center md:items-start text-center md:text-left bg-white/5 backdrop-blur-sm rounded-xl px-5 py-4 border border-white/10"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-playfair)]">
                    {stat.value}
                  </span>
                  {stat.icon && (
                    <Star className="h-5 w-5 text-gold fill-gold" />
                  )}
                </div>
                <span className="text-xs text-white/50 mt-1 uppercase tracking-wider font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Smooth Bottom Transition — dark gradient to enhance contrast */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none" />

      {/* Organic wave divider */}
      <svg className="absolute -bottom-1 left-0 w-full z-10 text-[#e2eae2]" viewBox="0 0 1440 80" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 40 C360 80 720 0 1080 40 S1440 60 1440 40 L1440 80 L0 80 Z" />
      </svg>
    </section>
  );
}
