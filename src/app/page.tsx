import { CreatorFooter } from "@/components/CreatorFooter";
import { DefineSection } from "@/components/DefineSection";
import { EmpathizeSection } from "@/components/EmpathizeSection";
import { HeroSection } from "@/components/HeroSection";
import { IdeateSection } from "@/components/IdeateSection";
import { Navbar } from "@/components/Navbar";
import { OverviewSection } from "@/components/OverviewSection";
import { PrototypeSection } from "@/components/PrototypeSection";
import { TestSection } from "@/components/TestSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <OverviewSection />
        <EmpathizeSection />
        <DefineSection />
        <IdeateSection />
        <PrototypeSection />
        <TestSection />
      </main>
      <CreatorFooter />
    </>
  );
}
