import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, CheckCircle, ArrowRight, Shield, FileCheck, Zap, Users, Lock, Search } from 'lucide-react';
import MobileNav from './components/MobileNav';
import ServicesDropdown from './components/ServicesDropdown';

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
            <ServicesDropdown />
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
          <MobileNav />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>
        
        {/* Morphing blobs - more visible */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 blur-3xl animate-morph"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 blur-3xl animate-morph" style={{animationDelay: '2s'}}></div>
        
        {/* Rotating rings - visible on all screens */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] pointer-events-none">
          <div className="absolute inset-0 border-2 border-blue-500/30 rounded-full animate-rotate"></div>
          <div className="absolute inset-6 sm:inset-10 md:inset-12 border-2 border-blue-400/40 rounded-full animate-rotate-reverse"></div>
          <div className="absolute inset-12 sm:inset-20 md:inset-24 border-2 border-blue-500/30 rounded-full animate-rotate" style={{animationDuration: '15s'}}></div>
          
          {/* Orbiting dots - larger */}
          <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-blue-500 rounded-full animate-orbit shadow-lg shadow-blue-500/50" style={{animationDuration: '12s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-purple-500 rounded-full animate-orbit shadow-lg shadow-purple-500/50" style={{animationDuration: '18s', animationDelay: '3s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-cyan-400 rounded-full animate-orbit shadow-lg shadow-cyan-400/50" style={{animationDuration: '25s', animationDelay: '7s'}}></div>
        </div>
        
        {/* Floating particles - larger and brighter */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-[10%] w-2 h-2 bg-blue-400 rounded-full animate-particle shadow-lg shadow-blue-400/50"></div>
          <div className="absolute top-40 left-[20%] w-3 h-3 bg-blue-500 rounded-full animate-particle shadow-lg shadow-blue-500/50" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-60 left-[15%] w-2 h-2 bg-cyan-400 rounded-full animate-particle shadow-lg shadow-cyan-400/50" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-32 right-[10%] w-2 h-2 bg-purple-400 rounded-full animate-particle shadow-lg shadow-purple-400/50" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute top-48 right-[20%] w-3 h-3 bg-blue-400 rounded-full animate-particle shadow-lg shadow-blue-400/50" style={{animationDelay: '1.5s'}}></div>
          <div className="absolute top-72 right-[15%] w-2 h-2 bg-cyan-500 rounded-full animate-particle shadow-lg shadow-cyan-500/50" style={{animationDelay: '2.5s'}}></div>
          <div className="absolute bottom-40 left-[25%] w-2 h-2 bg-purple-500 rounded-full animate-particle shadow-lg shadow-purple-500/50" style={{animationDelay: '3s'}}></div>
          <div className="absolute bottom-60 right-[25%] w-3 h-3 bg-blue-500 rounded-full animate-particle shadow-lg shadow-blue-500/50" style={{animationDelay: '3.5s'}}></div>
        </div>

        {/* Pulsing icons - more visible */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <Shield className="w-20 h-20 text-blue-500/50 animate-shield-pulse" />
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <Lock className="w-20 h-20 text-purple-500/50 animate-shield-pulse" style={{animationDelay: '1s'}} />
        </div>
        
        <div className="mx-auto max-w-6xl text-center relative z-10">
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Security Consultants
            <br />
            <span className="text-blue-500">for the AI Era.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 mb-10 leading-relaxed">
            We help organizations build security programs that work — protecting your business today while preparing for the AI-powered threats of tomorrow.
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
              View Our Services
            </Link>
          </div>

          {/* Credentials */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 rounded-full px-4 py-2 text-sm text-zinc-400">
              <CheckCircle className="h-4 w-4 text-green-500" />
              CMMC Registered
            </span>
            <span className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 rounded-full px-4 py-2 text-sm text-zinc-400">
              <CheckCircle className="h-4 w-4 text-green-500" />
              ISO 27001 Lead Auditor
            </span>
            <span className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 rounded-full px-4 py-2 text-sm text-zinc-400">
              <CheckCircle className="h-4 w-4 text-green-500" />
              CISSP Certified
            </span>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How We Help</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              From compliance programs to AI security, we provide the expertise you need to protect your organization.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-all">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors">
                <FileCheck className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">GRC Engineering</h3>
              <p className="text-zinc-400 mb-4">
                Compliance programs that actually protect you. SOC 2, ISO 27001, CMMC, FedRAMP, HIPAA.
              </p>
              <span className="text-blue-400 text-sm font-medium group-hover:underline">Learn more →</span>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-all">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors">
                <Zap className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Security</h3>
              <p className="text-zinc-400 mb-4">
                Secure the AI you&apos;re building. Threat modeling, penetration testing, and platform evaluation.
              </p>
              <span className="text-blue-400 text-sm font-medium group-hover:underline">Learn more →</span>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-all">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors">
                <Search className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI-Powered Testing</h3>
              <p className="text-zinc-400 mb-4">
                Autonomous penetration testing that finds what attackers would find — in hours, not weeks.
              </p>
              <span className="text-blue-400 text-sm font-medium group-hover:underline">Learn more →</span>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-all">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors">
                <Shield className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security Engineering</h3>
              <p className="text-zinc-400 mb-4">
                Cloud architecture, identity management, and security operations built right.
              </p>
              <span className="text-blue-400 text-sm font-medium group-hover:underline">Learn more →</span>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-all">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors">
                <Users className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Virtual CISO</h3>
              <p className="text-zinc-400 mb-4">
                Executive security leadership without the full-time cost. Strategy, oversight, and board reporting.
              </p>
              <span className="text-blue-400 text-sm font-medium group-hover:underline">Learn more →</span>
            </Link>

            <Link href="/services" className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-all">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors">
                <Lock className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Incident Response</h3>
              <p className="text-zinc-400 mb-4">
                When breaches happen, speed matters. Pre-planned response with machine-speed containment.
              </p>
              <span className="text-blue-400 text-sm font-medium group-hover:underline">Learn more →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why SecurityBlox */}
      <section className="py-20 px-6 border-t border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why SecurityBlox?</h2>
              <p className="text-zinc-400 text-lg mb-8">
                We&apos;re not just consultants — we&apos;re security engineers who understand compliance, and compliance experts who understand real threats.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">100% audit pass rate</span>
                    <p className="text-sm text-zinc-500">Every client, every framework, every time.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">AI-native approach</span>
                    <p className="text-sm text-zinc-500">We use AI to find threats faster and secure AI systems.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Vendor-neutral advice</span>
                    <p className="text-sm text-zinc-500">Recommendations based on what works, not partnerships.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Programs that last</span>
                    <p className="text-sm text-zinc-500">We build for sustainability, not just the next audit.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-blue-500 mb-2">15+</div>
                <div className="text-sm text-zinc-500">Years Experience</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-blue-500 mb-2">50+</div>
                <div className="text-sm text-zinc-500">Clients Served</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-blue-500 mb-2">100%</div>
                <div className="text-sm text-zinc-500">Audit Pass Rate</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-blue-500 mb-2">24hr</div>
                <div className="text-sm text-zinc-500">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl font-bold mb-10">Industries We Serve</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <h3 className="font-semibold">Government Contractors</h3>
              <p className="text-sm text-zinc-500 mt-1">CMMC, FedRAMP, NIST</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <h3 className="font-semibold">Healthcare</h3>
              <p className="text-sm text-zinc-500 mt-1">HIPAA, HITRUST</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <h3 className="font-semibold">SaaS Companies</h3>
              <p className="text-sm text-zinc-500 mt-1">SOC 2, ISO 27001</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <h3 className="font-semibold">Financial Services</h3>
              <p className="text-sm text-zinc-500 mt-1">PCI DSS, SOX</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to strengthen your security?</h2>
          <p className="text-lg text-zinc-400 mb-10">
            Start with a free assessment. We&apos;ll identify gaps, prioritize risks, and build a roadmap.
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
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <Image src="/logo.svg" alt="SecurityBlox" width={140} height={35} className="h-9 w-auto" />
              <div className="flex items-center gap-8 text-sm text-zinc-500">
                <Link href="/services" className="hover:text-zinc-300 transition-colors">Services</Link>
                <Link href="/about" className="hover:text-zinc-300 transition-colors">About</Link>
                <Link href="/contact" className="hover:text-zinc-300 transition-colors">Contact</Link>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-zinc-800/50">
              <p className="text-sm text-zinc-500">© 2026 SecurityBlox. All rights reserved.</p>
              <div className="flex items-center gap-6 text-sm text-zinc-500">
                <a href="https://app.termly.io/policy-viewer/policy.html?policyUUID=9f7c1277-c0e2-4bee-992d-ab681d5e0c80" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
                <a href="https://securityblox.co/terms-and-conditions/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">Terms & Conditions</a>
                <a href="https://app.termly.io/policy-viewer/policy.html?policyUUID=a65fd719-f0a4-47e9-96a7-4ec3e003655d" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
