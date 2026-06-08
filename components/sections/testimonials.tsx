"use client";

import { useTranslations } from "next-intl";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

export function Testimonials() {
  const t = useTranslations("testimonials");

  // Get testimonials array from translations
  const testimonials = [0, 1, 2, 3, 4].map((i) => ({
    name: t(`items.${i}.name`),
    location: t(`items.${i}.location`),
    rating: 5,
    text: t(`items.${i}.text`),
  }));

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      {/* Warm gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-primary/[0.02] to-gold/[0.04]" />
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      {/* Decorative star accents */}
      <svg className="absolute top-12 left-12 w-24 h-24 text-gold/10 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      <svg className="absolute bottom-16 right-16 w-16 h-16 text-primary/[0.06] pointer-events-none rotate-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      {/* Blurred accent blobs */}
      <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-gold/[0.04] blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-primary/[0.04] blur-[60px] pointer-events-none" />

      <div className="container-site relative z-10">
        <SectionHeading
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <ScrollReveal>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="h-full border-border/50 bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 rounded-2xl">
                    <CardContent className="p-6 md:p-8 flex flex-col h-full">
                      {/* Quote Icon */}
                      <Quote className="h-8 w-8 text-primary/20 mb-4" />

                      {/* Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 text-gold fill-gold"
                          />
                        ))}
                      </div>

                      {/* Text */}
                      <p className="text-sm leading-relaxed text-muted-foreground flex-1 mb-6">
                        &ldquo;{testimonial.text}&rdquo;
                      </p>

                      {/* Author */}
                      <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                        {/* Avatar circle with initials */}
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                          {testimonial.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.location}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="static translate-y-0 border-primary/20 hover:bg-primary hover:text-primary-foreground" />
              <CarouselNext className="static translate-y-0 border-primary/20 hover:bg-primary hover:text-primary-foreground" />
            </div>
          </Carousel>
        </ScrollReveal>
      </div>
    </section>
  );
}
