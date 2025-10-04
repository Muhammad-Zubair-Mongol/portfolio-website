'use client';

import { useCollection, useFirestore, useUser } from '@/firebase';
import { collection } from 'firebase/firestore';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import StarryBackground from '@/components/starry-background';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { useMemoFirebase } from '@/lib/use-memo-firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProjectsPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const projectsQuery = useMemoFirebase(() => collection(firestore, 'projects'), [firestore]);
  const { data: projects, loading } = useCollection(projectsQuery);

  return (
    <div className="relative flex min-h-screen flex-col">
      <StarryBackground />
      <Header />
      <main className="flex-1 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center mb-16 animate-in fade-in slide-in-from-bottom-12 duration-500">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">Our Projects</h2>
              <p className="text-muted-foreground font-body text-lg">
                From CubeSats to high-power rocketry, discover the innovative projects our members are building.
              </p>
            </div>
            {user && (
              <Button asChild size="lg" className="font-accent tracking-widest uppercase text-base hover:text-glow transition-all">
                <Link href="/projects/new">
                  <PlusCircle className="mr-2" />
                  Add Project
                </Link>
              </Button>
            )}
          </div>
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="bg-card/80 backdrop-blur-sm border-accent/20 shadow-xl shadow-accent/5 overflow-hidden flex flex-col">
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full mt-2" />
                  </CardHeader>
                  <Skeleton className="aspect-video w-full" />
                  <CardFooter className="mt-auto p-6 flex-wrap gap-2">
                     <Skeleton className="h-6 w-20" />
                     <Skeleton className="h-6 w-24" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects?.map((project, index) => (
                <Link key={project.id} href={`/projects/${project.id}`} className="group block animate-in fade-in slide-in-from-bottom-12 duration-500" style={{ animationDelay: `${index * 100}ms` }}>
                  <Card className="bg-card/80 backdrop-blur-sm border-accent/20 shadow-xl shadow-accent/5 overflow-hidden flex flex-col h-full group-hover:border-primary transition-all">
                    <CardHeader>
                      <CardTitle className="text-2xl font-headline tracking-wide group-hover:text-primary transition-colors">{project.title}</CardTitle>
                      <CardDescription className="font-body text-muted-foreground h-12 overflow-hidden text-ellipsis">
                        {project.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover aspect-video"
                      />
                    </CardContent>
                    <CardFooter className="mt-auto p-6 flex-wrap gap-2">
                      {project.tags.map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="font-body">{tag}</Badge>
                      ))}
                    </CardFooter>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
