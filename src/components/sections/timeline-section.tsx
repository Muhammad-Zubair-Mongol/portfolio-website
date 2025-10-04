import { Rocket, RadioTower, Code, Wrench } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const timelineEvents = [
  {
    icon: Wrench,
    date: "2022",
    title: "Inaugural Workshops",
    description: "Launched our first series of workshops on rocketry and satellite basics.",
  },
  {
    icon: RadioTower,
    date: "2023",
    title: "Ground Station Alpha",
    description: "Established our first amateur ground station, tracking and receiving data from satellites.",
  },
  {
    icon: Code,
    date: "2023",
    title: "Space Hackathon",
    description: "Hosted a nationwide hackathon to solve real-world challenges using space data.",
  },
  {
    icon: Rocket,
    date: "Ongoing",
    title: "SEDS-ROCKETRY",
    description: "Developing our first high-power rocket for national competitions and research.",
  },
];

export default function TimelineSection() {
  return (
    <section id="timeline" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-12 duration-500">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">Our Journey So Far</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground font-body text-lg">
            A timeline of our key activities, milestones, and achievements.
          </p>
        </div>
        <div className="relative">
          {/* The vertical line */}
          <div className="absolute left-1/2 h-full w-0.5 bg-border -translate-x-1/2" aria-hidden="true"></div>
          
          <div className="relative flex flex-col gap-12">
            {timelineEvents.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={cn(
                    "flex items-center w-full",
                    // For larger screens, justify start/end to alternate
                    isEven ? "md:justify-start" : "md:justify-end",
                    // On smaller screens, all items are on the right
                    "justify-end" 
                  )}
                >
                  <div
                    className={cn(
                      "w-full md:w-1/2",
                      // On larger screens, add padding to the correct side
                      isEven ? "md:pr-8" : "md:pl-8",
                      // On smaller screens, all items have padding on the left
                      "pl-8"
                    )}
                  >
                    <Card className={cn(
                      "bg-card/80 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in zoom-in-95",
                      isEven ? "slide-in-from-left-12" : "md:slide-in-from-right-12",
                      "slide-in-from-right-12" // Default for mobile
                    )}>
                      <CardHeader className={cn("text-left")}>
                        <div className="flex items-center gap-4 mb-2">
                           <p className="font-accent text-primary font-semibold">{event.date}</p>
                           <div className="p-2 bg-primary/10 rounded-full text-primary">
                             <event.icon className="w-5 h-5" />
                           </div>
                        </div>
                        <CardTitle className="text-2xl">{event.title}</CardTitle>
                        <CardDescription className="font-body text-base">{event.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </div>
                  
                  {/* The circular node on the timeline */}
                   <div className="absolute left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
                     <div className="h-3 w-3 rounded-full bg-primary"></div>
                   </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
