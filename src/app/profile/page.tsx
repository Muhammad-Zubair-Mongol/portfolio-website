'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

// This page now redirects to the user's specific profile page
export default function ProfileRedirectPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.replace(`/profile/${user.uid}`);
      } else {
        router.replace('/login');
      }
    }
  }, [user, loading, router]);

  // You can show a loading indicator here while redirecting
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
        <p>Loading profile...</p>
    </div>
  );
}
