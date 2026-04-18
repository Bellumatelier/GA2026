import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import HeroShots from "@/components/HeroShots";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="bg-background">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <HeroShots />
      <Services />
      <Process />
      <Reviews />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
