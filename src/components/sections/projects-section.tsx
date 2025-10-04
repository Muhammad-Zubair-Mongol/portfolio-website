import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-12 duration-500">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">Explore Our Projects</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground font-body text-lg">
            From CubeSats to high-power rocketry, discover the innovative projects our members are building.
          </p>
        </div>
        <div className="flex justify-center">
            <Button asChild size="lg" className="font-accent tracking-widest uppercase text-base hover:text-glow transition-all">
              <Link href="/projects">
                View All Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
