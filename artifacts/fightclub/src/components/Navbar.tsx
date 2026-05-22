import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-black/90 backdrop-blur-sm border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex h-16 items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" data-testid="link-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="16,1 31,8.5 31,23.5 16,31 1,23.5 1,8.5" fill="none" stroke="#CC1313" strokeWidth="2"/>
            <polygon points="16,7 25,11.5 25,20.5 16,25 7,20.5 7,11.5" fill="#CC1313"/>
          </svg>
          <span className="font-bebas text-xl tracking-wider text-white">
            FIGHT<span className="text-primary">STABLE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-white transition-colors" data-testid="link-home">Home</a>
          <a href="#about" className="hover:text-white transition-colors" data-testid="link-about">About</a>
          <a href="#features" className="hover:text-white transition-colors" data-testid="link-services">Services</a>
          <a href="#testimonial" className="hover:text-white transition-colors" data-testid="link-reviews">Clients Reviews</a>
          <a href="#faq" className="hover:text-white transition-colors" data-testid="link-contact">Contact</a>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="outline"
            className="h-9 px-5 text-sm font-semibold border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-full"
            data-testid="button-signin"
          >
            Sign In
          </Button>
          <Button
            variant="outline"
            className="h-9 px-5 text-sm font-semibold border-white/30 text-white hover:bg-white/10 transition-colors rounded-full"
            data-testid="button-signup"
          >
            Sign Up
          </Button>
        </div>

        {/* Mobile hamburger */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" size="icon" className="border-white/20">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] bg-background border-l border-border">
            <nav className="flex flex-col gap-4 mt-8 text-sm font-medium text-gray-300">
              <a href="#" className="hover:text-white transition-colors py-1">Home</a>
              <a href="#about" className="hover:text-white transition-colors py-1">About</a>
              <a href="#features" className="hover:text-white transition-colors py-1">Services</a>
              <a href="#testimonial" className="hover:text-white transition-colors py-1">Clients Reviews</a>
              <a href="#faq" className="hover:text-white transition-colors py-1">Contact</a>
              <div className="flex flex-col gap-2 mt-4">
                <Button variant="outline" className="w-full border-primary text-primary rounded-full">Sign In</Button>
                <Button variant="outline" className="w-full border-white/30 text-white rounded-full">Sign Up</Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
