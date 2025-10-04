import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import TimelineSection from '@/components/sections/timeline-section';
import SkillsSection from '@/components/sections/skills-section';
import JoinUsSection from '@/components/sections/join-us-section';
import StarryBackground from '@/components/starry-background';
import NewsSection from '@/components/sections/news-section';
import StudyAssistantSection from '@/components/sections/study-assistant-section';
import ProjectsSection from '@/components/sections/projects-section';

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <StarryBackground />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <NewsSection />
        <AboutSection />
        <TimelineSection />
        <SkillsSection />
        <StudyAssistantSection />
        <ProjectsSection />
        <JoinUsSection />
      </main>
      <Footer />
    </div>
  );
}
