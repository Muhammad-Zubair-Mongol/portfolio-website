import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import StarryBackground from '@/components/starry-background';
import PodcastSection from '@/components/sections/podcast-section';

export default function PodcastPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <StarryBackground />
      <Header />
      <main className="flex-1">
        <PodcastSection />
      </main>
      <Footer />
    </div>
  );
}
