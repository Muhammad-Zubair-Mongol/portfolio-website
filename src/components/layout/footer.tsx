import Link from 'next/link';
import { Rocket, Satellite, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
  ];

  return (
    <footer className="relative w-full border-t border-border/20 bg-background/50 backdrop-blur-sm overflow-hidden">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <Rocket className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl tracking-wider">SEDS PAKISTAN</span>
          </div>
          <div className="text-center text-muted-foreground font-body">
            &copy; {new Date().getFullYear()} SEDS Pakistan. All rights reserved.
          </div>
          <div className="flex justify-center md:justify-end items-center gap-4">
            {socialLinks.map((social) => (
              <Link key={social.name} href={social.href} aria-label={social.name}>
                <social.icon className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none">
          <Rocket className="absolute -bottom-4 -left-4 h-16 w-16 text-accent/10 opacity-50 animate-float" style={{ animationDelay: '0s' }}/>
          <Satellite className="absolute -top-10 right-1/4 h-20 w-20 text-accent/10 opacity-50 animate-float" style={{ animationDelay: '3s', animationDuration: '8s' }}/>
          <Rocket className="absolute bottom-1/2 -right-8 h-12 w-12 text-primary/10 opacity-50 rotate-45 animate-float" style={{ animationDelay: '1.5s', animationDuration: '7s' }}/>
      </div>
    </footer>
  );
}
