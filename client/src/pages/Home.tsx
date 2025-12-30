import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { AutomationSection } from "@/components/automation-section";
import { Features } from "@/components/features";
import { PlatformSection } from "@/components/platform-section";
import { SolutionsSection } from "@/components/solutions-section";
import { HowItWorks } from "@/components/how-it-works";
import { ResourcesSection } from "@/components/resources-section";
import { InformationSection } from "@/components/information";
import { Footer } from "@/components/footer";
import About from "@/pages/About";
import Contact from "@/pages/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <AutomationSection />
        <Features />
        <PlatformSection />
        <SolutionsSection />
        <HowItWorks />
        <section id="about">
          <About />
        </section>
        <ResourcesSection />
        <InformationSection />
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
