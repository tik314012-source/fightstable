import React from 'react';
import { Link } from 'wouter';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/40 pt-16 pb-8">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-bebas text-3xl tracking-wider text-primary">FIGHT<span className="text-foreground">HUB</span></span>
            </Link>
            <p className="text-muted-foreground mb-6">
              The ultimate management platform built specifically for boxing, MMA, and combat sports gyms.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bebas text-xl tracking-wide mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-muted-foreground hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Mobile App</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Integrations</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bebas text-xl tracking-wide mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Coach Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Gym Growth Guide</a></li>
              <li><a href="#faq" className="text-muted-foreground hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bebas text-xl tracking-wide mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} FightHub SaaS. All rights reserved.
          </p>
          <div className="text-muted-foreground text-sm">
            Built for Coaches, by Coaches.
          </div>
        </div>
      </div>
    </footer>
  );
}
