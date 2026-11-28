import Hero from "@/components/hero";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Reviews from "@/components/reviews";
import Accordian from "@/components/accordian";
import Contact from "@/components/contact";
 

export default function page() {
  return (
    <main className="container py-4">
      <Hero/>
      <Features/>
      <Pricing/>
      <Reviews/>
      <Accordian />
      <Contact/>
    </main>
  );
}
