"use client";

import { Card, CardContent } from '@/components/ui/card';
import SatelliteDynamic from '@/components/satellite-dynamic';
import { Orbit, Rocket, DraftingCompass, Server } from 'lucide-react';

const topics = [
  {
    icon: Orbit,
    title: "Astrodynamics",
    description: "The science of orbital mechanics, governing the motion of rockets and spacecraft."
  },
  {
    icon: Rocket,
    title: "Rocket Propulsion",
    description: "Mastering the principles of thrust and engine design that power launch vehicles."
  },
  {
    icon: DraftingCompass,
    title: "Spacecraft Design",
    description: "Engineering the complex systems of satellites, probes, and crewed vehicles."
  },
  {
    icon: Server,
    title: "Mission Operations",
    description: "Managing the lifecycle of a space mission, from launch to data telemetry."
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left-12 duration-500 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">About Astronautics</h2>
              <p className="text-muted-foreground font-body text-lg leading-relaxed">
                Astronautics is the science and technology of space travel. At SEDS, we delve into the core disciplines that turn cosmic ambition into reality, empowering the next generation of space engineers and scientists in Pakistan.
              </p>
            </div>
            <div className="space-y-6">
              {topics.map((topic) => (
                <div key={topic.title} className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 text-accent rounded-full">
                    <topic.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-accent text-xl font-bold text-foreground">{topic.title}</h3>
                    <p className="font-body text-muted-foreground">{topic.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="animate-in fade-in slide-in-from-right-12 duration-500">
            <Card className="bg-transparent border-accent/20 shadow-xl shadow-accent/5">
              <CardContent className="p-2">
                <div className="h-[400px]">
                  <SatelliteDynamic />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
