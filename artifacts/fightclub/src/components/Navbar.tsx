import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bebas text-2xl tracking-wider text-primary">FIGHT<span className="text-foreground">HUB</span></span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#features" className="transition-colors hover:text-primary">Features</a>
          <a href="#pricing" className="transition-colors hover:text-primary">Pricing</a>
          <a href="#faq" className="transition-colors hover:text-primary">FAQ</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Button variant="ghost" className="mr-2">Log In</Button>
            <Button className="font-bebas tracking-wide text-lg btn-glow">Get Started Free</Button>
          </div>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l-border bg-background">
              <nav className="flex flex-col gap-4 mt-8">
                <a href="#features" className="block px-2 py-1 text-lg font-bebas tracking-wider hover:text-primary transition-colors">Features</a>
                <a href="#pricing" className="block px-2 py-1 text-lg font-bebas tracking-wider hover:text-primary transition-colors">Pricing</a>
                <a href="#faq" className="block px-2 py-1 text-lg font-bebas tracking-wider hover:text-primary transition-colors">FAQ</a>
                <div className="mt-4 flex flex-col gap-2">
                  <Button variant="outline" className="w-full">Log In</Button>
                  <Button className="w-full font-bebas tracking-wide text-lg btn-glow">Get Started Free</Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
