import { Shield, Search, Zap, Cloud, Lock, FileCheck, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">SecurityBlox</Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <Link href="/services" className="text-white">Services</Link>
            <Link href="/#about" className="hover:text-white transition-colors">About</Link>
            <Link href="/#contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <Link 
            href="/#contact" 
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Get Assessment
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Security Built for the <span className="text-blue-500">AI Era</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            We use AI-powered autonomous techniques to find what attackers would find — then help you fix it before they exploit it.
          </p>
        </div>
      </section>

      {/* Flagship Service */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-3xl p-10 md:p-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">FLAGSHIP SERVICE</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">AI Threat Discovery</h2>
            <p className="text-xl text-zinc-400 mb-8 max-w-2xl">
              Autonomous penetration testing that finds what attackers would find. Results in hours, not weeks.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div>
                <h3 className="font-semibold text-lg mb-4">What We Find</h3>
                <ul className="space-y-3 text-zinc-400">
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    Email spoofing vectors (live PoC demos)
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    Exposed admin interfaces
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    Unpatched critical CVEs
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    Cloud misconfigurations
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                    Dangling DNS / subdomain takeover risks
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-4">What You Get</h3>
                <ul className="space-y-3 text-zinc-400">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    Full attack surface reconnaissance
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    Live proof-of-concept demonstrations
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    7-priority readiness scorecard
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    Executive-ready presentation
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    3 immediate actions with owners
                  </li>
                </ul>
              </div>
            </div>
            <Link 
              href="/#contact" 
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all"
            >
              Schedule Your AI Threat Assessment
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Security Services */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
            <Lock className="h-6 w-6 text-blue-500" />
            AI Security Services
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">AI System Security Review</h3>
              <p className="text-zinc-400 mb-6">
                Secure the AI you&apos;re building. Trust boundary mapping, tool permissions, data flow analysis.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  AI threat modeling
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Trust boundary analysis
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Human approval control design
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">AI Platform Evaluation</h3>
              <p className="text-zinc-400 mb-6">
                Choose AI platforms with the risks in view. Security assessment before adoption.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Platform security review
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Data handling assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Vendor risk analysis
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">AI Agent Penetration Testing</h3>
              <p className="text-zinc-400 mb-6">
                We break your AI before attackers do. Prompt injection, jailbreaking, tool abuse.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Prompt injection testing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Data exfiltration attempts
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Multi-turn attack chains
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Response & Operations */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
            <Zap className="h-6 w-6 text-blue-500" />
            Response & Operations
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Machine-Speed Incident Response</h3>
              <p className="text-zinc-400 mb-6">
                Contain breaches in minutes, not hours. Pre-approved containment playbooks with human accountability.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Pre-approved containment frameworks
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Automated isolation playbooks
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Machine-speed tabletop exercises
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Forensic preservation automation
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Attack Surface Intelligence</h3>
              <p className="text-zinc-400 mb-6">
                Your exposure changes daily. Real-time monitoring that finds new vulnerabilities as they appear.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Continuous asset discovery
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Real-time exposure alerting
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Credential leak monitoring
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Third-party risk intelligence
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Governance */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
            <FileCheck className="h-6 w-6 text-blue-500" />
            Compliance & Governance
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Compliance Acceleration</h3>
              <p className="text-zinc-400 mb-6">
                Compliance as a byproduct of real security. SOC 2, ISO 27001, CMMC, HIPAA, FedRAMP.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Gap assessments
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Audit preparation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Evidence automation
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Security Governance</h3>
              <p className="text-zinc-400 mb-6">
                Governance that enables machine-speed decisions while maintaining human accountability.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Pre-approved action tiers
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Board-level threat briefings
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Policy-to-control translation
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Cloud Security</h3>
              <p className="text-zinc-400 mb-6">
                Identity-first architecture across AWS, Azure, and GCP. Minimize blast radius.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Least-privilege IAM
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Zero-trust architecture
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Blast radius analysis
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to see what attackers see?</h2>
          <p className="text-lg text-zinc-400 mb-10">
            Start with an AI Threat Assessment. Results in days, not weeks.
          </p>
          <Link 
            href="/#contact" 
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-10 py-4 rounded-lg transition-all text-lg"
          >
            Schedule Your Assessment
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl text-center text-zinc-500 text-sm">
          © 2026 SecurityBlox. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
