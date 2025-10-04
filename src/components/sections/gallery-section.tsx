"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SatelliteDynamic from '@/components/satellite-dynamic';
import RoverDynamic from '@/components/rover-dynamic';

const models = [
    {
        name: "Communications Satellite",
        component: <SatelliteDynamic />,
    },
    {
        name: "Mars Rover",
        component: <RoverDynamic />,
    }
]

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
         <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-12 duration-500">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">3D Spacecraft Gallery</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground font-body text-lg">
            Interact with detailed models of satellites, rovers, and more.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {models.map((model, index) => (
                 <div key={index} className="animate-in fade-in slide-in-from-bottom-12 duration-500" style={{animationDelay: `${index * 150}ms`}}>
                    <Card className="bg-transparent border-accent/20 shadow-xl shadow-accent/5 h-full flex flex-col">
                        <CardHeader>
                            <CardTitle className="text-2xl text-center">{model.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-2 flex-grow">
                            <div className="h-[400px] w-full">
                                {model.component}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
