"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { MapPin } from "lucide-react";

const projects = [
  { key: "project1", beforeSrc: "/images/before-1.webp", afterSrc: "/images/after-1.webp" },
  { key: "project2", beforeSrc: "/images/before-2.webp", afterSrc: "/images/after-2.webp" },
  { key: "project3", beforeSrc: "/images/before-3.webp", afterSrc: "/images/after-3.webp" },
  { key: "project4", beforeSrc: "/images/before-4.webp", afterSrc: "/images/after-4.webp" },
];

export function BeforeAfterGallery() {
  const t = useTranslations("gallery");
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="gallery" className="section-padding relative overflow-hidden bg-[#0a1f0d]">
      {/* Rich dark forest background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f0d] via-[#0d2a12] to-[#0a1a0e]" />
      {/* Organic dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      {/* Glowing accent blob */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-primary/[0.08] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-80 h-80 rounded-full bg-gold/[0.06] blur-[80px] pointer-events-none" />

      <div className="container-site relative z-10">
        <SectionHeading
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Main Slider */}
          <ScrollReveal className="lg:col-span-3">
            <BeforeAfterSlider
              beforeSrc={projects[activeIndex].beforeSrc}
              afterSrc={projects[activeIndex].afterSrc}
              beforeAlt={`${t(`projects.${projects[activeIndex].key}.title`)} - Before`}
              afterAlt={`${t(`projects.${projects[activeIndex].key}.title`)} - After`}
              beforeLabel={t("before")}
              afterLabel={t("after")}
            />
            {/* Active project info */}
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold font-[family-name:var(--font-playfair)] text-white">
                  {t(`projects.${projects[activeIndex].key}.title`)}
                </h3>
                <p className="text-sm text-white/60 flex items-center gap-1 mt-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {t(`projects.${projects[activeIndex].key}.location`)}
                </p>
              </div>
              <span className="text-sm text-white/50">
                {activeIndex + 1} / {projects.length}
              </span>
            </div>
          </ScrollReveal>

          {/* Thumbnail Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {projects.map((project, index) => (
              <ScrollReveal key={project.key} delay={index * 0.1}>
                <button
                  onClick={() => setActiveIndex(index)}
                  className={`relative rounded-xl overflow-hidden aspect-[4/3] w-full group transition-all duration-300 ${
                    index === activeIndex
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-[#0a1f0d] shadow-lg"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={project.afterSrc}
                    alt={t(`projects.${project.key}.title`)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-xs font-medium truncate">
                      {t(`projects.${project.key}.title`)}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
