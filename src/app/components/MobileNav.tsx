'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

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
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-zinc-800">
          <div className="flex flex-col p-6 space-y-4">
            <a 
              href="/#services" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors"
            >
              Services
            </a>
            <a 
              href="/methodology" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors"
            >
              Methodology
            </a>
            <a 
              href="/maturity-model" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors"
            >
              Framework
            </a>
            <a 
              href="/assessment" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors"
            >
              Assessment
            </a>
            <a 
              href="/#contact" 
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-white transition-colors"
            >
              Contact
            </a>
            <a 
              href="/assessment" 
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors mt-2"
            >
              Free Assessment
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
