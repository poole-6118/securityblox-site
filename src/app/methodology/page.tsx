'use client';

import Image from 'next/image';
import { ArrowRight, ChevronRight, Building2, Search, Shield, BarChart3, Settings, CheckCircle, FileText } from 'lucide-react';
import MobileNav from '../components/MobileNav';
import { useState } from 'react';

function Logo() {
  return (
    <Image src="/logo.svg" alt="SecurityBlox" width={176} height={44} className="h-11 w-auto" priority />
  );
}

const steps = [
  {
    num: 1,
    name: 'Understand',
    subtitle: 'the business context',
    description: 'Objectives and threats are confirmed or updated. Everything else depends on them, so the cycle starts here.',
    why: 'Security exists to protect the business. When objectives or threats change, priorities change too.',
    cadence: 'Yearly, and after major change',
    who: 'CISO with the executive team',
    icon: Building2,
    color: 'from-blue-600 to-blue-700'
  },
  {
    num: 2,
    name: 'Assess',
    subtitle: 'every topic',
    description: 'Each owner rates their topic against the scale, with evidence, in a short workshop.',
    why: 'Ratings without evidence drift upward and lose the board\'s trust.',
    cadence: 'Yearly',
    who: 'Topic owners, run by GRC',
    icon: Search,
    color: 'from-indigo-600 to-indigo-700'
  },
  {
    num: 3,
    name: 'Measure',
    subtitle: 'with KPIs',
    description: 'Owners deliver their topic\'s KPI values every period.',
    why: 'KPIs show whether a rating still holds between assessments.',
    cadence: 'Monthly',
    who: 'Topic owners',
    icon: BarChart3,
    color: 'from-violet-600 to-violet-700'
  },
  {
    num: 4,
    name: 'Plan',
    subtitle: 'the next steps',
    description: 'Targets, gaps and initiatives are set and tied to the budget.',
    why: 'Without a plan, gaps stay open and money follows the loudest request.',
    cadence: 'Yearly, with the budget cycle',
    who: 'CISO with the CIO',
    icon: FileText,
    color: 'from-purple-600 to-purple-700'
  },
  {
    num: 5,
    name: 'Manage',
    subtitle: 'the work',
    description: 'Initiatives run, risks are treated and findings are closed.',
    why: 'This is where maturity actually moves.',
    cadence: 'Continuous',
    who: 'Initiative and risk owners',
    icon: Settings,
    color: 'from-fuchsia-600 to-fuchsia-700'
  },
  {
    num: 6,
    name: 'Check',
    subtitle: 'that it worked',
    description: 'Results are tested: audits, pentests, control checks and KPI trends.',
    why: 'Independent checks keep the model honest.',
    cadence: 'Quarterly',
    who: 'GRC and internal audit',
    icon: CheckCircle,
    color: 'from-pink-600 to-pink-700'
  },
  {
    num: 7,
    name: 'Report',
    subtitle: 'to leadership',
    description: 'Management gets the working detail; the board gets posture and decisions.',
    why: 'Reporting closes the loop and secures the next round of support.',
    cadence: 'Monthly to management, quarterly to the board',
    who: 'CISO',
    icon: FileText,
    color: 'from-rose-600 to-rose-700'
  }
];

