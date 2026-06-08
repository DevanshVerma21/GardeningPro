"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"} max-w-3xl ${align === "center" ? "mx-auto" : ""}`}
    >
      {badge && (
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full ${
            light
              ? "bg-white/10 text-white/80"
              : "bg-primary/10 text-primary"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight font-[family-name:var(--font-playfair)] ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-muted-foreground"}`}
        >
          {description}
        </p>
      )}
      {/* Decorative Line */}
      <div
        className={`mt-6 flex gap-1.5 ${align === "center" ? "justify-center" : "justify-start"}`}
      >
        <span className={`block w-8 h-1 rounded-full ${light ? "bg-white/30" : "bg-primary/30"}`} />
        <span className={`block w-16 h-1 rounded-full ${light ? "bg-white" : "bg-primary"}`} />
        <span className={`block w-8 h-1 rounded-full ${light ? "bg-white/30" : "bg-primary/30"}`} />
      </div>
    </motion.div>
  );
}
