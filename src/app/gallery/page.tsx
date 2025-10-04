import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import StarryBackground from '@/components/starry-background';
import GallerySection from '@/components/sections/gallery-section';

export default function GalleryPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <StarryBackground />
      <Header />
      <main className="flex-1">
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
