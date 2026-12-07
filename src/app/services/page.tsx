import { Shield, Search, Zap, Cloud, Lock, FileCheck, AlertTriangle, CheckCircle, ArrowRight, Award, Users, Building2 } from 'lucide-react';
import MobileNav from '../components/MobileNav';
import ServicesDropdown from '../components/ServicesDropdown';
import Link from 'next/link';
import Image from 'next/image';

export default function ServicesPage() {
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
            <ServicesDropdown />
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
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
        <div className="mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-sm text-blue-400 mb-6">
            <Award className="h-4 w-4" />
            GRC Engineering Excellence
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Security & Compliance <span className="text-blue-500">Engineering</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            We build security programs that pass audits and stop threats. Framework-proven methodology, expert execution, lasting results.
          </p>
        </div>
      </section>

      {/* GRC Engineering - Primary Focus */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <FileCheck className="h-6 w-6 text-blue-500" />
            GRC Engineering
          </h2>
          <p className="text-zinc-400 mb-10 max-w-2xl">
            Governance, Risk, and Compliance programs engineered for real security — not just audit checkboxes.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* SOC 2 */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Shield className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold">SOC 2</h3>
              </div>
              <p className="text-zinc-400 mb-6">
                Type I and Type II readiness, audit preparation, and ongoing compliance management.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Gap assessment & roadmap
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Policy & control development
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Evidence collection & automation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Auditor coordination
                </li>
              </ul>
            </div>

            {/* ISO 27001 */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Award className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold">ISO 27001</h3>
              </div>
              <p className="text-zinc-400 mb-6">
                ISMS implementation, certification readiness, and surveillance audit support.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  ISMS design & implementation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Risk assessment methodology
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Statement of Applicability
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Internal audit program
                </li>
              </ul>
            </div>

            {/* CMMC */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold">CMMC</h3>
              </div>
              <p className="text-zinc-400 mb-6">
                DoD contractor compliance — Level 1 through Level 3 preparation and assessment readiness.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  NIST 800-171 implementation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  SPRS score improvement
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  SSP & POA&M development
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  C3PAO assessment prep
                </li>
              </ul>
            </div>

            {/* FedRAMP */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Cloud className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold">FedRAMP</h3>
              </div>
              <p className="text-zinc-400 mb-6">
                Cloud service authorization for federal markets — advisory and documentation support.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Readiness assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  SSP documentation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  3PAO coordination
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  ConMon program
                </li>
              </ul>
            </div>

            {/* HIPAA */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold">HIPAA</h3>
              </div>
              <p className="text-zinc-400 mb-6">
                Healthcare data protection — security rule compliance and risk analysis.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Security risk assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Policy development
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  BAA management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Incident response planning
                </li>
              </ul>
            </div>

            {/* Privacy */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Lock className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold">Privacy Programs</h3>
              </div>
              <p className="text-zinc-400 mb-6">
                GDPR, CCPA, and state privacy law compliance programs.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Data mapping & inventory
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Privacy impact assessments
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  DSR process design
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Vendor management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Engineering */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <Shield className="h-6 w-6 text-blue-500" />
            Security Engineering
          </h2>
          <p className="text-zinc-400 mb-10 max-w-2xl">
            Technical security implementation — cloud architecture, identity, and infrastructure hardening.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Cloud Security Architecture</h3>
              <p className="text-zinc-400 mb-6">
                AWS, Azure, GCP security design and implementation.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Landing zone design
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Security baseline configuration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Network segmentation
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Identity & Access Management</h3>
              <p className="text-zinc-400 mb-6">
                Zero-trust identity architecture and least-privilege access.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  SSO & MFA implementation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Privileged access management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Access review automation
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Security Operations</h3>
              <p className="text-zinc-400 mb-6">
                Detection, response, and continuous monitoring programs.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  SIEM deployment & tuning
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Incident response playbooks
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Vulnerability management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AI-Powered Capabilities - Differentiator */}
      <section className="py-16 px-6 border-t border-zinc-800/50 bg-gradient-to-b from-blue-500/5 to-transparent">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="h-6 w-6 text-blue-500" />
            <h2 className="text-2xl font-bold">AI-Powered Capabilities</h2>
            <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-2 py-1 rounded">NEW</span>
          </div>
          <p className="text-zinc-400 mb-10 max-w-2xl">
            Augment traditional GRC with AI-powered threat discovery and security testing.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/50 border border-blue-500/30 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-3">AI Threat Discovery</h3>
              <p className="text-zinc-400 mb-6">
                Autonomous penetration testing that finds what attackers would find — in hours, not weeks.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Continuous attack surface monitoring
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Live proof-of-concept demonstrations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Executive-ready threat briefings
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-blue-500/30 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-3">AI System Security</h3>
              <p className="text-zinc-400 mb-6">
                Secure the AI systems you&apos;re building — threat modeling, platform evaluation, agent testing.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  AI threat modeling
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Prompt injection testing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Agent penetration testing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* vCISO */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-900/50 border border-zinc-800 rounded-3xl p-10 md:p-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Virtual CISO</h2>
                <p className="text-zinc-400 mb-6 text-lg">
                  Executive security leadership without the full-time cost. Strategic guidance, board reporting, and security program oversight.
                </p>
                <ul className="space-y-3 text-zinc-400">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    Security strategy & roadmap development
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    Board and executive reporting
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    Vendor risk management oversight
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    Incident response leadership
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    Compliance program management
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-32 h-32 bg-blue-500/10 rounded-full mb-6">
                  <Users className="h-16 w-16 text-blue-500" />
                </div>
                <p className="text-zinc-500">Flexible engagement models — retainer, project, or advisory</p>
              </div>
            </div>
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
          <Link 
            href="/assessment" 
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-10 py-4 rounded-lg transition-all text-lg"
          >
            Get Your Free Assessment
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
