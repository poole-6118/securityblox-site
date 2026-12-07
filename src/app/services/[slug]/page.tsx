import { FileCheck, Zap, Search, Shield, Users, Lock, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import MobileNav from '../../components/MobileNav';
import ServicesDropdown from '../../components/ServicesDropdown';

const services: Record<string, {
  title: string;
  tagline: string;
  description: string;
  icon: typeof FileCheck;
  features: string[];
  benefits: { title: string; description: string }[];
  cta: string;
}> = {
  'grc-engineering': {
    title: 'GRC Engineering',
    tagline: 'Compliance programs that actually protect you',
    description: 'We build governance, risk, and compliance programs that go beyond checkbox exercises. Our engineering-first approach ensures your security controls are real, measurable, and sustainable.',
    icon: FileCheck,
    features: [
      'SOC 2 Type I & II certification',
      'ISO 27001 implementation & certification',
      'CMMC Level 1-3 preparation',
      'FedRAMP authorization support',
      'HIPAA & HITRUST compliance',
      'PCI DSS assessment & remediation',
    ],
    benefits: [
      { title: '100% Audit Pass Rate', description: 'Every client, every framework, every time.' },
      { title: 'Engineering-First', description: 'We implement controls, not just document them.' },
      { title: 'Sustainable Programs', description: 'Built for continuous compliance, not just the next audit.' },
    ],
    cta: 'Start Your Compliance Journey',
  },
  'ai-security': {
    title: 'AI Security',
    tagline: 'Secure the AI you\'re building',
    description: 'As AI becomes critical infrastructure, security can\'t be an afterthought. We help you identify and mitigate risks in your AI/ML systems before they become vulnerabilities.',
    icon: Zap,
    features: [
      'AI/ML threat modeling',
      'LLM security assessment',
      'Model poisoning prevention',
      'Prompt injection testing',
      'AI platform security review',
      'AI governance frameworks',
    ],
    benefits: [
      { title: 'AI-Native Expertise', description: 'We understand both security and machine learning.' },
      { title: 'Emerging Threat Focus', description: 'Stay ahead of AI-specific attack vectors.' },
      { title: 'Practical Guidance', description: 'Actionable recommendations, not theoretical risks.' },
    ],
    cta: 'Secure Your AI Systems',
  },
  'ai-powered-testing': {
    title: 'AI-Powered Testing',
    tagline: 'Autonomous penetration testing',
    description: 'Our AI-driven penetration testing finds what attackers would find — in hours, not weeks. Continuous, comprehensive, and cost-effective security validation.',
    icon: Search,
    features: [
      'Autonomous attack simulation',
      'Continuous security validation',
      'Real-time vulnerability detection',
      'Attack path analysis',
      'Remediation prioritization',
      'Integration with CI/CD',
    ],
    benefits: [
      { title: '10x Faster', description: 'Complete assessments in hours instead of weeks.' },
      { title: 'Always-On Testing', description: 'Continuous validation, not point-in-time snapshots.' },
      { title: 'Attacker Perspective', description: 'Find what real attackers would find.' },
    ],
    cta: 'Start AI-Powered Testing',
  },
  'security-engineering': {
    title: 'Security Engineering',
    tagline: 'Cloud architecture & security operations built right',
    description: 'We design and implement security infrastructure that scales with your business. From identity management to detection engineering, we build security that works.',
    icon: Shield,
    features: [
      'Cloud security architecture',
      'Identity & access management',
      'Zero trust implementation',
      'SIEM/SOAR deployment',
      'Detection engineering',
      'Security automation',
    ],
    benefits: [
      { title: 'Production-Ready', description: 'We deploy real infrastructure, not just diagrams.' },
      { title: 'Cloud-Native', description: 'AWS, Azure, GCP — we speak them all.' },
      { title: 'Automation-First', description: 'Scale security without scaling headcount.' },
    ],
    cta: 'Build Better Security',
  },
  'virtual-ciso': {
    title: 'Virtual CISO',
    tagline: 'Executive security leadership without the full-time cost',
    description: 'Get strategic security leadership tailored to your business. Our vCISO services provide board-level guidance, program oversight, and security strategy.',
    icon: Users,
    features: [
      'Security strategy development',
      'Board & executive reporting',
      'Risk assessment & management',
      'Vendor management oversight',
      'Security program maturity',
      'Compliance roadmap planning',
    ],
    benefits: [
      { title: 'Executive Experience', description: 'CISO-level expertise on demand.' },
      { title: 'Business Alignment', description: 'Security strategy that supports growth.' },
      { title: 'Cost Effective', description: 'Fraction of full-time CISO cost.' },
    ],
    cta: 'Get Strategic Leadership',
  },
  'incident-response': {
    title: 'Incident Response',
    tagline: 'When breaches happen, speed matters',
    description: 'Pre-planned response with machine-speed containment. We help you prepare for incidents and respond effectively when they occur.',
    icon: Lock,
    features: [
      'Incident response planning',
      'Breach investigation',
      'Containment & eradication',
      'Recovery coordination',
      'Post-incident analysis',
      'Tabletop exercises',
    ],
    benefits: [
      { title: '24/7 Availability', description: 'Rapid response when you need it most.' },
      { title: 'Forensic Expertise', description: 'Understand what happened and prevent recurrence.' },
      { title: 'Business Continuity', description: 'Minimize downtime and damage.' },
    ],
    cta: 'Prepare for Incidents',
  },
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} | SecurityBlox`,
    description: service.description,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) notFound();

  const Icon = service.icon;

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
      <section className="pt-32 pb-16 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center">
              <Icon className="h-8 w-8 text-blue-500" />
            </div>
            <div>
              <Link href="/services" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                ← All Services
              </Link>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                {service.title}
              </h1>
            </div>
          </div>
          <p className="text-xl text-blue-400 mb-4">{service.tagline}</p>
          <p className="text-lg text-zinc-400 max-w-3xl">{service.description}</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8">What We Deliver</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-6 border-t border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8">Why Choose SecurityBlox</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {service.benefits.map((benefit, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-2 text-blue-400">{benefit.title}</h3>
                <p className="text-zinc-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">{service.cta}</h2>
          <p className="text-lg text-zinc-400 mb-10">
            Start with a free assessment. We'll identify gaps and build a roadmap tailored to your needs.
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
        <div className="mx-auto max-w-6xl text-center text-sm text-zinc-500">
          © 2026 SecurityBlox LLC. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
