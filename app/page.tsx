import Header from "@/components/Header";
import Identity from "@/components/Identity";
import ProjectsSection from "@/components/ProjectsSection";
import StackSection from "@/components/StackSection";
import TimelineSection from "@/components/TimelineSection";
import ContributionsSection from "@/components/ContributionsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[var(--bg)] min-h-screen text-[var(--text-primary)] transition-colors duration-200">
      <div className="max-w-[860px] mx-auto px-6">
        <Header />
        <Identity />
        <ProjectsSection />
        <StackSection />
        <TimelineSection />
        <ContributionsSection />
        <Footer />
      </div>
    </main>
  );
}