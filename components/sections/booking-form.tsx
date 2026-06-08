"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

const serviceKeys = ["lawn", "flowerBed", "shrubs", "cleanup", "paver"] as const;

export function BookingForm() {
  const t = useTranslations("booking");
  const tFooter = useTranslations("footer");
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  // Build zod schema with translated messages
  const formSchema = z.object({
    name: z.string().min(2, t("validation.nameMin")),
    email: z.string().email(t("validation.emailInvalid")),
    phone: z.string().min(1, t("validation.phoneRequired")),
    service: z.string().min(1, t("validation.serviceRequired")),
    date: z.string().min(1, t("validation.dateRequired")),
    message: z.string().optional(),
  });

  type FormData = z.infer<typeof formSchema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setSubmitStatus("submitting");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to submit booking");
      }

      setSubmitStatus("success");
      reset();
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Booking submission error:", error);
      setSubmitStatus("error");
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-tl from-primary/[0.04] via-background to-gold/[0.02]" />
      {/* Organic wave pattern (top) */}
      <svg className="absolute top-0 left-0 w-full h-24 text-primary/[0.04] pointer-events-none" preserveAspectRatio="none" viewBox="0 0 1200 100">
        <path d="M0 40 C200 80 400 0 600 40 S1000 80 1200 40 L1200 0 L0 0 Z" fill="currentColor" />
      </svg>
      {/* Decorative leaf (bottom-right) */}
      <svg className="absolute bottom-0 right-0 w-72 h-72 text-primary/[0.03] pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
      </svg>
      {/* Blurred blobs */}
      <div className="absolute top-1/3 -left-20 w-56 h-56 rounded-full bg-primary/[0.04] blur-[60px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 rounded-full bg-gold/[0.03] blur-[80px] pointer-events-none" />

      <div className="container-site relative z-10">
        <SectionHeading
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Form */}
          <ScrollReveal className="lg:col-span-3">
            <Card className="border-border/50 rounded-2xl shadow-lg shadow-primary/5">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium mb-1.5"
                      >
                        {t("form.name")} *
                      </label>
                      <Input
                        id="booking-name"
                        placeholder={t("form.namePlaceholder")}
                        className="rounded-xl h-11 border-border/50 focus:border-primary"
                        {...register("name")}
                      />
                      {errors.name && (
                        <p className="text-destructive text-xs mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-sm font-medium mb-1.5"
                      >
                        {t("form.email")} *
                      </label>
                      <Input
                        id="booking-email"
                        type="email"
                        placeholder={t("form.emailPlaceholder")}
                        className="rounded-xl h-11 border-border/50 focus:border-primary"
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="text-destructive text-xs mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone & Service Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium mb-1.5"
                      >
                        {t("form.phone")} *
                      </label>
                      <Input
                        id="booking-phone"
                        type="tel"
                        placeholder={t("form.phonePlaceholder")}
                        className="rounded-xl h-11 border-border/50 focus:border-primary"
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p className="text-destructive text-xs mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-medium mb-1.5"
                      >
                        {t("form.service")} *
                      </label>
                      <select
                        id="booking-service"
                        className="flex h-11 w-full rounded-xl border border-border/50 bg-background px-3 py-2 text-sm ring-offset-background focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        defaultValue=""
                        {...register("service")}
                      >
                        <option value="" disabled>
                          {t("form.servicePlaceholder")}
                        </option>
                        {serviceKeys.map((key) => (
                          <option key={key} value={key}>
                            {t(`services.${key}`)}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="text-destructive text-xs mt-1">
                          {errors.service.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-medium mb-1.5"
                    >
                      {t("form.date")} *
                    </label>
                    <Input
                      id="booking-date"
                      type="date"
                      className="rounded-xl h-11 border-border/50 focus:border-primary"
                      min={new Date().toISOString().split("T")[0]}
                      {...register("date")}
                    />
                    {errors.date && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.date.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium mb-1.5"
                    >
                      {t("form.message")}
                    </label>
                    <Textarea
                      id="booking-message"
                      placeholder={t("form.messagePlaceholder")}
                      className="rounded-xl min-h-[120px] border-border/50 focus:border-primary resize-none"
                      {...register("message")}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitStatus === "submitting"}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-13 text-base font-semibold shadow-lg shadow-primary/20 transition-all group"
                  >
                    {submitStatus === "submitting" ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        {t("form.submitting")}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        {t("form.submit")}
                      </span>
                    )}
                  </Button>

                  {/* Status Messages */}
                  {submitStatus === "success" && (
                    <div className="flex items-center gap-2 text-sm text-primary bg-primary/10 rounded-xl p-4">
                      <CheckCircle className="h-5 w-5 shrink-0" />
                      {t("form.success")}
                    </div>
                  )}
                  {submitStatus === "error" && (
                    <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-xl p-4">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      {t("form.error")}
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </ScrollReveal>

          {/* Contact Info Sidebar */}
          <ScrollReveal delay={0.2} className="lg:col-span-2">
            <div className="space-y-6">
              {/* Contact Cards */}
              <Card className="border-border/50 rounded-2xl">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t("form.phone").replace(" *", "")}</p>
                      <a
                        href={`tel:${tFooter("phone").replace(/[^+\d]/g, "")}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {tFooter("phone")}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t("form.email").replace(" *", "")}</p>
                      <a
                        href={`mailto:${tFooter("email")}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {tFooter("email")}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">
                        {tFooter("address").split(",")[0]}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {tFooter("address")}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours Card */}
              <Card className="border-border/50 rounded-2xl bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="h-5 w-5 text-primary" />
                    <h3 className="text-base font-semibold">{tFooter("hours")}</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {tFooter("weekdays").split(":")[0]}
                      </span>
                      <span className="font-medium">
                        {tFooter("weekdays").split(": ").slice(1).join(": ")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {tFooter("saturday").split(":")[0]}
                      </span>
                      <span className="font-medium">
                        {tFooter("saturday").split(": ").slice(1).join(": ")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {tFooter("sunday").split(":")[0]}
                      </span>
                      <span className="font-medium text-destructive">
                        {tFooter("sunday").split(": ").slice(1).join(": ")}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
