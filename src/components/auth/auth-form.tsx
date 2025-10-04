'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getFirestore, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, LogIn, UserPlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const signupSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  university: z.string().min(3, { message: "University is required." }),
  fieldOfStudy: z.string().min(2, { message: "Field of study is required." }),
});

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

type SignupInput = z.infer<typeof signupSchema>;
type LoginInput = z.infer<typeof loginSchema>;
type FormValues = SignupInput | LoginInput;

type AuthFormProps = {
  mode: 'login' | 'signup';
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  
  const isLogin = mode === 'login';
  const schema = isLogin ? loginSchema : signupSchema;

  const { register, handleSubmit, formState: { errors } } = useForm<SignupInput>({
    resolver: zodResolver(schema) as any,
    defaultValues: isLogin ? {} : { name: '', university: '', fieldOfStudy: '', email: '', password: '' },
  });

  // Type-safe error handling based on form mode
  const getFieldError = (fieldName: string) => {
    return (errors as any)?.[fieldName]?.message;
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    const auth = getAuth();
    const { email, password } = data;

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        toast({
            title: "Login Successful",
            description: `Welcome back! Redirecting you...`,
        });
      } else {
        const signupData = data as SignupInput;
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await updateProfile(user, { displayName: signupData.name });

        const firestore = getFirestore();
        const userDocRef = doc(firestore, 'users', user.uid);
        const userProfileData = {
          uid: user.uid,
          email: user.email,
          displayName: signupData.name,
          photoURL: user.photoURL,
          university: signupData.university,
          fieldOfStudy: signupData.fieldOfStudy,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        setDoc(userDocRef, userProfileData, { merge: true }).catch(serverError => {
            const permissionError = new FirestorePermissionError({
                path: userDocRef.path,
                operation: 'create',
                requestResourceData: userProfileData,
            });
            errorEmitter.emit('permission-error', permissionError);
        });

        toast({
            title: "Account Created!",
            description: "Welcome to SEDS!",
            duration: 10000
        });
      }
      router.push('/profile');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    const auth = getAuth();
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const firestore = getFirestore();
      const userDocRef = doc(firestore, 'users', user.uid);
      const userProfileData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      
      setDoc(userDocRef, userProfileData, { merge: true }).catch(serverError => {
        const permissionError = new FirestorePermissionError({
            path: userDocRef.path,
            operation: 'create', // or 'update' if merging
            requestResourceData: userProfileData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });

      toast({
        title: "Google Sign-In Successful",
        description: `Welcome, ${user.displayName}! Redirecting...`,
      });
      router.push('/profile');
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Google Sign-In Failed",
        description: error.message,
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.223 0-9.65-3.657-11.303-8H6.393c3.552 9.191 12.637 16 23.607 16z"></path>
      <path fill="#1976D2" d="M43.611 20.083H24v8h11.303c-.792 2.237-2.231 4.16-4.082 5.571l6.19 5.238C42.022 35.638 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z"></path>
    </svg>
  );


  return (
    <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm border-primary/20 shadow-xl shadow-primary/10">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl text-glow">{isLogin ? 'Welcome Back' : 'Join the Mission'}</CardTitle>
        <CardDescription className="font-body text-base text-muted-foreground">
          {isLogin ? 'Sign in to access your dashboard.' : 'Create an account to begin your journey.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!isLogin && (
            <>
              <div className="space-y-1">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" {...register('name')} />
                {!isLogin && getFieldError('name') && <p className="text-sm text-destructive">{getFieldError('name')}</p>}
              </div>
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="university">University</Label>
                  <Input id="university" {...register('university')} />
                  {!isLogin && getFieldError('university') && <p className="text-sm text-destructive">{getFieldError('university')}</p>}
                </div>
                <div className="space-y-1">
                  <Label htmlFor="fieldOfStudy">Field of Study</Label>
                  <Input id="fieldOfStudy" {...register('fieldOfStudy')} />
                  {!isLogin && getFieldError('fieldOfStudy') && <p className="text-sm text-destructive">{getFieldError('fieldOfStudy')}</p>}
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register('email')} />
            {errors.email && <p className="text-sm text-destructive">{(errors.email as any).message}</p>}
          </div>

          <div className="space-y-1">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...register('password')} />
            {errors.password && <p className="text-sm text-destructive">{(errors.password as any).message}</p>}
          </div>

          <Button type="submit" className="w-full font-accent tracking-widest uppercase" disabled={isLoading || isGoogleLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : (isLogin ? <LogIn className="mr-2"/> : <UserPlus className="mr-2"/>)}
            {isLogin ? 'Login' : 'Create Account'}
          </Button>
        </form>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={handleGoogleSignIn}
          disabled={isLoading || isGoogleLoading}
        >
          {isGoogleLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <GoogleIcon />
          )}
          Google
        </Button>
      </CardContent>
    </Card>
  );
}
