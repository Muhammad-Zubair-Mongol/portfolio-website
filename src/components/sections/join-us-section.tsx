"use client";

import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, UserPlus, PartyPopper } from "lucide-react";
import { useRouter } from "next/navigation";
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, getFirestore, serverTimestamp } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const signupSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  university: z.string().min(3, { message: "University is required." }),
  fieldOfStudy: z.string().min(2, { message: "Field of study is required." }),
});

type SignupInput = z.infer<typeof signupSchema>;

export default function JoinUsSection() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupInput) => {
    setIsSubmitting(true);
    const auth = getAuth();

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;
      
      await updateProfile(user, { displayName: data.name });

      const firestore = getFirestore();
      const userDocRef = doc(firestore, 'users', user.uid);
      const userProfileData = {
        uid: user.uid,
        email: user.email,
        displayName: data.name,
        photoURL: user.photoURL,
        university: data.university,
        fieldOfStudy: data.fieldOfStudy,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(userDocRef, userProfileData, { merge: true }).catch(serverError => {
        const permissionError = new FirestorePermissionError({
          path: userDocRef.path,
          operation: 'create',
          requestResourceData: userProfileData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });

      setSuccess(true);
      toast({
        title: "Success!",
        description: "Welcome to SEDS! Your account has been created.",
      });
      
      setTimeout(() => router.push('/profile'), 3000);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="join" className="py-20 md:py-32 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-500">
          {success ? (
            <Card className="border-primary/20 shadow-xl shadow-primary/5 text-center p-8">
              <PartyPopper className="h-16 w-16 mx-auto text-primary text-glow mb-4"/>
              <CardTitle className="text-3xl text-glow">Welcome, Pioneer!</CardTitle>
              <CardDescription className="font-body text-lg text-muted-foreground mt-2">
                Your account has been created. You will be redirected to your profile shortly.
              </CardDescription>
            </Card>
          ) : (
            <Card className="border-primary/20 shadow-xl shadow-primary/5 bg-card/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-4xl md:text-5xl text-glow">Join The Mission</CardTitle>
                <CardDescription className="font-body text-lg text-muted-foreground">
                  Become a part of Pakistan&apos;s future in space exploration. Create an account to get started.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="name-join">Full Name</Label>
                    <Input id="name-join" {...register('name')} placeholder="e.g., Ada Lovelace" />
                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="email-join">Email</Label>
                    <Input id="email-join" {...register('email')} type="email" placeholder="ada.lovelace@example.com" />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="password-join">Password</Label>
                    <Input id="password-join" {...register('password')} type="password" placeholder="At least 6 characters" />
                    {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="university-join">University</Label>
                      <Input id="university-join" {...register('university')} placeholder="e.g., National Space University" />
                      {errors.university && <p className="text-sm text-destructive">{errors.university.message}</p>}
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="fieldOfStudy-join">Field of Study</Label>
                      <Input id="fieldOfStudy-join" {...register('fieldOfStudy')} placeholder="e.g., Aerospace Engineering" />
                      {errors.fieldOfStudy && <p className="text-sm text-destructive">{errors.fieldOfStudy.message}</p>}
                    </div>
                  </div>
                  <Button type="submit" size="lg" disabled={isSubmitting} className="w-full font-accent tracking-widest uppercase text-base hover:text-glow transition-all">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <UserPlus className="mr-2 h-5 w-5" />
                        Join The Mission
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}