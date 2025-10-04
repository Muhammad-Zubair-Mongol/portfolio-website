"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Rocket, X, Menu, LogOut, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { getAuth } from 'firebase/auth';
import { ThemeToggleButton } from '@/components/theme-toggle-button';

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#timeline', label: 'Timeline' },
  { href: '/#skills', label: 'Skills' },
  { href: '/gallery', label: '3D Gallery' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/#projects', label: 'Projects' },
];

export default function Header() {
  const { user, loading } = useUser();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.substring(2);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: 'smooth'
        });
      }
    }
    setIsMenuOpen(false);
  };
  
  const handleLogout = () => {
    getAuth().signOut();
    setIsMenuOpen(false);
  };


  const renderAuthLinks = () => {
    if (loading) {
      return null; // Or a loading spinner
    }

    if (user) {
      return (
        <>
          <Link
            href="/copilot"
            className="font-accent text-sm uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary hover:text-glow flex items-center gap-2"
            onClick={() => setIsMenuOpen(false)}
          >
            <BrainCircuit className="h-5 w-5" />
            Copilot
          </Link>
          <Link
            href="/profile"
            className="font-accent text-sm uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary hover:text-glow"
            onClick={() => setIsMenuOpen(false)}
          >
            Profile
          </Link>
          <Button variant="ghost" size="icon" onClick={handleLogout}>
             <LogOut className="h-5 w-5" />
             <span className="sr-only">Logout</span>
          </Button>
        </>
      );
    }

    return (
      <>
        <Button asChild variant="ghost" className="font-accent text-sm uppercase tracking-widest">
            <Link href="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
        </Button>
        <Button asChild className="font-accent text-sm uppercase tracking-widest">
            <Link href="/signup" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
        </Button>
      </>
    );
  };

  const renderMobileAuthLinks = () => {
     if (loading) return null;

     if (user) {
       return (
         <>
            <Link
                href="/copilot"
                className="font-accent text-lg uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Copilot
              </Link>
            <Link
                href="/profile"
                className="font-accent text-lg uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Profile
              </Link>
              <Button variant="ghost" onClick={handleLogout} className="font-accent text-lg uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary">
                Logout
              </Button>
         </>
       )
     }

     return (
        <>
            <Link
                href="/login"
                className="font-accent text-lg uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="font-accent text-lg uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
            </Link>
        </>
     )
  }


  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border/50" : "bg-transparent"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <Rocket className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl tracking-wider">SEDS PAKISTAN</span>
        </Link>
        <nav className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-accent text-sm uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary hover:text-glow"
              onClick={(e) => handleLinkClick(e, link.href)}
              prefetch={!link.href.startsWith('/#')}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-2">
            {renderAuthLinks()}
          </div>
          <ThemeToggleButton />
        </nav>
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggleButton />
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg">
          <nav className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-accent text-lg uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary"
                onClick={(e) => handleLinkClick(e, link.href)}
                prefetch={!link.href.startsWith('/#')}
              >
                {link.label}
              </Link>
            ))}
            {renderMobileAuthLinks()}
          </nav>
        </div>
      )}
    </header>
  );
}
