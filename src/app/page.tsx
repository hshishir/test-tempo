import HeroSection from "@/components/landing/hero-section";
import ArchitectureDiagram from "@/components/landing/architecture-diagram";
import DashboardPreview from "@/components/landing/dashboard-preview";
import FeatureCards from "@/components/landing/feature-cards";
import StatsSection from "@/components/landing/stats-section";
import Footer from "@/components/landing/footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950">
      <HeroSection />
      <ArchitectureDiagram />
      <DashboardPreview />
      <FeatureCards />
      <StatsSection />
      <Footer />
    </div>
  );
}
