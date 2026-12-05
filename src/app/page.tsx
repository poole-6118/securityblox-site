import Image from 'next/image';
import { Lock, Eye, ChevronRight, CheckCircle, ArrowRight, Shield } from 'lucide-react';
import MobileNav from './components/MobileNav';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 flex-shrink-0">
                <div className="absolute top-1 left-2 w-11 h-11 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
                <div className="absolute -top-1 right-0 w-6 h-6 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
                <div className="absolute bottom-0 left-0 w-11 h-11 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                  <span className="font-bold text-lg tracking-tighter bg-gradient-to-b from-white to-[#5aa5dc] bg-clip-text text-transparent">SB</span>
                </div>
                <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
                <div className="absolute top-2 right-1 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
              </div>
              <span className="text-xl font-semibold tracking-wide">
                <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a 
            href="#contact" 
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Get Started
            <ChevronRight className="h-4 w-4" />
          </a>
          <MobileNav />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center gradient-bg grid-pattern pt-20">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-sm text-blue-400 mb-8">
            <Lock className="h-4 w-4" />
            Enterprise Security & Compliance
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Security that scales
            <br />
            <span className="text-zinc-500">with your business</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 mb-10 leading-relaxed">
            Expert cybersecurity consulting for companies navigating compliance, 
            building secure infrastructure, and protecting what matters most.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02]"
            >
              Schedule a Consultation
              <ArrowRight className="h-5 w-5" />
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-600 text-zinc-300 font-medium px-8 py-4 rounded-lg transition-colors"
            >
              View Services
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-20 pt-10 border-t border-zinc-800/50">
            <p className="text-sm text-zinc-500 mb-6">Trusted by teams focused on security</p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-zinc-600">
              <span className="text-lg font-semibold">SOC 2</span>
              <span className="text-lg font-semibold">CMMC</span>
              <span className="text-lg font-semibold">ISO 27001</span>
              <span className="text-lg font-semibold">HIPAA</span>
              <span className="text-lg font-semibold">FedRAMP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              What we do
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              End-to-end security services that take you from assessment to certification
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Compliance & Certification</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                SOC 2, CMMC, ISO 27001, HIPAA, FedRAMP — we guide you through the entire process from gap analysis to certification.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Gap assessments
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Policy development
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Audit preparation
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security Operations</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                SIEM deployment, threat monitoring, incident response — build a security operation that actually works.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  SIEM implementation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  24/7 monitoring setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Incident response plans
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Lock className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">vCISO Services</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Executive-level security leadership without the full-time cost. Strategy, governance, and board-ready reporting.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Security strategy
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Risk management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Board reporting
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About/Why Section */}
      <section id="about" className="py-24 border-t border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                Security expertise,
                <br />
                <span className="text-zinc-500">without the overhead</span>
              </h2>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                We&apos;ve built security programs for startups chasing their first SOC 2, 
                defense contractors navigating CMMC, and enterprises scaling their security operations.
              </p>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                Our approach is practical, not theoretical. We implement real controls, 
                deploy real tools, and get you to real compliance — not just paperwork.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-blue-500">50+</div>
                  <div className="text-sm text-zinc-500">Clients certified</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-500">100%</div>
                  <div className="text-sm text-zinc-500">Audit pass rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-500">15+</div>
                  <div className="text-sm text-zinc-500">Years experience</div>
                </div>
              </div>
            </div>
            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">No BS approach</h4>
                    <p className="text-sm text-zinc-400">We tell you what you actually need, not what sells more hours.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Implementation included</h4>
                    <p className="text-sm text-zinc-400">We don&apos;t just hand you a report. We help you fix the issues.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Fixed pricing available</h4>
                    <p className="text-sm text-zinc-400">Know your costs upfront. No surprise invoices.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 border-t border-zinc-800/50">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
            Ready to get started?
          </h2>
          <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
            Book a free 30-minute call to discuss your security goals. 
            No sales pitch — just honest advice on what you need.
          </p>
          <a 
            href="mailto:hello@securityblox.co" 
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02] text-lg"
          >
            Schedule a Call
            <ArrowRight className="h-5 w-5" />
          </a>
          <p className="mt-6 text-sm text-zinc-500">
            Or email us directly at{' '}
            <a href="mailto:hello@securityblox.co" className="text-blue-400 hover:text-blue-300">
              hello@securityblox.co
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
              <div className="relative w-10 h-10 flex-shrink-0">
                <div className="absolute top-0.5 left-1 w-8 h-8 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-lg rotate-[-8deg]"></div>
                <div className="absolute -top-0.5 right-0 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-md rotate-[15deg]"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-lg flex items-center justify-center">
                  <span className="font-bold text-sm tracking-tighter bg-gradient-to-b from-white to-[#5aa5dc] bg-clip-text text-transparent">SB</span>
                </div>
                <div className="absolute -bottom-0.5 -left-0.5 w-2 h-2 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-sm"></div>
              </div>
              <span className="text-base font-semibold tracking-wide">
                <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
              </span>
            </div>
            </div>
            <div className="text-sm text-zinc-500">
              © 2026 SecurityBlox. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
