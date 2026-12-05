import { Lock, Shield, ChevronRight, CheckCircle, ArrowRight, FileCheck, Search, AlertTriangle, Cloud, Users } from 'lucide-react';
import MobileNav from './components/MobileNav';

// Logo component for reuse
function Logo({ size = 'default' }: { size?: 'default' | 'small' }) {
  if (size === 'small') {
    return (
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
    );
  }
  
  return (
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
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Logo />
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a 
            href="#contact" 
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Free Assessment
            <ChevronRight className="h-4 w-4" />
          </a>
          <MobileNav />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center gradient-bg grid-pattern pt-20">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          {/* Credentials badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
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
            Security Engineering,
            <br />
            <span className="text-zinc-500">Not Security Theater.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 mb-10 leading-relaxed">
            We help cloud-first and regulated teams harden identity, reduce risk, 
            and achieve compliance — without slowing delivery. Expert-led. Framework-proven. Built to last.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02]"
            >
              Get Your Free Assessment
              <ArrowRight className="h-5 w-5" />
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-600 text-zinc-300 font-medium px-8 py-4 rounded-lg transition-colors"
            >
              View Services
            </a>
          </div>

          {/* Trust indicator */}
          <div className="mt-16 flex items-center justify-center gap-2 text-zinc-500">
            <div className="flex text-yellow-500">★★★★★</div>
            <span className="text-sm">Trusted by government contractors, healthcare orgs & SaaS companies</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Comprehensive Services
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              End-to-end security services that take you from assessment to certification
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1: Security Strategy */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security Strategy & Governance</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Develop and implement comprehensive security strategies aligned with your business objectives.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Security roadmap development
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Policy and procedure creation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Board-level security reporting
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Vendor risk management
                </li>
              </ul>
            </div>

            {/* Service 2: Compliance */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <FileCheck className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Compliance & Risk Management</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Navigate complex compliance requirements and manage organizational risk effectively.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  ISO 27001/27701 compliance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  SOC 2 audit preparation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Risk assessments & treatment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  GDPR/CCPA compliance
                </li>
              </ul>
            </div>

            {/* Service 3: Vulnerability Management */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Search className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Vulnerability Management</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Proactive identification and remediation of security vulnerabilities across your infrastructure.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Continuous vulnerability scanning
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Penetration testing coordination
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Patch management oversight
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Security metrics & KPIs
                </li>
              </ul>
            </div>

            {/* Service 4: Incident Response */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <AlertTriangle className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Incident Response Planning</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Prepare for and respond to security incidents with confidence and minimal business impact.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  IR plan development
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Tabletop exercises
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Breach response coordination
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Post-incident analysis
                </li>
              </ul>
            </div>

            {/* Service 5: Cloud Security */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Cloud className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Cloud Security</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Secure your cloud infrastructure across AWS, Azure, Oracle and GCP environments.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Cloud security architecture
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Configuration management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Identity & access management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Cloud compliance monitoring
                </li>
              </ul>
            </div>

            {/* Service 6: Security Awareness */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security Awareness Training</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Build a security-conscious culture through comprehensive training programs.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Custom training programs
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Phishing simulations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Security awareness campaigns
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  Role-based training
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section id="about" className="py-24 border-t border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              The SecurityBlox Advantage
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Cost-Effective Expertise</h3>
              <p className="text-zinc-400 text-sm">Access C-level security expertise without the overhead of a full-time executive salary and benefits package.</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Flexible Engagement</h3>
              <p className="text-zinc-400 text-sm">Scale services up or down based on your needs, from ongoing strategic guidance to project-based support.</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Immediate Impact</h3>
              <p className="text-zinc-400 text-sm">Hit the ground running with experienced professionals who understand security challenges across industries.</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Vendor Neutrality</h3>
              <p className="text-zinc-400 text-sm">Receive unbiased recommendations focused solely on your organization&apos;s best interests.</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Broad Perspective</h3>
              <p className="text-zinc-400 text-sm">Benefit from insights gained across multiple organizations and industry verticals.</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Compliance Ready</h3>
              <p className="text-zinc-400 text-sm">Demonstrate security leadership and governance to auditors, customers, and stakeholders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 border-t border-zinc-800/50">
        <div className="mx-auto max-w-2xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Get Your Free Assessment
            </h2>
            <p className="text-lg text-zinc-400">
              Tell us about your security needs and we&apos;ll follow up within 24 hours.
            </p>
          </div>

          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">Business Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="john@company.com"
              />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-zinc-300 mb-2">Company</label>
              <input 
                type="text" 
                id="company" 
                name="company"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Acme Corp"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">What do you need help with?</label>
              <textarea 
                id="message" 
                name="message"
                rows={4}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                placeholder="Tell us about your security challenges..."
              />
            </div>
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.01]"
            >
              Submit Request
              <ArrowRight className="h-5 w-5" />
            </button>
            <p className="text-center text-sm text-zinc-500 flex items-center justify-center gap-2">
              <Lock className="h-4 w-4" />
              Your information is secure. No spam, ever.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Logo size="small" />
            <div className="text-sm text-zinc-500">
              © 2026 SecurityBlox LLC. All rights reserved.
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
