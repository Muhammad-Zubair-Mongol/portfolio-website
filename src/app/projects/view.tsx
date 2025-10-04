'use client';

import { useDoc, useCollection, useFirestore, useUser } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import StarryBackground from '@/components/starry-background';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useMemoFirebase } from '@/lib/use-memo-firebase';
import { Users } from 'lucide-react';
import Link from 'next/link';

function MemberAvatar({ memberId }: { memberId: string }) {
  const firestore = useFirestore();
  const userDocRef = useMemoFirebase(() => doc(firestore, 'users', memberId), [firestore, memberId]);
  const { data: userProfile, loading } = useDoc(userDocRef);

  if (loading) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }
  
  if (!userProfile) return null;

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name.split(' ').map((n) => n[0]).join('');
  };

  return (
    <Link href={`/profile/view?id=${userProfile.uid}`} passHref>
      <Avatar className="h-10 w-10 border-2 border-transparent hover:border-primary transition-colors">
        <AvatarImage src={userProfile.photoURL} alt={userProfile.displayName} />
        <AvatarFallback>{getInitials(userProfile.displayName)}</AvatarFallback>
      </Avatar>
    </Link>
  );
}

export default function ProjectDetailPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const firestore = useFirestore();
  const projectDocRef = useMemoFirebase(() => doc(firestore, 'projects', id as string), [firestore, id]);
  const { data: project, loading } = useDoc(projectDocRef);

  if (loading) {
    return (
      <div className="relative flex min-h-screen flex-col">
        <StarryBackground />
        <Header />
        <main className="flex-1 py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-8">
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-64 w-full rounded-xl" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
              </div>
              <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="relative flex min-h-screen flex-col">
        <StarryBackground />
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <h2 className="text-2xl font-bold">Project not found</h2>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <StarryBackground />
      <Header />
      <main className="flex-1 py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6 animate-in fade-in duration-500">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="md:col-span-2 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-glow">{project.title}</h1>
              <div className="w-full aspect-video relative rounded-xl overflow-hidden shadow-lg shadow-primary/10">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="prose prose-invert max-w-none font-body text-lg text-muted-foreground">
                <p>{project.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="bg-card/80 backdrop-blur-sm border-accent/20">
                <CardHeader className="flex flex-row items-center gap-4">
                  <Users className="h-6 w-6 text-accent" />
                  <CardTitle>Team Members</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {project.members && project.members.map((memberId: string) => (
                    <MemberAvatar key={memberId} memberId={memberId} />
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm border-accent/20">
                 <CardHeader>
                    <CardTitle>Tags</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {project.tags.map((tag: string) => (
                    <Badge key={tag} variant="secondary" className="font-body text-sm">
                      {tag}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
