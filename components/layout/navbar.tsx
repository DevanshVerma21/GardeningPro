"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { LanguageSwitcher } from "./language-switcher";

const navLinks = [
  { key: "services", href: "#services" },
  { key: "gallery", href: "#gallery" },
  { key: "testimonials", href: "#testimonials" },
  { key: "contact", href: "#contact" },
];

export function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass border-b border-border/50 shadow-lg shadow-primary/5"
          : "bg-black/40 backdrop-blur-md"
      }`}
    >
      <nav className="container-site flex items-center justify-between h-16 md:h-20 px-4 md:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className={`text-lg font-bold font-[family-name:var(--font-playfair)] leading-none tracking-tight transition-colors duration-500 ${scrolled ? 'text-foreground' : 'text-white'}`}>
              G. Paysagement
            </span>
            <span className={`text-[10px] font-medium uppercase tracking-widest hidden sm:block transition-colors duration-500 ${scrolled ? 'text-muted-foreground' : 'text-white/60'}`}>
              Premium Landscaping
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => scrollToSection(link.href)}
              className={`px-4 py-2 text-sm font-medium transition-colors rounded-lg ${scrolled ? 'text-foreground/80 hover:text-primary hover:bg-primary/5' : 'text-white/90 hover:text-white hover:bg-white/10'}`}
            >
              {t(link.key)}
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <LanguageSwitcher scrolled={scrolled} />
          <Button
            onClick={() => scrollToSection("#contact")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-6 font-semibold shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all"
          >
            {t("bookNow")}
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex lg:hidden items-center gap-2">
          <LanguageSwitcher scrolled={scrolled} />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={`h-10 w-10 ${scrolled ? '' : 'text-white hover:bg-white/10'}`}>
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background border-border">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-6 mt-8">
                {/* Mobile Logo */}
                <div className="flex items-center gap-2 px-2">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <span className="text-lg font-bold font-[family-name:var(--font-playfair)]">
                    G. Paysagement
                  </span>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col gap-1">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.key}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(link.href)}
                      className="text-left px-4 py-3 text-base font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors"
                    >
                      {t(link.key)}
                    </motion.button>
                  ))}
                </div>

                {/* Mobile CTA */}
                <div className="px-2 mt-4">
                  <Button
                    onClick={() => scrollToSection("#contact")}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-12 text-base font-semibold shadow-md shadow-primary/20"
                  >
                    {t("bookNow")}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
