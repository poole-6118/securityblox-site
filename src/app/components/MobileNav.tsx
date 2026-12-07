'use client';

import { useState } from 'react';
import { Menu, X, ChevronDown, FileCheck, Zap, Search, Shield, Users, Lock } from 'lucide-react';
import Link from 'next/link';

const services = [
  { name: 'GRC Engineering', href: '/services/grc-engineering', icon: FileCheck },
  { name: 'AI Security', href: '/services/ai-security', icon: Zap },
  { name: 'AI-Powered Testing', href: '/services/ai-powered-testing', icon: Search },
  { name: 'Security Engineering', href: '/services/security-engineering', icon: Shield },
  { name: 'Virtual CISO', href: '/services/virtual-ciso', icon: Users },
  { name: 'Incident Response', href: '/services/incident-response', icon: Lock },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Hamburger button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-zinc-400 hover:text-white transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-zinc-800 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col p-6 space-y-2">
            <Link 
              href="/" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors py-2"
            >
              Home
            </Link>
            
            {/* Services with submenu */}
            <div>
              <button 
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between w-full text-lg text-zinc-300 hover:text-white transition-colors py-2"
              >
                Services
                <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="pl-4 space-y-1 mt-2">
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 py-2 text-zinc-400 hover:text-white transition-colors"
                      >
                        <Icon className="h-4 w-4 text-blue-500" />
                        {service.name}
                      </Link>
                    );
                  })}
                  <Link
                    href="/services"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 py-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
                  >
                    View All Services →
                  </Link>
                </div>
              )}
            </div>

            <Link 
              href="/about" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors py-2"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors py-2"
            >
              Contact
            </Link>
            <Link 
              href="/assessment" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors py-2"
            >
              Assessment
            </Link>
            <Link 
              href="/assessment" 
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors mt-4"
            >
              Free Assessment
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
