'use client';

import Image from 'next/image';
import { ArrowRight, ChevronRight, Shield, Download, CheckCircle } from 'lucide-react';
import MobileNav from '../components/MobileNav';
import { useState } from 'react';

function Logo() {
  return (
    <Image src="/logo.svg" alt="SecurityBlox" width={176} height={44} className="h-11 w-auto" priority />
  );
}

const levels = [
  {
    num: 1,
    name: 'Initial',
    summary: 'Ad hoc and reactive; depends on individuals.',
    people: 'No clear owner; done by whoever is available.',
    process: 'Undocumented and inconsistent.',
    technology: 'Little or none, unmanaged.',
    evidence: 'Hardly any.',
    color: 'bg-red-500',
    textColor: 'text-red-400'
  },
  {
    num: 2,
    name: 'Repeatable',
    summary: 'Basics are done the same way most of the time.',
    people: 'An informal owner and some know-how.',
    process: 'Partly documented, repeated by habit.',
    technology: 'Tooling covers part of the scope.',
    evidence: 'Some records, with gaps.',
    color: 'bg-orange-500',
    textColor: 'text-orange-400'
  },
  {
    num: 3,
    name: 'Defined',
    summary: 'Documented, standardized and applied across the organization.',
    people: 'Clear owner and roles; staff are trained.',
    process: 'Documented, approved and applied across the organization.',
    technology: 'Tooling covers the agreed scope.',
    evidence: 'Policy and procedure, plus records that show they\'re followed.',
    color: 'bg-yellow-500',
    textColor: 'text-yellow-400'
  },
  {
    num: 4,
    name: 'Managed',
    summary: 'Measured with KPIs and steered on the results.',
    people: 'The owner reviews KPIs and acts on them.',
    process: 'Measured, with targets and regular reviews.',
    technology: 'Integrated and monitored, with alerts when it fails.',
    evidence: 'KPI trends, review minutes and audit results.',
    color: 'bg-green-500',
    textColor: 'text-green-400'
  },
  {
    num: 5,
    name: 'Optimized',
    summary: 'Continuously improved and largely automated.',
    people: 'Improvement is part of the job; lessons are shared.',
    process: 'Tuned from metrics, incidents and benchmarks.',
    technology: 'Automated and self-checking.',
    evidence: 'Improvement history and automated reports.',
    color: 'bg-blue-500',
    textColor: 'text-blue-400'
  }
];

const functions = [
  {
    name: 'Govern',
    description: 'Strategy, policy, budget and oversight',
    topics: ['Security Governance', 'Data Governance', 'Standards & Privacy', 'Security Budget & Finance']
  },
  {
    name: 'Identify',
    description: 'Assets, risks, threats and third parties',
    topics: ['Asset Management', 'Risk & Threats', 'Threat Intelligence', 'Third Party Risk (TPRM)']
  },
  {
    name: 'Protect',
    description: 'Controls across endpoints, network, identity, cloud, and more',
    topics: ['Endpoint & MDM', 'Network Security', 'Vulnerability Management', 'Identity & Access (IAM)', 'Cloud Security', 'Secure Development', 'Security Awareness', 'Data Loss Protection', 'Encryption', 'Physical Security', 'Mobile Security', 'Hardening', 'SaaS Security', 'IoT/OT', 'AI Security', 'Brand Protection']
  },
  {
    name: 'Detect',
    description: 'Logging, monitoring and alerting',
    topics: ['Security Logging', 'Security Monitoring']
  },
  {
    name: 'Respond & Recover',
    description: 'SOC, incident management and business continuity',
    topics: ['Security Operations (SOC)', 'Incident Management', 'BCM & Disaster Recovery']
  }
];

