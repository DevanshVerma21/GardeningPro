import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { BeforeAfterGallery } from "@/components/sections/before-after-gallery";
import { Testimonials } from "@/components/sections/testimonials";
import { ServiceAreaChecker } from "@/components/sections/service-area-checker";
import { BookingForm } from "@/components/sections/booking-form";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <BeforeAfterGallery />
        <Testimonials />
        <ServiceAreaChecker />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
