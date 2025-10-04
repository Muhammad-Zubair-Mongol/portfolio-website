'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUser, useDoc, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, where } from 'firebase/firestore';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import StarryBackground from '@/components/starry-background';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useMemoFirebase } from '@/lib/use-memo-firebase';
import Link from 'next/link';
import { ArrowRight, Rocket } from 'lucide-react';
import Image from 'next/image';

function UserProjects({ userId }: { userId: string }) {
  const firestore = useFirestore();
  const projectsQuery = useMemoFirebase(
    () => query(collection(firestore, 'projects'), where('members', 'array-contains', userId)),
    [firestore, userId]
  );
  const { data: projects, loading } = useCollection(projectsQuery);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return <p className="text-muted-foreground text-center">This user is not yet a member of any projects.</p>;
  }

  return (
    <div className="space-y-4">
      {projects.map(project => (
        <Link key={project.id} href={`/projects/view?id=${project.id}`} passHref>
          <Card className="flex items-center gap-4 p-4 transition-all hover:bg-accent/10 hover:border-primary">
              <div className="relative h-16 w-16 rounded-md overflow-hidden">
                <Image src={project.imageUrl} alt={project.title} layout="fill" objectFit="cover" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-lg">{project.title}</p>
                <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
          </Card>
        </Link>
      ))}
    </div>
  );
}


export default function UserProfilePage() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { user: currentUser, loading: userLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (id ? doc(firestore, 'users', id as string) : null),
    [firestore, id]
  );
  
  const { data: userProfile, loading: profileLoading } = useDoc(userDocRef);

  const loading = userLoading || profileLoading;

  if (loading) {
    return (
        <div className="relative flex min-h-screen flex-col">
            <StarryBackground />
            <Header />
            <main className="flex-1 container mx-auto py-12 px-4">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                   <Card className="w-full bg-card/80 backdrop-blur-sm border-accent/20">
                      <CardHeader className="items-center text-center">
                          <Skeleton className="h-24 w-24 rounded-full" />
                          <Skeleton className="h-8 w-48 mt-4" />
                          <Skeleton className="h-5 w-64 mt-2" />
                      </CardHeader>
                      <CardContent className="space-y-6 p-6">
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-6 w-full" />
                          </div>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-6 w-full" />
                          </div>
                      </CardContent>
                  </Card>
                </div>
                <div className="md:col-span-2">
                  <Card className="w-full bg-card/80 backdrop-blur-sm border-accent/20">
                    <CardHeader>
                      <CardTitle>Projects</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <div className="space-y-4">
                          <Skeleton className="h-24 w-full" />
                          <Skeleton className="h-24 w-full" />
                        </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </main>
            <Footer />
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center">
          <StarryBackground />
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <h2 className="text-2xl font-bold">User not found</h2>
          </main>
          <Footer />
      </div>
    );
  }

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name.split(' ').map((n) => n[0]).join('');
  };

  return (
    <div className="relative flex min-h-screen flex-col">
        <StarryBackground />
        <Header />
        <main className="flex-1 container mx-auto py-12 px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-8">
              <Card className="w-full bg-card/80 backdrop-blur-sm border-accent/20 animate-in fade-in zoom-in-95">
                  <CardHeader className="items-center text-center">
                      <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                          <AvatarImage src={userProfile.photoURL || ''} alt={userProfile.displayName || 'User'} />
                          <AvatarFallback className="text-3xl font-headline">
                              {getInitials(userProfile.displayName)}
                          </AvatarFallback>
                      </Avatar>
                      <CardTitle className="text-3xl text-glow">{userProfile.displayName || 'Anonymous User'}</CardTitle>
                      <CardDescription className="font-body text-lg text-muted-foreground">{userProfile.email}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 font-body">
                    <div className="space-y-1">
                          <p className="text-sm font-medium text-muted-foreground">University</p>
                          <p className="text-lg">{userProfile?.university || 'Not set'}</p>
                    </div>
                      <div className="space-y-1">
                          <p className="text-sm font-medium text-muted-foreground">Field of Study</p>
                          <p className="text-lg">{userProfile?.fieldOfStudy || 'Not set'}</p>
                    </div>
                  </CardContent>
              </Card>
            </div>
            <div className="md:col-span-2 space-y-8">
               <Card className="w-full bg-card/80 backdrop-blur-sm border-accent/20 animate-in fade-in zoom-in-95" style={{animationDelay: '150ms'}}>
                  <CardHeader className="flex flex-row items-center gap-4">
                     <Rocket className="h-6 w-6 text-primary"/>
                     <CardTitle className="text-3xl">My Projects</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <UserProjects userId={id as string} />
                  </CardContent>
               </Card>
            </div>
          </div>
        </main>
        <Footer />
    </div>
  );
}
