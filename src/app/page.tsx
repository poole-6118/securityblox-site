import Image from 'next/image';
import { Lock, Shield, ChevronRight, CheckCircle, ArrowRight, FileCheck, Search, AlertTriangle, Cloud, Users, Building2, Zap, Award } from 'lucide-react';
import MobileNav from './components/MobileNav';

// Logo component using actual SVG
function Logo({ size = 'default' }: { size?: 'default' | 'small' }) {
  const height = size === 'small' ? 32 : 44;
  return (
    <Image 
      src="/logo.svg" 
      alt="SecurityBlox" 
      width={height * 4} 
      height={height} 
      className={size === 'small' ? 'h-8 w-auto' : 'h-11 w-auto'}
      priority
    />
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="/"><Logo /></a>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="/services" className="hover:text-white transition-colors">Services</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a 
            href="/assessment" 
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors btn-glow"
          >
            Free Assessment
            <ChevronRight className="h-4 w-4" />
          </a>
          <MobileNav />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center gradient-bg grid-pattern pt-20 overflow-hidden">
        {/* Animated background elements - MOBILE FRIENDLY */}
        
        {/* Morphing blobs - visible on all devices */}
        <div className="absolute top-20 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/20 blur-3xl animate-morph"></div>
        <div className="absolute bottom-20 right-0 w-64 h-64 sm:w-80 sm:h-80 bg-purple-500/20 blur-3xl animate-morph" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 blur-3xl animate-morph" style={{animationDelay: '4s'}}></div>
        
        {/* Rotating rings - ALL DEVICES */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] pointer-events-none">
          {/* Outer ring */}
          <div className="absolute inset-0 border-2 border-blue-500/20 rounded-full animate-rotate"></div>
          {/* Middle ring */}
          <div className="absolute inset-6 sm:inset-10 lg:inset-12 border border-blue-500/30 rounded-full animate-rotate-reverse"></div>
          {/* Inner ring with glow */}
          <div className="absolute inset-12 sm:inset-20 lg:inset-24 border border-blue-400/20 rounded-full animate-rotate" style={{animationDuration: '15s'}}></div>
          
          {/* Orbiting dots - visible on all */}
          <div className="absolute top-1/2 left-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50 animate-orbit" style={{animationDuration: '12s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-500 rounded-full shadow-lg shadow-purple-500/50 animate-orbit" style={{animationDuration: '18s', animationDelay: '3s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-orbit" style={{animationDuration: '25s', animationDelay: '7s'}}></div>
        </div>
        
        {/* Floating particles - ALL DEVICES */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-24 left-[5%] w-1.5 h-1.5 bg-blue-400 rounded-full shadow-sm shadow-blue-400 animate-particle"></div>
          <div className="absolute top-40 left-[15%] w-2 h-2 bg-blue-500 rounded-full shadow-sm shadow-blue-500 animate-particle" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-56 left-[8%] w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-sm shadow-cyan-400 animate-particle" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-32 right-[5%] w-1.5 h-1.5 bg-purple-400 rounded-full shadow-sm shadow-purple-400 animate-particle" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute top-48 right-[15%] w-2 h-2 bg-blue-400 rounded-full shadow-sm shadow-blue-400 animate-particle" style={{animationDelay: '1.5s'}}></div>
          <div className="absolute top-64 right-[8%] w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-sm shadow-cyan-500 animate-particle" style={{animationDelay: '2.5s'}}></div>
          <div className="absolute bottom-32 left-[20%] w-1.5 h-1.5 bg-purple-500 rounded-full shadow-sm shadow-purple-500 animate-particle" style={{animationDelay: '3s'}}></div>
          <div className="absolute bottom-48 right-[20%] w-2 h-2 bg-blue-500 rounded-full shadow-sm shadow-blue-500 animate-particle" style={{animationDelay: '3.5s'}}></div>
        </div>

        {/* Pulsing corner accents - ALL DEVICES */}
        <div className="absolute top-24 left-4 sm:left-8">
          <div className="w-8 h-8 sm:w-12 sm:h-12 border border-blue-500/30 rounded-lg animate-pulse-ring"></div>
        </div>
        <div className="absolute top-24 right-4 sm:right-8">
          <div className="w-8 h-8 sm:w-12 sm:h-12 border border-purple-500/30 rounded-lg animate-pulse-ring" style={{animationDelay: '1.5s'}}></div>
        </div>
        <div className="absolute bottom-32 left-4 sm:left-8">
          <div className="w-6 h-6 sm:w-10 sm:h-10 border border-cyan-500/30 rounded-full animate-pulse-ring" style={{animationDelay: '0.5s'}}></div>
        </div>
        <div className="absolute bottom-32 right-4 sm:right-8">
          <div className="w-6 h-6 sm:w-10 sm:h-10 border border-blue-500/30 rounded-full animate-pulse-ring" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="mx-auto max-w-6xl px-6 py-24 text-center relative z-10">
          {/* Credentials badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 animate-fadeInUp">
            <span className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 text-sm text-green-400 hover:bg-green-500/20 transition-colors">
              <CheckCircle className="h-4 w-4" />
              CMMC Registered
            </span>
            <span className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-sm text-blue-400 hover:bg-blue-500/20 transition-colors delay-100">
              <CheckCircle className="h-4 w-4" />
              ISO 27001 Lead Auditor
            </span>
            <span className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-sm text-purple-400 hover:bg-purple-500/20 transition-colors delay-200">
              <CheckCircle className="h-4 w-4" />
              CISSP Certified
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fadeInUp delay-100">
            AI Is Finding Your Vulnerabilities.
            <br />
            <span className="gradient-text">The Question Is Who&apos;s Using It.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 mb-10 leading-relaxed animate-fadeInUp delay-200">
            Attackers use AI to find gaps faster than ever. We use the same autonomous 
            techniques to find them first — before they&apos;re exploited.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fadeInUp delay-300">
            <a 
              href="#contact" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02] btn-glow animate-pulseGlow"
            >
              Get Your AI Threat Assessment
              <ArrowRight className="h-5 w-5" />
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 font-medium px-8 py-4 rounded-lg transition-all hover:bg-zinc-800/50"
            >
              View Services
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="animate-bounce mt-8">
            <ChevronRight className="h-6 w-6 text-zinc-600 rotate-90 mx-auto" />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-16 border-t border-b border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm text-zinc-500 mb-10 uppercase tracking-widest">Trusted by security-conscious organizations</p>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8 text-zinc-500">
            <div className="flex items-center gap-3 hover:text-zinc-300 transition-colors group">
              <Building2 className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Government Contractors</span>
            </div>
            <div className="flex items-center gap-3 hover:text-zinc-300 transition-colors group">
              <Shield className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Healthcare Organizations</span>
            </div>
            <div className="flex items-center gap-3 hover:text-zinc-300 transition-colors group">
              <Cloud className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="font-medium">SaaS Companies</span>
            </div>
            <div className="flex items-center gap-3 hover:text-zinc-300 transition-colors group">
              <Lock className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Financial Services</span>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section id="about" className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              The Threat Landscape Just Changed
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Autonomous attack frameworks are in live intrusions. Your defenses need to keep up.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl hover-lift bg-pulse">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6 icon-bounce">
                <Zap className="h-10 w-10 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Attacks at Machine Speed</h3>
              <p className="text-zinc-400 leading-relaxed">
                The gap between patch release and exploitation is collapsing to hours. AI attackers probe continuously while your team sleeps.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl hover-lift bg-pulse">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6 icon-bounce">
                <Search className="h-10 w-10 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Automated Discovery</h3>
              <p className="text-zinc-400 leading-relaxed">
                AI finds exposed services, misconfigurations, and vulnerable systems faster than quarterly scans. What took weeks now takes minutes.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl hover-lift bg-pulse">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6 icon-bounce">
                <AlertTriangle className="h-10 w-10 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Incidents Are Surging</h3>
              <p className="text-zinc-400 leading-relaxed">
                3x increase in AI-driven incident response engagements. IR firms are turning down retainer clients. The capacity crunch is real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-b border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-5xl font-bold text-blue-500 mb-2 stat-number">Hours</div>
              <div className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">Not Weeks to Findings</div>
            </div>
            <div className="group">
              <div className="text-5xl font-bold text-blue-500 mb-2 stat-number">3x</div>
              <div className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">AI Incident Increase</div>
            </div>
            <div className="group">
              <div className="text-5xl font-bold text-blue-500 mb-2 stat-number">100%</div>
              <div className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">Audit Pass Rate</div>
            </div>
            <div className="group">
              <div className="text-5xl font-bold text-blue-500 mb-2 stat-number">Minutes</div>
              <div className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">Patch-to-Exploit Window</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Security Built for the AI Era
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              We use AI-powered autonomous techniques to find what attackers would find — then help you fix it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1: Security Strategy */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover-lift border-glow card-shine">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <Shield className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security Strategy & Governance</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Develop and implement comprehensive security strategies aligned with your business objectives.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Security roadmap development
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Policy and procedure creation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Board-level security reporting
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Vendor risk management
                </li>
              </ul>
            </div>

            {/* Service 2: Compliance */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover-lift border-glow card-shine">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <FileCheck className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Compliance & Risk Management</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Navigate complex compliance requirements and manage organizational risk effectively.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  ISO 27001/27701 compliance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  SOC 2 audit preparation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Risk assessments & treatment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  GDPR/CCPA compliance
                </li>
              </ul>
            </div>

            {/* Service 3: AI Threat Discovery - FLAGSHIP */}
            <div className="group bg-zinc-900/50 border border-blue-500/30 rounded-2xl p-8 hover-lift border-glow card-shine relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">FLAGSHIP</div>
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <Search className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Threat Discovery</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Autonomous penetration testing that finds what attackers would find. Results in hours, not weeks.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  AI-powered attack surface discovery
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Live proof-of-concept demos
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Continuous exposure monitoring
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Executive-ready reporting
                </li>
              </ul>
            </div>

            {/* Service 4: Machine-Speed Incident Response */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover-lift border-glow card-shine">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <AlertTriangle className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Machine-Speed IR</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Contain breaches in minutes, not hours. Pre-approved containment with human accountability.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Pre-approved containment playbooks
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Automated isolation workflows
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Machine-speed tabletops
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Forensic preservation
                </li>
              </ul>
            </div>

            {/* Service 5: Cloud Security */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover-lift border-glow card-shine">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <Cloud className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Cloud Security</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Secure your cloud infrastructure across AWS, Azure, Oracle and GCP environments.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Cloud security architecture
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Configuration management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Identity & access management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Cloud compliance monitoring
                </li>
              </ul>
            </div>

            {/* Service 6: AI System Security */}
            <div className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover-lift border-glow card-shine">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <Lock className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI System Security</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Secure the AI you&apos;re building. Architecture review, platform evaluation, and agent pentesting.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  AI threat modeling
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Agent penetration testing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Platform security evaluation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  Prompt injection protection
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 border-t border-zinc-800/50 bg-gradient-to-b from-zinc-900/50 to-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.15),_transparent_70%)]"></div>
        <div className="mx-auto max-w-4xl px-6 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
            See What AI Attackers See
          </h2>
          <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
            Our AI Threat Assessment shows you exactly what&apos;s exposed. 
            Results in days, not weeks.
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-10 py-4 rounded-lg transition-all hover:scale-[1.02] text-lg btn-glow"
          >
            Schedule Your AI Threat Assessment
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-28 border-t border-zinc-800/50">
        <div className="mx-auto max-w-2xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-zinc-400">
              Tell us about your security needs and we&apos;ll follow up within 24 hours.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  className="w-full px-4 py-3.5 bg-zinc-900 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">Business Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  className="w-full px-4 py-3.5 bg-zinc-900 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="john@company.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-zinc-300 mb-2">Company</label>
              <input 
                type="text" 
                id="company" 
                name="company"
                className="w-full px-4 py-3.5 bg-zinc-900 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                placeholder="Acme Corp"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">What do you need help with?</label>
              <textarea 
                id="message" 
                name="message"
                rows={4}
                className="w-full px-4 py-3.5 bg-zinc-900 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                placeholder="Tell us about your security challenges..."
              />
            </div>
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-xl transition-all hover:scale-[1.01] btn-glow"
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
