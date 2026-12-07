'use client';

import { useState } from 'react';
import { ChevronDown, FileCheck, Zap, Search, Shield, Users, Lock } from 'lucide-react';
import Link from 'next/link';

const services = [
  { name: 'GRC Engineering', href: '/services/grc-engineering', icon: FileCheck, desc: 'SOC 2, ISO 27001, CMMC, FedRAMP' },
  { name: 'AI Security', href: '/services/ai-security', icon: Zap, desc: 'Threat modeling & platform evaluation' },
  { name: 'AI-Powered Testing', href: '/services/ai-powered-testing', icon: Search, desc: 'Autonomous penetration testing' },
  { name: 'Security Engineering', href: '/services/security-engineering', icon: Shield, desc: 'Cloud architecture & identity' },
  { name: 'Virtual CISO', href: '/services/virtual-ciso', icon: Users, desc: 'Executive security leadership' },
  { name: 'Incident Response', href: '/services/incident-response', icon: Lock, desc: 'Breach response & containment' },
];

export default function ServicesDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button 
        className="flex items-center gap-1 hover:text-white transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        Services
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
          <div className="bg-[#0a0a0f]/95 backdrop-blur-xl border border-zinc-800 rounded-xl shadow-2xl p-2 min-w-[280px]">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-zinc-800/50 transition-colors group"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="w-9 h-9 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-medium text-zinc-100">{service.name}</div>
                    <div className="text-xs text-zinc-500">{service.desc}</div>
                  </div>
                </Link>
              );
            })}
            <div className="border-t border-zinc-800 mt-2 pt-2">
              <Link
                href="/services"
                className="flex items-center justify-center gap-2 p-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                View All Services →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export { services };
