import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { AutomationSection } from "@/components/automation-section";
import { Features } from "@/components/features";
import { PlatformSection } from "@/components/platform-section";
import { SolutionsSection } from "@/components/solutions-section";
import { CustomersSection } from "@/components/customers-section";
import { ResourcesSection } from "@/components/resources-section";
import { HowItWorks } from "@/components/how-it-works";
import { InformationSection } from "@/components/information";
import { Footer } from "@/components/footer";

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
        <ResourcesSection />
        <InformationSection />
      </main>
      <Footer />
    </div>
  );
}
