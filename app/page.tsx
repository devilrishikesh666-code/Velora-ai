import Hero from "@/components/sections/Hero";
import Marquee from "@/components/effects/Marquee";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import Modes from "@/components/sections/Modes";
import Showcase from "@/components/sections/Showcase";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={["Companion", "Coder", "Writer", "Mentor", "Voice replies", "Private memory", "Made by Rishikesh"]} />
      <Features />
      <HowItWorks />
      <Modes />
      <Showcase />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </>
  );
}
