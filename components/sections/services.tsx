"use client";

import { useTranslations } from "next-intl";
import {
  Scissors,
  Flower2,
  TreePine,
  Leaf,
  Footprints,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

const services = [
  { key: "lawn", icon: Leaf, image: "/images/service-lawn.webp" },
  { key: "flowerBed", icon: Flower2, image: "/images/service-flowerbed.webp" },
  { key: "shrubs", icon: Scissors, image: "/images/service-hedges.webp" },
  { key: "cleanup", icon: TreePine, image: "/images/service-cleanup.webp" },
  { key: "paver", icon: Footprints, image: "/images/service-paver.webp" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number],
    },
  }),
};

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="section-padding relative overflow-hidden bg-[#e2eae2]">
      {/* Rich Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-[#e2eae2] to-gold/[0.03]" />
      {/* Decorative leaf pattern (top-right) */}
      <svg className="absolute top-0 right-0 w-96 h-96 text-primary/[0.04] pointer-events-none" viewBox="0 0 200 200" fill="currentColor">
        <path d="M100 0C60 20 20 60 0 100c20-20 60-40 100-40s80 20 100 40C180 60 140 20 100 0z" />
        <path d="M100 40C70 55 40 80 25 100c15-10 45-25 75-25s60 15 75 25C160 80 130 55 100 40z" opacity="0.5" />
      </svg>
      {/* Decorative circle blob (bottom-left) */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-gradient-to-tr from-primary/[0.06] to-transparent blur-3xl pointer-events-none" />
      {/* Topographic lines */}
      <svg className="absolute bottom-0 left-0 w-full h-48 text-primary/[0.03] pointer-events-none" preserveAspectRatio="none" viewBox="0 0 1200 200">
        <path d="M0 100 Q300 50 600 100 T1200 100" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 130 Q300 80 600 130 T1200 130" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M0 160 Q300 110 600 160 T1200 160" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      <div className="container-site relative z-10">
        <SectionHeading
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.key}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={cardVariants}
              >
                <div className="group relative overflow-hidden border border-border/40 bg-white rounded-2xl h-full shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-500">
                  {/* Image Header */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={t(`items.${service.key}.title`)}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {/* Floating icon badge */}
                    <div className="absolute bottom-4 left-4 flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-500">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 font-[family-name:var(--font-playfair)] group-hover:text-primary transition-colors duration-300">
                      {t(`items.${service.key}.title`)}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {t(`items.${service.key}.description`)}
                    </p>
                    {/* Animated accent line */}
                    <div className="mt-5 h-0.5 w-0 group-hover:w-16 bg-gradient-to-r from-primary to-gold transition-all duration-700 rounded-full" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