export default function MethodologyPage() {
  const [activeStep, setActiveStep] = useState(0);
  const step = steps[activeStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="/"><Logo /></a>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="/#services" className="hover:text-white transition-colors">Services</a>
            <a href="/methodology" className="text-white">Methodology</a>
            <a href="/maturity-model" className="hover:text-white transition-colors">Framework</a>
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
            Our Methodology
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            The 7-Step <span className="text-blue-500">Security Cycle</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            A proven, repeatable framework for building, measuring, and continuously improving your security program.
          </p>
        </div>
      </section>

      {/* Interactive Cycle */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          {/* Cycle Visualization */}
          <div className="relative mb-16">
            {/* Circular layout for desktop */}
            <div className="hidden lg:block relative w-[500px] h-[500px] mx-auto">
              {/* Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/30">
                <span className="text-white font-bold text-lg text-center leading-tight">Security<br/>Program</span>
              </div>
              
              {/* Steps around the circle */}
              {steps.map((s, i) => {
                const angle = (i * 360 / 7 - 90) * (Math.PI / 180);
                const radius = 200;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const StepIcon = s.icon;
                
                return (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`absolute w-20 h-20 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 ${
                      activeStep === i 
                        ? 'bg-gradient-to-br ' + s.color + ' scale-110 shadow-xl' 
                        : 'bg-zinc-800 hover:bg-zinc-700'
                    }`}
                    style={{
                      left: `calc(50% + ${x}px - 40px)`,
                      top: `calc(50% + ${y}px - 40px)`,
                    }}
                  >
                    <StepIcon className={`h-6 w-6 ${activeStep === i ? 'text-white' : 'text-zinc-400'}`} />
                    <span className={`text-xs font-medium mt-1 ${activeStep === i ? 'text-white' : 'text-zinc-400'}`}>
                      {s.name}
                    </span>
                  </button>
                );
              })}
              
              {/* Connecting lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 500">
                <circle cx="250" cy="250" r="200" fill="none" stroke="rgba(59,130,246,0.2)" strokeWidth="2" strokeDasharray="10 5" />
              </svg>
            </div>

            {/* Linear layout for mobile */}
            <div className="lg:hidden flex overflow-x-auto gap-3 pb-4 -mx-6 px-6 scrollbar-hide">
              {steps.map((s, i) => {
                const StepIcon = s.icon;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`flex-shrink-0 w-20 h-20 rounded-2xl flex flex-col items-center justify-center transition-all ${
                      activeStep === i 
                        ? 'bg-gradient-to-br ' + s.color + ' scale-105' 
                        : 'bg-zinc-800'
                    }`}
                  >
                    <StepIcon className={`h-6 w-6 ${activeStep === i ? 'text-white' : 'text-zinc-400'}`} />
                    <span className={`text-xs font-medium mt-1 ${activeStep === i ? 'text-white' : 'text-zinc-400'}`}>
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step Detail */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                <Icon className="h-7 w-7 text-white" />
              </div>
              <div>
                <div className="text-sm text-blue-400 font-medium">Step {step.num} of 7</div>
                <h2 className="text-2xl font-bold">
                  {step.name} <span className="text-zinc-500 font-normal">{step.subtitle}</span>
                </h2>
              </div>
            </div>

            <p className="text-lg text-zinc-300 mb-6">{step.description}</p>

            <div className="bg-zinc-800/50 rounded-xl p-4 mb-6">
              <div className="text-sm text-blue-400 font-medium mb-1">Why it matters</div>
              <p className="text-zinc-400">{step.why}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-zinc-500 mb-1">Cadence</div>
                <div className="text-zinc-300">{step.cadence}</div>
              </div>
              <div>
                <div className="text-sm text-zinc-500 mb-1">Responsible</div>
                <div className="text-zinc-300">{step.who}</div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-700">
              <button
                onClick={() => setActiveStep(activeStep === 0 ? 6 : activeStep - 1)}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                ← Previous Step
              </button>
              <button
                onClick={() => setActiveStep(activeStep === 6 ? 0 : activeStep + 1)}
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Next Step →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 border-t border-zinc-800/50 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why This Approach Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Measurable Progress</h3>
              <p className="text-zinc-400">Every topic has KPIs. You always know where you stand and where you're headed.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Business Aligned</h3>
              <p className="text-zinc-400">Security tied to business objectives. The board understands the value.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Continuous Improvement</h3>
              <p className="text-zinc-400">Not a one-time audit. A living cycle that keeps your program moving forward.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to implement this methodology?</h2>
          <p className="text-lg text-zinc-400 mb-8">
            Let's assess where you are and build a roadmap to where you need to be.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02]"
          >
            Get Your Free Assessment
            <ArrowRight className="h-5 w-5" />
          </a>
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
