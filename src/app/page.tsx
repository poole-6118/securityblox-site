import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, CheckCircle, ArrowRight, Shield, FileCheck, Zap, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <Image src="/logo.svg" alt="SecurityBlox" width={176} height={44} className="h-11 w-auto" priority />
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <Link href="/" className="text-white">Home</Link>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <Link 
            href="/assessment" 
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Free Assessment
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>
        <div className="mx-auto max-w-6xl text-center relative z-10">
          {/* Credentials badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <span className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 text-sm text-green-400">
              <CheckCircle className="h-4 w-4" />
              CMMC Registered
            </span>
            <span className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-sm text-blue-400">
              <CheckCircle className="h-4 w-4" />
              ISO 27001 Lead Auditor
            </span>
            <span className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-sm text-purple-400">
              <CheckCircle className="h-4 w-4" />
              CISSP Certified
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            GRC Engineering
            <br />
            <span className="text-blue-500">That Actually Works.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 mb-10 leading-relaxed">
            We build security and compliance programs that pass audits and stop threats. 
            Framework-proven. Expert-led. Built to last.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link 
              href="/assessment" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02]"
            >
              Get Your Free Assessment
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              href="/services" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 font-medium px-8 py-4 rounded-lg transition-all hover:bg-zinc-800/50"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* What We Do - Quick Overview */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">What We Do</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <FileCheck className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Compliance Programs</h3>
              <p className="text-sm text-zinc-400">SOC 2, ISO 27001, CMMC, FedRAMP, HIPAA</p>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Security Engineering</h3>
              <p className="text-sm text-zinc-400">Cloud architecture, IAM, security operations</p>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <Zap className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI-Powered Testing</h3>
              <p className="text-sm text-zinc-400">Autonomous threat discovery & AI security</p>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Virtual CISO</h3>
              <p className="text-sm text-zinc-400">Executive security leadership on demand</p>
            </Link>
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium">
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-t border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-500 mb-2">100%</div>
              <div className="text-sm text-zinc-500">Audit Pass Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-500 mb-2">15+</div>
              <div className="text-sm text-zinc-500">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-500 mb-2">50+</div>
              <div className="text-sm text-zinc-500">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-500 mb-2">24hr</div>
              <div className="text-sm text-zinc-500">Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl font-bold mb-10">Trusted By Security-Conscious Organizations</h2>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-6 text-zinc-500">
            <span className="font-medium">Government Contractors</span>
            <span className="font-medium">Healthcare Organizations</span>
            <span className="font-medium">SaaS Companies</span>
            <span className="font-medium">Financial Services</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to build a security program that works?</h2>
          <p className="text-lg text-zinc-400 mb-10">
            Start with a free assessment. We&apos;ll identify gaps and build a roadmap.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/assessment" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-10 py-4 rounded-lg transition-all text-lg"
            >
              Get Your Free Assessment
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              href="/contact" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 font-medium px-10 py-4 rounded-lg transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Image src="/logo.svg" alt="SecurityBlox" width={140} height={35} className="h-9 w-auto" />
            <div className="flex items-center gap-8 text-sm text-zinc-500">
              <Link href="/services" className="hover:text-zinc-300 transition-colors">Services</Link>
              <Link href="/about" className="hover:text-zinc-300 transition-colors">About</Link>
              <Link href="/contact" className="hover:text-zinc-300 transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-zinc-500">© 2026 SecurityBlox. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
