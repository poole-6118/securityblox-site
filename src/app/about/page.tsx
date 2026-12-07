import { CheckCircle, Award, Users, Shield, ArrowRight } from 'lucide-react';
import MobileNav from '../components/MobileNav';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <Image src="/logo.svg" alt="SecurityBlox" width={176} height={44} className="h-11 w-auto" priority />
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <Link href="/about" className="text-white">About</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <Link 
            href="/assessment" 
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Free Assessment
          </Link>
          <MobileNav />
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            About <span className="text-blue-500">SecurityBlox</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl">
            Expert-led security consulting for organizations that take compliance seriously.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-zinc-400 text-lg mb-6">
                We believe security programs should actually protect organizations — not just check boxes for auditors.
              </p>
              <p className="text-zinc-400 text-lg">
                SecurityBlox combines deep compliance expertise with real-world security engineering to build programs that pass audits <em>and</em> stop threats.
              </p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">Why We&apos;re Different</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <span className="text-zinc-400">Framework-proven methodology, not generic templates</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <span className="text-zinc-400">Security engineers who understand compliance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <span className="text-zinc-400">100% audit pass rate across all engagements</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <span className="text-zinc-400">Vendor-neutral recommendations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-10 text-center">Credentials & Certifications</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 text-center">
              <Award className="h-10 w-10 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">CMMC Registered</h3>
              <p className="text-sm text-zinc-500">Provider Organization</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 text-center">
              <Shield className="h-10 w-10 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">ISO 27001</h3>
              <p className="text-sm text-zinc-500">Lead Auditor Certified</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 text-center">
              <Shield className="h-10 w-10 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">CISSP</h3>
              <p className="text-sm text-zinc-500">Certified Professional</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 text-center">
              <Shield className="h-10 w-10 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">CISM</h3>
              <p className="text-sm text-zinc-500">Certified Manager</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-10 text-center">Industries We Serve</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="font-semibold">Government Contractors</h3>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="font-semibold">Healthcare</h3>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="font-semibold">Financial Services</h3>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="font-semibold">SaaS Companies</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to work together?</h2>
          <p className="text-lg text-zinc-400 mb-10">
            Let&apos;s discuss your security and compliance needs.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-10 py-4 rounded-lg transition-all text-lg"
          >
            Get In Touch
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-zinc-500">© 2026 SecurityBlox. All rights reserved.</p>
            <div className="flex items-center gap-6 text-sm text-zinc-500">
              <a href="https://app.termly.io/policy-viewer/policy.html?policyUUID=9f7c1277-c0e2-4bee-992d-ab681d5e0c80" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
              <a href="https://securityblox.co/terms-and-conditions/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">Terms & Conditions</a>
              <a href="https://app.termly.io/policy-viewer/policy.html?policyUUID=a65fd719-f0a4-47e9-96a7-4ec3e003655d" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
