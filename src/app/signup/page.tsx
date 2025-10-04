'use client';

import AuthForm from '@/components/auth/auth-form';
import StarryBackground from '@/components/starry-background';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function SignupPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <StarryBackground />
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <AuthForm mode="signup" />
      </main>
      <Footer />
    </div>
  );
}