export default function MaturityModelPage() {
  const [activeLevel, setActiveLevel] = useState(2);
  const level = levels[activeLevel];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="/"><Logo /></a>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="/#services" className="hover:text-white transition-colors">Services</a>
            <a href="/methodology" className="hover:text-white transition-colors">Methodology</a>
            <a href="/maturity-model" className="text-white">Framework</a>
            <a href="/#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a href="/#contact" className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">
            Free Assessment
            <ChevronRight className="h-4 w-4" />
          </a>
          <MobileNav />
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 border-b border-zinc-800/50">
        <div className="mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-sm text-blue-400 mb-6">
            <Shield className="h-4 w-4" />
            Security Framework
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            The SecurityBlox <span className="text-blue-500">Maturity Model</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto mb-8">
            30 security topics across 5 functions, measured on a 5-level maturity scale. 
            One model to explain, measure, and run your security program.
          </p>
          <a
            href="#download"
            className="inline-flex items-center gap-2 border border-zinc-700 hover:border-zinc-600 text-zinc-300 font-medium px-6 py-3 rounded-lg transition-colors"
          >
            <Download className="h-5 w-5" />
            Download the Framework
          </a>
        </div>
      </section>

      {/* Maturity Levels */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4">5-Level Maturity Scale</h2>
          <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
            Each security topic is rated 1-5. The scale is consistent across all topics, 
            making it easy to compare and prioritize.
          </p>

          {/* Level Selector */}
          <div className="flex justify-center gap-2 mb-12">
            {levels.map((l, i) => (
              <button
                key={i}
                onClick={() => setActiveLevel(i)}
                className={`flex flex-col items-center px-4 py-3 rounded-xl transition-all ${
                  activeLevel === i 
                    ? 'bg-zinc-800 ring-2 ring-blue-500' 
                    : 'hover:bg-zinc-800/50'
                }`}
              >
                <div className={`w-10 h-10 ${l.color} rounded-lg flex items-center justify-center text-white font-bold text-lg mb-1`}>
                  {l.num}
                </div>
                <span className="text-xs text-zinc-400">{l.name}</span>
              </button>
            ))}
          </div>

          {/* Level Detail */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-16 h-16 ${level.color} rounded-xl flex items-center justify-center`}>
                <span className="text-white font-bold text-2xl">{level.num}</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">{level.name}</h3>
                <p className={level.textColor}>{level.summary}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-zinc-800/50 rounded-xl p-4">
                <div className="text-sm text-zinc-500 font-medium mb-2">People</div>
                <p className="text-zinc-300">{level.people}</p>
              </div>
              <div className="bg-zinc-800/50 rounded-xl p-4">
                <div className="text-sm text-zinc-500 font-medium mb-2">Process</div>
                <p className="text-zinc-300">{level.process}</p>
              </div>
              <div className="bg-zinc-800/50 rounded-xl p-4">
                <div className="text-sm text-zinc-500 font-medium mb-2">Technology</div>
                <p className="text-zinc-300">{level.technology}</p>
              </div>
              <div className="bg-zinc-800/50 rounded-xl p-4">
                <div className="text-sm text-zinc-500 font-medium mb-2">Evidence</div>
                <p className="text-zinc-300">{level.evidence}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Functions */}
      <section className="py-20 px-6 border-t border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4">5 Functions, 30 Topics</h2>
          <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
            Based on the NIST Cybersecurity Framework, covering the full scope of a security program.
          </p>

          <div className="space-y-6">
            {functions.map((fn, i) => (
              <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-500 font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{fn.name}</h3>
                    <p className="text-zinc-400">{fn.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {fn.topics.map((topic, j) => (
                    <span key={j} className="bg-zinc-800 text-zinc-300 text-sm px-3 py-1 rounded-lg">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Mapping */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4">Works With Your Compliance Needs</h2>
          <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
            The model maps to major security frameworks, so you can track compliance alongside maturity.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['SOC 2', 'ISO 27001', 'NIST 800-171 / CMMC', 'NIST CSF 2.0'].map((fw, i) => (
              <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 text-center hover:border-blue-500/50 transition-colors">
                <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-3" />
                <h3 className="font-semibold">{fw}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-6 border-t border-zinc-800/50 bg-gradient-to-b from-zinc-900/50 to-transparent">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Get the Full Framework</h2>
          <p className="text-lg text-zinc-400 mb-8 max-w-2xl mx-auto">
            Download the complete SecurityBlox Maturity Model with all 30 topics, 
            KPI definitions, and assessment templates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02]"
            >
              Request the Framework
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="/#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-600 text-zinc-300 font-medium px-8 py-4 rounded-lg transition-colors"
            >
              Book an Assessment
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-zinc-500">
          © 2026 SecurityBlox LLC. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
