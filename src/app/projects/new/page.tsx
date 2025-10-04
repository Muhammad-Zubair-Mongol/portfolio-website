'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { addProjectClient } from '@/lib/client-actions';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import StarryBackground from '@/components/starry-background';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, PlusCircle } from 'lucide-react';

const projectSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  imageUrl: z.string().url("Please enter a valid image URL."),
  tags: z.string().min(1, "Please add at least one tag (comma-separated)."),
});

type ProjectFormInputs = z.infer<typeof projectSchema>;

export default function NewProjectPage() {
  const { user, loading: userLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ProjectFormInputs>({
    resolver: zodResolver(projectSchema),
  });

  const onSubmit = async (data: ProjectFormInputs) => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await addProjectClient(data);
      toast({
        title: "Project Added!",
        description: result.message,
      });
      router.push('/projects');
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: error instanceof Error ? error.message : "An error occurred",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (userLoading) {
    return (
      <div className="relative flex min-h-screen flex-col">
        <StarryBackground />
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <StarryBackground />
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <Card className="w-full max-w-2xl bg-card/80 backdrop-blur-sm border-accent/20">
          <CardHeader>
            <CardTitle className="text-3xl text-glow">Add a New Project</CardTitle>
            <CardDescription>
              Showcase your work to the SEDS community. Fill out the details below to add your project.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input id="title" {...register('title')} placeholder="e.g., SEDS-SAT-1 CubeSat" />
                {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" {...register('description')} placeholder="Describe your project's goals, technology, and impact." className="min-h-[120px]" />
                {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Project Image URL</Label>
                <Input id="imageUrl" {...register('imageUrl')} placeholder="https://images.unsplash.com/your-image" />
                {errors.imageUrl && <p className="text-sm text-destructive">{errors.imageUrl.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input id="tags" {...register('tags')} placeholder="e.g., Rocketry, CubeSat, AI" />
                {errors.tags && <p className="text-sm text-destructive">{errors.tags.message}</p>}
              </div>
              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full font-accent tracking-widest uppercase">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Add Project
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}