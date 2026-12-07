'use client';

import Image from 'next/image';
import { useState, useMemo } from 'react';
import { 
  ChevronRight, 
  ChevronLeft,
  Shield, 
  Target,
  Search,
  Lock,
  Eye,
  Zap,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Mail,
  BarChart3,
  ArrowRight,
  Download
} from 'lucide-react';
import MobileNav from '../components/MobileNav';

function Logo() {
  return (
    <Image src="/logo.svg" alt="SecurityBlox" width={176} height={44} className="h-11 w-auto" priority />
  );
}

// Assessment data structure
const assessmentFunctions = [
  {
    id: 'govern',
    name: 'Govern',
    icon: Target,
    color: 'from-blue-600 to-blue-700',
    bgColor: 'bg-blue-500/10',
    textColor: 'text-blue-400',
    description: 'Establish and maintain security governance, policies, and oversight',
    topics: [
      { id: 'security-governance', name: 'Security Governance', description: 'Security leadership, policies, and organizational structure' },
      { id: 'data-governance', name: 'Data Governance', description: 'Data classification, ownership, and lifecycle management' },
      { id: 'standards-privacy', name: 'Standards & Privacy', description: 'Compliance with regulations and privacy requirements' },
      { id: 'security-budget', name: 'Security Budget', description: 'Security investment planning and resource allocation' },
    ]
  },
  {
    id: 'identify',
    name: 'Identify',
    icon: Search,
    color: 'from-indigo-600 to-indigo-700',
    bgColor: 'bg-indigo-500/10',
    textColor: 'text-indigo-400',
    description: 'Understand your environment, assets, and risk landscape',
    topics: [
      { id: 'asset-management', name: 'Asset Management', description: 'Hardware, software, and data asset inventory' },
      { id: 'risk-threats', name: 'Risk & Threats', description: 'Risk assessment and threat modeling processes' },
      { id: 'threat-intelligence', name: 'Threat Intelligence', description: 'External threat monitoring and intelligence feeds' },
      { id: 'third-party-risk', name: 'Third Party Risk', description: 'Vendor and supply chain risk management' },
    ]
  },
  {
    id: 'protect',
    name: 'Protect',
    icon: Lock,
    color: 'from-violet-600 to-violet-700',
    bgColor: 'bg-violet-500/10',
    textColor: 'text-violet-400',
    description: 'Implement safeguards to protect critical systems and data',
    topics: [
      { id: 'endpoint-mdm', name: 'Endpoint & MDM', description: 'Endpoint protection and mobile device management' },
      { id: 'network-security', name: 'Network Security', description: 'Firewalls, segmentation, and network controls' },
      { id: 'vulnerability-management', name: 'Vulnerability Management', description: 'Scanning, patching, and remediation processes' },
      { id: 'identity-access', name: 'Identity & Access', description: 'Identity management, authentication, and authorization' },
      { id: 'cloud-security', name: 'Cloud Security', description: 'Cloud configuration and security controls' },
      { id: 'secure-development', name: 'Secure Development', description: 'Secure SDLC and application security' },
      { id: 'security-awareness', name: 'Security Awareness', description: 'Employee training and security culture' },
      { id: 'dlp', name: 'Data Loss Protection', description: 'DLP controls and data exfiltration prevention' },
      { id: 'encryption', name: 'Encryption', description: 'Data encryption at rest and in transit' },
      { id: 'physical-security', name: 'Physical Security', description: 'Physical access controls and facility security' },
      { id: 'mobile-security', name: 'Mobile Security', description: 'Mobile application and device security' },
      { id: 'hardening', name: 'Hardening', description: 'System and configuration hardening' },
      { id: 'saas-security', name: 'SaaS Security', description: 'SaaS application security and governance' },
      { id: 'iot-ot', name: 'IoT/OT', description: 'IoT and operational technology security' },
      { id: 'ai-security', name: 'AI Security', description: 'AI/ML security and governance' },
      { id: 'brand-protection', name: 'Brand Protection', description: 'Brand monitoring and anti-fraud measures' },
    ]
  },
  {
    id: 'detect',
    name: 'Detect',
    icon: Eye,
    color: 'from-purple-600 to-purple-700',
    bgColor: 'bg-purple-500/10',
    textColor: 'text-purple-400',
    description: 'Detect threats and anomalies through monitoring and analysis',
    topics: [
      { id: 'security-logging', name: 'Security Logging', description: 'Log collection, retention, and analysis' },
      { id: 'security-monitoring', name: 'Security Monitoring', description: 'SIEM, alerting, and threat detection' },
    ]
  },
  {
    id: 'respond',
    name: 'Respond & Recover',
    icon: Zap,
    color: 'from-fuchsia-600 to-fuchsia-700',
    bgColor: 'bg-fuchsia-500/10',
    textColor: 'text-fuchsia-400',
    description: 'Respond to incidents and recover from disruptions',
    topics: [
      { id: 'security-operations', name: 'Security Operations', description: 'SOC capabilities and security operations' },
      { id: 'incident-management', name: 'Incident Management', description: 'Incident response planning and execution' },
      { id: 'bcm-dr', name: 'BCM & Disaster Recovery', description: 'Business continuity and disaster recovery' },
    ]
  }
];

const maturityLevels = [
  { level: 1, name: 'Initial', description: 'Ad-hoc, reactive, limited documentation', color: 'bg-red-500' },
  { level: 2, name: 'Developing', description: 'Some processes defined, inconsistently applied', color: 'bg-orange-500' },
  { level: 3, name: 'Defined', description: 'Documented, standardized, consistently applied', color: 'bg-yellow-500' },
  { level: 4, name: 'Managed', description: 'Measured, monitored, regularly reviewed', color: 'bg-lime-500' },
  { level: 5, name: 'Optimized', description: 'Continuously improved, industry-leading', color: 'bg-green-500' },
];

type Ratings = { [key: string]: number };

type AssessmentState = 'intro' | 'assessment' | 'email' | 'results';

export default function AssessmentPage() {
  const [state, setState] = useState<AssessmentState>('intro');
  const [currentFunctionIndex, setCurrentFunctionIndex] = useState(0);
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [ratings, setRatings] = useState<Ratings>({});
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [emailError, setEmailError] = useState('');
  const [userComments, setUserComments] = useState('');

  // Calculate totals
  const totalTopics = useMemo(() => 
    assessmentFunctions.reduce((acc, fn) => acc + fn.topics.length, 0), 
    []
  );

  const completedTopics = useMemo(() => 
    Object.keys(ratings).length, 
    [ratings]
  );

  // Get current position info
  const currentFunction = assessmentFunctions[currentFunctionIndex];
  const currentTopic = currentFunction?.topics[currentTopicIndex];

  // Calculate overall progress
  const getOverallTopicIndex = () => {
    let count = 0;
    for (let i = 0; i < currentFunctionIndex; i++) {
      count += assessmentFunctions[i].topics.length;
    }
    return count + currentTopicIndex;
  };

  // Navigate to next topic
  const goNext = () => {
    if (currentTopicIndex < currentFunction.topics.length - 1) {
      setCurrentTopicIndex(currentTopicIndex + 1);
    } else if (currentFunctionIndex < assessmentFunctions.length - 1) {
      setCurrentFunctionIndex(currentFunctionIndex + 1);
      setCurrentTopicIndex(0);
    } else {
      // Assessment complete, go to email capture
      setState('email');
    }
  };

  // Navigate to previous topic
  const goPrev = () => {
    if (currentTopicIndex > 0) {
      setCurrentTopicIndex(currentTopicIndex - 1);
    } else if (currentFunctionIndex > 0) {
      setCurrentFunctionIndex(currentFunctionIndex - 1);
      setCurrentTopicIndex(assessmentFunctions[currentFunctionIndex - 1].topics.length - 1);
    }
  };

  // Handle rating selection
  const handleRating = (topicId: string, level: number) => {
    setRatings(prev => ({ ...prev, [topicId]: level }));
  };

  // Validate and submit email
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailError('');
    
    // Calculate results for HubSpot
    const { functionScores, overallScore, gaps } = calculateResults();
    
    // Send to HubSpot (non-blocking)
    try {
      fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          company,
          overallScore,
          maturityLevel: getMaturityLabel(overallScore),
          topGaps: gaps.slice(0, 5).map(g => ({ name: g.name, function: g.function, rating: g.rating })),
          functionScores: functionScores.map(f => ({ name: f.name, score: f.score })),
          userComments: userComments || null,
        }),
      }).catch(err => console.error('HubSpot sync error:', err));
    } catch (err) {
      console.error('HubSpot sync error:', err);
    }
    
    setState('results');
  };

  // Calculate results
  const calculateResults = () => {
    const functionScores = assessmentFunctions.map(fn => {
      const fnRatings = fn.topics.map(t => ratings[t.id] || 0).filter(r => r > 0);
      const avg = fnRatings.length > 0 
        ? fnRatings.reduce((a, b) => a + b, 0) / fnRatings.length 
        : 0;
      return { ...fn, score: avg, ratings: fnRatings };
    });

    const allRatings = Object.values(ratings);
    const overallScore = allRatings.length > 0 
      ? allRatings.reduce((a, b) => a + b, 0) / allRatings.length 
      : 0;

    const gaps = assessmentFunctions.flatMap(fn => 
      fn.topics
        .filter(t => (ratings[t.id] || 0) < 3)
        .map(t => ({ ...t, rating: ratings[t.id] || 0, function: fn.name }))
    ).sort((a, b) => a.rating - b.rating);

    return { functionScores, overallScore, gaps };
  };

  // Get maturity label
  const getMaturityLabel = (score: number) => {
    if (score >= 4.5) return 'Optimized';
    if (score >= 3.5) return 'Managed';
    if (score >= 2.5) return 'Defined';
    if (score >= 1.5) return 'Developing';
    return 'Initial';
  };

  const getMaturityColor = (score: number) => {
    if (score >= 4.5) return 'text-green-400';
    if (score >= 3.5) return 'text-lime-400';
    if (score >= 2.5) return 'text-yellow-400';
    if (score >= 1.5) return 'text-orange-400';
    return 'text-red-400';
  };

  // Render intro screen
  const renderIntro = () => (
    <section className="pt-32 pb-20 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-sm text-blue-400 mb-6">
          <Shield className="h-4 w-4" />
          Free Assessment
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Security Program <span className="text-blue-500">Assessment</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
          Evaluate your security maturity across 30 topics in 5-10 minutes. 
          Get a personalized gap report with actionable recommendations.
        </p>

        {/* What you'll get */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12 text-left">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-blue-500" />
            </div>
            <h3 className="font-semibold mb-2">Maturity Score</h3>
            <p className="text-sm text-zinc-400">Overall score and function-by-function breakdown</p>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
              <AlertTriangle className="h-6 w-6 text-blue-500" />
            </div>
            <h3 className="font-semibold mb-2">Gap Analysis</h3>
            <p className="text-sm text-zinc-400">Identify your top security gaps and priorities</p>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-blue-500" />
            </div>
            <h3 className="font-semibold mb-2">Recommendations</h3>
            <p className="text-sm text-zinc-400">Actionable next steps tailored to your results</p>
          </div>
        </div>

        {/* Assessment overview */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-8 text-left">
          <h3 className="text-lg font-semibold mb-4">What we'll assess:</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {assessmentFunctions.map(fn => {
              const Icon = fn.icon;
              return (
                <div key={fn.id} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${fn.color} flex items-center justify-center`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium">{fn.name}</div>
                    <div className="text-sm text-zinc-500">{fn.topics.length} topics</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => setState('assessment')}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all hover:scale-[1.02] text-lg"
        >
          Start Assessment
          <ArrowRight className="h-5 w-5" />
        </button>
        <p className="text-sm text-zinc-500 mt-4">Takes 5-10 minutes • No signup required to start</p>
      </div>
    </section>
  );

  // Render assessment screen
  const renderAssessment = () => {
    const Icon = currentFunction.icon;
    const progress = ((getOverallTopicIndex() + 1) / totalTopics) * 100;
    const currentRating = ratings[currentTopic.id] || 0;

    return (
      <section className="pt-24 pb-20 px-6">
        <div className="mx-auto max-w-4xl">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-zinc-400 mb-2">
              <span>{currentFunction.name}</span>
              <span>{getOverallTopicIndex() + 1} of {totalTopics}</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-blue-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Function pills */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {assessmentFunctions.map((fn, i) => {
              const FnIcon = fn.icon;
              const fnCompleted = fn.topics.every(t => ratings[t.id]);
              const fnCurrent = i === currentFunctionIndex;
              return (
                <button
                  key={fn.id}
                  onClick={() => {
                    setCurrentFunctionIndex(i);
                    setCurrentTopicIndex(0);
                  }}
                  className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    fnCurrent 
                      ? `bg-gradient-to-r ${fn.color} text-white` 
                      : fnCompleted 
                        ? 'bg-zinc-800 text-green-400'
                        : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {fnCompleted ? <CheckCircle className="h-4 w-4" /> : <FnIcon className="h-4 w-4" />}
                  {fn.name}
                </button>
              );
            })}
          </div>

          {/* Topic card */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            {/* Topic header */}
            <div className="flex items-start gap-4 mb-8">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${currentFunction.color} flex items-center justify-center flex-shrink-0`}>
                <Icon className="h-7 w-7 text-white" />
              </div>
              <div>
                <div className={`text-sm ${currentFunction.textColor} font-medium mb-1`}>
                  {currentFunction.name} • Topic {currentTopicIndex + 1} of {currentFunction.topics.length}
                </div>
                <h2 className="text-2xl font-bold mb-2">{currentTopic.name}</h2>
                <p className="text-zinc-400">{currentTopic.description}</p>
              </div>
            </div>

            {/* Rating question */}
            <div className="mb-8">
              <h3 className="text-lg font-medium mb-4">
                How would you rate your organization's maturity in this area?
              </h3>

              {/* Rating options */}
              <div className="space-y-3">
                {maturityLevels.map(level => (
                  <button
                    key={level.level}
                    onClick={() => handleRating(currentTopic.id, level.level)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                      currentRating === level.level
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-zinc-700 bg-zinc-800/50 hover:border-zinc-600'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${level.color} flex items-center justify-center font-bold text-white`}>
                      {level.level}
                    </div>
                    <div className="text-left flex-1">
                      <div className="font-medium">{level.name}</div>
                      <div className="text-sm text-zinc-400">{level.description}</div>
                    </div>
                    {currentRating === level.level && (
                      <CheckCircle className="h-6 w-6 text-blue-500" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-zinc-700">
              <button
                onClick={goPrev}
                disabled={currentFunctionIndex === 0 && currentTopicIndex === 0}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-5 w-5" />
                Previous
              </button>

              <div className="text-sm text-zinc-500">
                {completedTopics} of {totalTopics} rated
              </div>

              <button
                onClick={goNext}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
              >
                {getOverallTopicIndex() === totalTopics - 1 ? 'Finish' : 'Next'}
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Skip to results (if enough completed) */}
          {completedTopics >= 10 && (
            <div className="text-center mt-6">
              <button
                onClick={() => setState('email')}
                className="text-sm text-zinc-400 hover:text-blue-400 transition-colors"
              >
                Skip to results ({completedTopics} topics rated)
              </button>
            </div>
          )}
        </div>
      </section>
    );
  };

  // Render email capture screen
  const renderEmailCapture = () => (
    <section className="pt-32 pb-20 px-6">
      <div className="mx-auto max-w-xl text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Mail className="h-10 w-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold mb-4">Almost there!</h2>
        <p className="text-lg text-zinc-400 mb-8">
          Enter your email to receive your personalized security maturity report.
        </p>

        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work email address"
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
              required
            />
            {emailError && (
              <p className="text-red-400 text-sm mt-2">{emailError}</p>
            )}
          </div>
          <div>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company name (optional)"
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <textarea
              value={userComments}
              onChange={(e) => setUserComments(e.target.value)}
              placeholder="Any additional context? (e.g., industry, compliance requirements, upcoming initiatives...)"
              className="w-full h-24 px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
            <p className="text-xs text-zinc-500 mt-1 text-left">Optional notes will be included in your report</p>
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-all hover:scale-[1.02]"
          >
            View My Results
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>

        <p className="text-sm text-zinc-500 mt-6">
          We'll send you a copy of your report. No spam, unsubscribe anytime.
        </p>
      </div>
    </section>
  );

  // Render results screen
  const renderResults = () => {
    const { functionScores, overallScore, gaps } = calculateResults();
    const topGaps = gaps.slice(0, 5);
    const maxScore = 5;

    return (
      <section className="pt-28 pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 text-sm text-green-400 mb-6">
              <CheckCircle className="h-4 w-4" />
              Assessment Complete
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Your Security Maturity <span className="text-blue-500">Report</span>
            </h1>
            <p className="text-xl text-zinc-400">
              Based on your assessment of {completedTopics} security topics
            </p>
          </div>

          {/* Overall Score Card */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Score circle */}
              <div className="text-center">
                <div className="relative w-48 h-48 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      fill="none"
                      stroke="rgb(39, 39, 42)"
                      strokeWidth="12"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      fill="none"
                      stroke="url(#scoreGradient)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={`${(overallScore / maxScore) * 553} 553`}
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold">{overallScore.toFixed(1)}</span>
                    <span className="text-zinc-400">out of 5</span>
                  </div>
                </div>
                <div className={`text-xl font-semibold mt-4 ${getMaturityColor(overallScore)}`}>
                  {getMaturityLabel(overallScore)} Maturity
                </div>
              </div>

              {/* Score breakdown */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Maturity by Function</h3>
                <div className="space-y-4">
                  {functionScores.map(fn => {
                    const Icon = fn.icon;
                    return (
                      <div key={fn.id}>
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${fn.textColor}`} />
                            <span className="text-sm font-medium">{fn.name}</span>
                          </div>
                          <span className={`text-sm font-medium ${getMaturityColor(fn.score)}`}>
                            {fn.score.toFixed(1)}
                          </span>
                        </div>
                        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${fn.color} transition-all duration-1000`}
                            style={{ width: `${(fn.score / maxScore) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Maturity Level Legend */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-8">
            <h3 className="text-lg font-semibold mb-4">Understanding Maturity Levels</h3>
            <p className="text-zinc-400 text-sm mb-6">
              This assessment measures your security program against a 5-level maturity model based on industry frameworks like NIST CSF and CMMI.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {maturityLevels.map((level, i) => (
                <div key={level.name} className={`p-3 rounded-lg border ${
                  i === 0 ? 'border-red-500/30 bg-red-500/5' :
                  i === 1 ? 'border-orange-500/30 bg-orange-500/5' :
                  i === 2 ? 'border-yellow-500/30 bg-yellow-500/5' :
                  i === 3 ? 'border-green-500/30 bg-green-500/5' :
                  'border-blue-500/30 bg-blue-500/5'
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      i === 0 ? 'bg-red-500' : i === 1 ? 'bg-orange-500' : i === 2 ? 'bg-yellow-500' : i === 3 ? 'bg-green-500' : 'bg-blue-500'
                    }`}>{i + 1}</span>
                    <span className="font-medium text-sm">{level.name}</span>
                  </div>
                  <p className="text-xs text-zinc-400">{level.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Narrative */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-8">
            <h3 className="text-lg font-semibold mb-4">Executive Summary</h3>
            <div className="prose prose-invert prose-sm max-w-none text-zinc-300 space-y-4">
              <p>
                {company ? `${company}'s` : 'Your organization\'s'} security program achieved an overall maturity score of <strong className={getMaturityColor(overallScore)}>{overallScore.toFixed(1)} out of 5.0</strong>, 
                placing it at the <strong className={getMaturityColor(overallScore)}>{getMaturityLabel(overallScore)}</strong> maturity level.
                {overallScore >= 4 ? ' This represents a well-established and continuously improving security posture.' :
                 overallScore >= 3 ? ' This indicates a security program with defined processes that can be enhanced through optimization and automation.' :
                 overallScore >= 2 ? ' This suggests foundational controls are in place but processes need formalization and consistent application.' :
                 ' This indicates an early-stage security program requiring immediate attention to establish basic controls and policies.'}
              </p>
              <p>
                <strong>Key Strengths:</strong> {functionScores.filter(f => f.score >= 3.5).length > 0 
                  ? `Strong performance in ${functionScores.filter(f => f.score >= 3.5).map(f => f.name).join(', ')} demonstrates mature capabilities in these areas.`
                  : 'Focus on building foundational capabilities across all security functions to establish a baseline of maturity.'}
              </p>
              <p>
                <strong>Priority Areas:</strong> {topGaps.length > 0
                  ? `The assessment identified ${topGaps.length} area${topGaps.length > 1 ? 's' : ''} requiring attention, with the most critical being ${topGaps.slice(0, 3).map(g => g.name).join(', ')}. These gaps primarily affect your ${[...new Set(topGaps.slice(0, 3).map(g => g.function))].join(' and ')} capabilities.`
                  : 'No significant gaps were identified. Continue to monitor and improve all areas.'}
              </p>
              <p>
                <strong>Recommended Focus:</strong> {
                  overallScore < 2 
                    ? 'Prioritize establishing basic security policies, deploying foundational controls, and gaining visibility into your environment. Quick wins in asset management and access controls will provide immediate risk reduction.'
                    : overallScore < 3 
                    ? 'Focus on documenting and standardizing security processes. Implement consistent practices across all business units and establish metrics to measure effectiveness.'
                    : overallScore < 4
                    ? 'Pursue automation of security processes, implement continuous monitoring, and establish KPIs to drive data-informed decisions. Consider industry certifications like SOC 2 or ISO 27001.'
                    : 'Maintain your strong posture through continuous improvement, threat hunting, and staying ahead of emerging threats. Share knowledge and mentor other organizations in your industry.'
                }
              </p>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-8">
            <h3 className="text-lg font-semibold mb-6 text-center">Function Radar</h3>
            <div className="flex justify-center">
              <RadarChart scores={functionScores} />
            </div>
          </div>

          {/* Top Gaps */}
          {topGaps.length > 0 && (
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="h-6 w-6 text-orange-500" />
                <h3 className="text-lg font-semibold">Top Gaps to Address</h3>
              </div>
              <div className="space-y-3">
                {topGaps.map((gap, i) => (
                  <div key={gap.id} className="flex items-center gap-4 p-4 bg-zinc-800/50 rounded-xl">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white ${
                      gap.rating === 0 ? 'bg-zinc-600' : gap.rating === 1 ? 'bg-red-500' : 'bg-orange-500'
                    }`}>
                      {gap.rating || '-'}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{gap.name}</div>
                      <div className="text-sm text-zinc-400">{gap.function}</div>
                    </div>
                    <div className={`text-sm font-medium ${
                      gap.rating === 0 ? 'text-zinc-400' : gap.rating === 1 ? 'text-red-400' : 'text-orange-400'
                    }`}>
                      {gap.rating === 0 ? 'Not rated' : maturityLevels[gap.rating - 1].name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations - Dynamic based on actual gaps */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="h-6 w-6 text-blue-500" />
              <h3 className="text-lg font-semibold">Recommended Next Steps</h3>
            </div>
            <div className="space-y-4">
              {/* Dynamic recommendations based on specific gaps */}
              {topGaps.slice(0, 3).map((gap, i) => {
                const recommendations: Record<string, string> = {
                  'security-governance': 'Establish a formal security governance structure with defined roles, a security steering committee, and regular executive reporting.',
                  'data-governance': 'Implement a data classification scheme and assign data owners for all critical data assets.',
                  'standards-privacy': 'Conduct a compliance gap assessment and create a roadmap for regulatory alignment.',
                  'security-budget': 'Develop a security budget framework tied to risk metrics and business objectives.',
                  'asset-management': 'Deploy an asset discovery tool and establish a CMDB for hardware, software, and data assets.',
                  'risk-threats': 'Implement a formal risk assessment methodology and conduct quarterly threat modeling sessions.',
                  'threat-intelligence': 'Subscribe to threat intelligence feeds relevant to your industry and integrate with your SIEM.',
                  'third-party-risk': 'Establish a vendor risk assessment process with security questionnaires and periodic reviews.',
                  'endpoint-mdm': 'Deploy EDR on all endpoints and implement MDM for mobile devices with security baselines.',
                  'network-security': 'Implement network segmentation and deploy next-gen firewalls with IDS/IPS capabilities.',
                  'vulnerability-management': 'Establish a vulnerability scanning cadence and define SLAs for patching by severity.',
                  'identity-access': 'Implement SSO and MFA across all applications, and conduct quarterly access reviews.',
                  'cloud-security': 'Deploy CSPM tools and establish cloud security baselines for all environments.',
                  'secure-development': 'Integrate SAST/DAST into your CI/CD pipeline and train developers on secure coding.',
                  'security-awareness': 'Launch a security awareness program with phishing simulations and role-based training.',
                  'dlp': 'Implement DLP controls for email and cloud storage, focusing on sensitive data types.',
                  'encryption': 'Enable encryption at rest for databases and storage, and enforce TLS 1.2+ for all connections.',
                  'physical-security': 'Implement badge access controls and visitor management for all facilities.',
                  'mobile-security': 'Enforce device encryption and implement app allow-listing for corporate mobile devices.',
                  'hardening': 'Create CIS-based hardening standards and automate compliance checking.',
                  'saas-security': 'Deploy a CASB and conduct security assessments of all SaaS applications.',
                  'iot-ot': 'Segment IoT/OT networks and implement monitoring for anomalous device behavior.',
                  'ai-security': 'Establish AI governance policies and conduct security reviews of AI/ML implementations.',
                  'brand-protection': 'Deploy domain monitoring and implement DMARC/DKIM/SPF for email authentication.',
                  'security-logging': 'Centralize logs from all critical systems with at least 90-day retention.',
                  'security-monitoring': 'Deploy a SIEM with 24/7 alerting and establish incident escalation procedures.',
                  'incident-response': 'Document incident response playbooks and conduct tabletop exercises quarterly.',
                  'business-continuity': 'Develop and test business continuity plans for critical systems annually.',
                };
                const rec = recommendations[gap.id] || `Address ${gap.name} by documenting current state and defining target maturity level.`;
                return (
                  <div key={gap.id} className="p-4 border border-zinc-700 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        gap.rating <= 1 ? 'bg-red-500' : 'bg-orange-500'
                      } text-white`}>{i + 1}</span>
                      <h4 className="font-medium">{gap.name}</h4>
                      <span className="text-xs text-zinc-500">({gap.function})</span>
                    </div>
                    <p className="text-sm text-zinc-400">{rec}</p>
                  </div>
                );
              })}
              
              {/* Overall maturity advice */}
              <div className="p-4 border border-blue-500/30 bg-blue-500/5 rounded-xl mt-6">
                <h4 className="font-medium mb-2 text-blue-400">
                  {overallScore < 2 ? 'Foundation Building Required' : 
                   overallScore < 3 ? 'Process Formalization Needed' :
                   overallScore < 4 ? 'Optimization Opportunity' : 'Continuous Improvement'}
                </h4>
                <p className="text-sm text-zinc-400">
                  {overallScore < 2 
                    ? `Your security program is in early stages. Focus on establishing basic policies, deploying foundational controls, and gaining visibility into your environment. Start with ${topGaps[0]?.name || 'your lowest-scoring areas'}.`
                    : overallScore < 3 
                    ? `You have foundational controls in place. Focus on formalizing processes, documenting procedures, and implementing consistent practices across ${functionScores.filter(f => f.score < 2.5).map(f => f.name).join(', ') || 'all functions'}.`
                    : overallScore < 4
                    ? `Your security program is well-established. Focus on optimization, automation, and metrics-driven improvement in ${functionScores.filter(f => f.score < 3.5).map(f => f.name).join(', ') || 'remaining gap areas'}.`
                    : `Excellent maturity! Focus on continuous improvement, threat hunting, and staying ahead of emerging risks. Consider pursuing advanced certifications.`
                  }
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Want Help Improving Your Score?</h3>
            <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
              SecurityBlox can help you build and execute a roadmap to close these gaps. 
              Get a free consultation to discuss your results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-all hover:scale-[1.02]"
              >
                Schedule a Consultation
                <ArrowRight className="h-5 w-5" />
              </a>
              <button
                onClick={() => {
                  // Generate CISO-style dashboard report
                  const TARGET = 4; // Target maturity level
                  const gapCount = topGaps.filter(g => TARGET - (g.rating || 0) >= 2).length;
                  const totalTopics = assessmentFunctions.reduce((sum, fn) => sum + fn.topics.length, 0);
                  const strongFunctions = functionScores.filter(f => f.score >= 3.5);
                  const weakFunctions = functionScores.filter(f => f.score < 2.5);
                  
                  const reportHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Security Maturity Assessment - ${company || 'Report'}</title>
<style>
:root{color-scheme:light dark;
--bg:light-dark(#f7f6f3,#0d0d12);--panel:light-dark(#fff,#16171c);--line:light-dark(#e3e1dc,#2a2c33);
--fg:light-dark(#1d1d1f,#ececee);--mut:light-dark(#62646b,#9a9da6);--grid:light-dark(#ecebe7,#1e2027);
--acc:light-dark(#2563eb,#60a5fa);--accbg:light-dark(#dbeafe,#1e3a5f);
--l1:#ef4444;--l2:#f97316;--l3:#eab308;--l4:#22c55e;--l5:#3b82f6;
--ok:light-dark(#16a34a,#4ade80);--warn:light-dark(#ca8a04,#facc15);--bad:light-dark(#dc2626,#f87171);
--sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--serif:Georgia,"Times New Roman",serif}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.6 var(--sans)}
.sb{max-width:1100px;margin:0 auto;padding:clamp(20px,4vw,48px)}
.sb-head{display:flex;align-items:center;gap:16px;margin-bottom:32px;flex-wrap:wrap}
.sb-logo{height:44px;width:auto}
.sb-title{font:600 clamp(26px,5vw,36px)/1.1 var(--sans);margin:0;flex:1}
.sb-sub{color:var(--mut);font-size:14px;width:100%}
.sb-take{font-size:16px;margin:0 0 24px;max-width:72ch}
.sb-take b{color:var(--acc);font-variant-numeric:tabular-nums}
.sb-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-bottom:28px}
.sb-tile{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:18px 20px}
.sb-tile-label{font-size:13px;color:var(--mut);margin:0}
.sb-tile-num{font:500 2.4em/1.1 var(--sans);margin:6px 0;font-variant-numeric:tabular-nums}
.sb-tile-note{font-size:13px;color:var(--mut);margin:0}
.sb-card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:24px;margin-bottom:20px}
.sb-h2{font-size:17px;font-weight:600;margin:0 0 6px;display:flex;align-items:center;gap:10px}
.sb-h2::before{content:'';width:4px;height:18px;background:var(--acc);border-radius:2px}
.sb-note{font-size:13px;color:var(--mut);margin:0 0 16px}
.sb-legend{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;color:var(--mut);margin-bottom:12px}
.sb-legend span{display:inline-flex;align-items:center;gap:6px}
.sb-sw{display:inline-block;width:14px;height:10px;border-radius:2px}
.sb-fn-row{display:grid;grid-template-columns:140px 1fr 50px 50px;gap:12px;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)}
.sb-fn-row:last-child{border-bottom:none}
.sb-fn-name{font-weight:500}
.sb-fn-bar{height:26px;background:var(--grid);border-radius:4px;position:relative;overflow:visible}
.sb-fn-fill{height:100%;border-radius:4px;position:relative}
.sb-fn-tgt{position:absolute;top:-4px;bottom:-4px;width:3px;background:var(--fg);border-radius:2px}
.sb-fn-score{font-weight:600;text-align:right;font-variant-numeric:tabular-nums}
.sb-fn-tgt-label{font-size:12px;color:var(--mut);text-align:right}
.sb-topic-group{margin-bottom:24px}
.sb-topic-header{font:600 12px var(--sans);text-transform:uppercase;letter-spacing:0.08em;color:var(--acc);margin-bottom:10px}
.sb-topic-row{display:grid;grid-template-columns:1fr 200px 60px;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--grid);font-size:14px}
.sb-topic-row:last-child{border-bottom:none}
.sb-topic-bar{height:8px;background:var(--grid);border-radius:4px;position:relative}
.sb-topic-fill{height:100%;border-radius:4px}
.sb-topic-tgt{position:absolute;top:-2px;bottom:-2px;width:2px;background:var(--fg);border-radius:1px}
.sb-lv{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;border-radius:6px;color:#fff;font:600 12px var(--sans);padding:0 6px}
.sb-lv1{background:var(--l1)}.sb-lv2{background:var(--l2)}.sb-lv3{background:var(--l3)}.sb-lv4{background:var(--l4)}.sb-lv5{background:var(--l5)}
.sb-gap-row{display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid var(--line)}
.sb-gap-row:last-child{border-bottom:none}
.sb-gap-num{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;flex-shrink:0}
.sb-gap-info{flex:1}
.sb-gap-name{font-weight:500}
.sb-gap-meta{font-size:13px;color:var(--mut)}
.sb-scale{display:grid;gap:10px;margin-top:12px}
.sb-scale-item{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:8px;font-size:14px}
.sb-cta{background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 15%,transparent),color-mix(in srgb,var(--acc) 8%,transparent));border:1px solid color-mix(in srgb,var(--acc) 30%,transparent);border-radius:14px;padding:28px;text-align:center;margin-top:28px}
.sb-cta h3{font-size:20px;margin:0 0 8px}
.sb-cta p{color:var(--mut);margin:0 0 18px}
.sb-cta a{display:inline-block;background:var(--acc);color:#fff;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:600}
.sb-footer{text-align:center;margin-top:36px;padding-top:28px;border-top:1px solid var(--line);color:var(--mut);font-size:13px}
.sb-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:20px;margin-bottom:20px}
@media print{body{background:#fff;color:#111}.sb-card,.sb-tile{background:#f9f9f9;border-color:#ddd}}
</style>
</head>
<body>
<div class="sb">
  <header class="sb-head">
    <svg class="sb-logo" viewBox="0 0 930 200" height="44"><title>SecurityBlox</title><defs><mask id="k77651" maskUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="600"><rect x="-100" y="-100" width="600" height="600" fill="#fff"/><path d="M132.25091588987644 229.26642640364187Q119.68448948623455 229.26642640364187 108.10857359635813 225.9043843485801Q96.53265770648169 222.54234229351832 89.48776284413614 217.19927921092565L97.71989486234555 198.82114133969216Q104.40530023845653 203.6236939085194 113.67555549533927 206.70124647734661Q122.94581075222199 209.77879904617384 132.36989486234555 209.77879904617384Q139.64214719271624 209.77879904617384 144.06057066984607 208.33445967916757Q148.47899414697594 206.8901203121613 150.55307825709951 204.34797311944504Q152.62716236722306 201.805825926728 152.62716236722306 198.55765770648168Q152.62716236722306 194.35 149.29614133969216 191.84015011922827Q145.96512031216128 189.33030023845654 140.56384402774768 187.75274766962931Q135.16256774333405 186.17519510080209 128.65052568827227 184.76442933015392Q122.1384836332105 183.35366355950575 115.59669683503144 181.29891881638846Q109.05491003685238 179.24417407327118 103.65363375243876 175.92993984391936Q98.25235746802515 172.61570561456753 94.92133644049426 167.17172664209840Q91.59031541296338 161.72774766962930 91.59031541296338 153.32774766962930Q91.59031541296338 144.3923422935183 96.43174181660525 137.00091588987644Q101.27316822024713 129.60948948623457 111.10729731194450 125.17153154129633Q120.94142640364188 120.73357359635811 135.87427921092564 120.73357359635811Q145.70968458703663 120.73357359635811 155.33560047691307 123.07408411012356Q164.9615163667895 125.41459462388902 172.30641122913505 129.97408411012356L164.73376869716020 148.38324300888792Q157.47683177975290 144.21171146759160 150.06606600910470 142.21645621070888Q142.65530023845653 140.22120095382616 135.66478972469110 140.22120095382616Q128.57355842185130 140.22120095382616 124.12539020160416 141.84528506394972Q119.67722198135704 143.46936917407328 117.67813787123347 146.14600585302406Q115.67905376110991 148.82264253197485 115.67905376110991 152.16132126598743Q115.67905376110991 156.30948948623455 119.01007478864081 158.78959462388900Q122.34109581617170 161.26969976154345 127.74237210058531 162.77225233037070Q133.14364838499893 164.27480489919793 139.68543518317800 165.70108118361154Q146.22722198135705 167.12735746802514 152.73926403641883 169.13684695425968Q159.25130609148061 171.14633644049425 164.65258237589420 174.41531541296337Q170.0538586603078 177.68429438543248 173.38487968783872 183.09852861478430Q176.71590071536963 188.51276284413615 176.71590071536963 196.76276284413615Q176.71590071536963 205.54816822024713 171.82921905484503 212.93959462388900Q166.94253739432042 220.33102102753088 157.09289778885758 224.79872371558640Q147.24325818339474 229.26642640364187 132.25091588987644 229.26642640364187ZM196.41695209191417 227.5V122.5H247.71989486234557Q267.4786635595058 122.5 277.5118767613267 129.99872371558638Q287.54508996314763 137.49744743117276 287.54508996314763 149.85948948623457Q287.54508996314763 158.08102102753088 283.4821320182094 164.125Q279.4191740732712 170.16897897246912 272.33157652287014 173.49744743117280Q265.2439789724691 176.82591588987646 256.1118469542597 176.82591588987646L258.93082592672886 170.62663667895080Q268.87755256882724 170.62663667895080 276.49015011922830 173.89561565141992Q284.10274766962937 177.16459462388900 288.43468458703670 183.46331833947540Q292.76662150444400 189.76204205506178 292.76662150444400 198.82153154129634Q292.76662150444400 212.3810210275309 282.12045035768483 219.94051051376545Q271.47427921092566 227.5 250.71989486234557 227.5ZM220.53671146759160 209.26675699111206H248.98704205506180Q258.36695209191420 209.26675699111206 263.28318339475400 206.12588608280944Q268.19941469759380 202.98501517450683 268.19941469759380 196.31021027530892Q268.19941469759380 189.6354053761110 263.28318339475400 186.44927921092565Q258.36695209191420 183.26315304574030 248.98704205506180 183.26315304574030H218.77028506394973V165.56531541296337H244.73010513765448Q253.62644157814873 165.56531541296337 258.30216236722310 162.4541892477800Q262.97788315629740 159.34306308259266 262.97788315629740 153.14927921092564Q262.97788315629740 146.89600585302406 258.30216236722310 143.81462443095600Q253.62644157814873 140.73324300888794 244.73010513765448 140.73324300888794H220.53671146759160ZM69.84429937134186 0V-54.6H99.38006546715803V-46.08120117060814H69.63045458486886V-8.518798829395188H100.46197940602644V0.0ZM68.85785215694776 -23.572815738131368V-31.875098200737046H96.04623758942120V-23.572815738131368ZM140.1760860611316 0.772602427921093Q133.8957418166052 0.772602427921093 128.5564406026447 -1.294397572078907Q123.2171393886841 -3.361397572078907 119.2919242358552 -7.149440602644699Q115.3667090830262 -10.937483633210491 113.1726230218946 -16.061612724907867Q110.9785369607630 -21.185741816605248 110.9785369607630 -27.3Q110.9785369607630 -33.414258183394750 113.1726230218946 -38.53838727509213Q115.3667090830262 -43.66251636678950 119.3258812052894 -47.4505154730295Q123.2850533275256 -51.238514579269760 128.6243545414861 -53.30560242792109Q133.9636557554367 -55.37260242792109 140.244 -55.37260242792109Q146.5566884890527 -55.37260242792109 152.47553880338177 -53.07395696943421Q158.3943891177018 -50.77531151094732 161.8157006286581 -46.28627877736830L155.2872460437892 -40.055029048341640Q152.3259345328419 -43.300770864946890 148.6538812052894 -44.90985692607847Q144.9818278777368 -46.518942987210060 140.7046024279211 -46.518942987210060Q136.4603236505527 -46.518942987210060 132.8978727509213 -45.10754541513115Q129.3354218512898 -43.69614784305224 126.7076267071320 -41.12113754606547Q124.0798315629741 -38.546127249078694 122.6344770214610 -35.02637513548667Q121.1891224799479 -31.506623021894647 121.1891224799479 -27.3Q121.1891224799479 -23.093376978105354 122.6344770214610 -19.573624864513334Q124.0798315629741 -16.053872750921310 126.7076267071320 -13.47886245393453Q129.3354218512898 -10.903852156947755 132.8978727509213 -9.49245458486884Q136.4603236505527 -8.081057012789941 140.7046024279211 -8.081057012789941Q144.9818278777368 -8.081057012789941 148.6538812052894 -9.690143073921526Q152.3259345328419 -11.299229135053110 155.2872460437892 -14.612884890526772L161.8157006286581 -8.381635161500109Q158.0313563841318 -3.902688489052677 152.4755388033817 -1.56504303056579Q146.9197212263170 0.772602427921093 140.1760860611316 0.772602427921093ZM197.4657418166052 0.772602427921093Q186.2660205939735 0.772602427921093 179.9251599826577 -5.537999999999999Q173.5842993713418 -11.848602427921092 173.5842993713418 -23.822946672447430V-54.6H183.7067988293951V-24.165204855842184Q183.7067988293951 -15.751958812052894 187.3270776067635 -11.916507912421418Q190.9473563841318 -8.081057012789941 197.5538278777368 -8.081057012789941Q204.1703854324734 -8.081057012789941 207.7856211792759 -11.916507912421418Q211.4008569260785 -15.751958812052894 211.4008569260785 -24.165204855842184V-54.6H221.3471842618686V-23.82294667244743Q221.3471842618686 -11.848602427921092 215.0063236505528 -5.537999999999999Q208.6654630392369 0.772602427921093 197.4657418166052 0.772602427921093ZM238.7142993713418 0.0V-54.6H261.0283442445263Q271.9564097116844 -54.6 278.1688400173423 -49.4355266637762Q284.3812703230002 -44.27105332755257 284.3812703230002 -35.162536960763056Q284.3812703230002 -29.18410665510514 281.5769691090397 -24.858805441144593Q278.7726678950791 -20.533504227184046 273.5691945588554 -18.21737513548667Q268.3657212263170 -15.901246043789290 261.1292048558422 -15.901246043789290H244.3141515282896L248.8367988293952 -20.479032733579018V0.0ZM274.3845126815521 0.0 260.5610290483416 -19.822086061131586H271.4359588120529L285.3475285063950 0.0ZM248.8367988293952 -19.401827877736828 244.3141515282896 -24.284216995447647H260.7062581833947Q267.3806436158682 -24.284216995447647 270.7756642098418 -27.154753956210710Q274.1706848038153 -30.025290916973770 274.1706848038153 -35.162536960763056Q274.1706848038153 -40.36769694342077 270.7756642098418 -43.20427693474962Q267.3806436158682 -46.040856926078476 260.7062581833947 -46.040856926078476H244.3141515282896L248.8367988293952 -50.99115998265771ZM298.8522993713418 0.0V-54.6H308.9747988293952V0.0ZM337.8953321049209 0.0V-46.03077086494689H319.8V-54.6H366.1131636678951V-46.03077086494689H348.0178315629742V0.0ZM390.2911599826577 0.0V-21.569012139605466L392.6015696943421 -15.392901799262953L368.8841927162367 -54.6H379.6811224799480L398.7601964014741 -23.005958812052896H392.6795696943421L411.8467296769998 -54.6H421.8206267071320L398.1234218512898 -15.392901799262953L400.4136594407110 -21.569012139605466V0.0Z" fill="#000"/></mask></defs><g transform="translate(0,7.999999999999986) scale(0.5897435897435899) translate(18,0)"><g mask="url(#k77651)"><rect x="62.5" y="12.5" width="215" height="205" rx="30" fill="#FFFFFF" fill-opacity="0.5" transform="rotate(-7 170 115)"/><rect x="3.0" y="75.0" width="150" height="150" rx="24" fill="#FFFFFF" fill-opacity="0.7" transform="rotate(-12 78 150)"/><rect x="62.5" y="62.5" width="255" height="225" rx="34" fill="#FFFFFF" transform="rotate(4 190 175)"/><rect x="251.0" y="28.0" width="88" height="88" rx="16" fill="#FFFFFF" fill-opacity="0.7" transform="rotate(5 295 72)"/><rect x="21.0" y="182.0" width="62" height="66" rx="11" fill="#FFFFFF" fill-opacity="0.85" transform="rotate(0 52 215)"/><rect x="67.0" y="11.0" width="22" height="22" rx="4" fill="#FFFFFF" transform="rotate(8 78 22)"/><rect x="43.5" y="9.5" width="13" height="13" rx="3" fill="#FFFFFF" transform="rotate(8 50 16)"/><rect x="95.0" y="33.0" width="14" height="14" rx="3" fill="#FFFFFF" transform="rotate(8 102 40)"/><rect x="229.0" y="17.0" width="18" height="18" rx="4" fill="#FFFFFF" transform="rotate(32 238 26)"/><rect x="254.0" y="8.0" width="12" height="12" rx="3" fill="#FFFFFF" transform="rotate(32 260 14)"/><rect x="336.5" y="159.5" width="17" height="17" rx="4" fill="#FFFFFF" transform="rotate(32 345 168)"/><rect x="324.5" y="186.5" width="11" height="11" rx="3" fill="#FFFFFF" transform="rotate(32 330 192)"/></g></g><path transform="translate(262.8,127.3)" d="M24.26068848905267 0.772602427921093Q17.87208606113158 0.772602427921093 12.01939757207890 -1.05905332755256Q6.16670908302623 -2.890709083026230 2.71184847171038 -5.794192716236723L6.26286061131584 -13.641249729026665Q9.55163516150010 -11.039680034684586 14.38259213093431 -9.33511034034251Q19.21354910036852 -7.630540646000434 24.28086061131585 -7.630540646000434Q28.56279514415781 -7.630540646000434 31.20437513548667 -8.558809126381965Q33.84595512681552 -9.487077606763496 35.09126663776284 -11.100872750921310Q36.33657814871017 -12.714667895079124 36.33657814871017 -14.737290916973771Q36.33657814871017 -17.238 34.56275027097334 -18.74118241924994Q32.78892239323650 -20.244364838499894 29.92813754606546 -21.168934532841970Q27.06735269889442 -22.093504227184045 23.59769694342076 -22.858375135486668Q20.12804118794710 -23.623246043789294 16.65334240190765 -24.681289074355085Q13.17864361586819 -25.739332104920877 10.31785876869716 -27.431461196618250Q7.45707392152612 -29.123590288315630 5.68324604378929 -31.912762410578800Q3.90941816605246 -34.70193453284197 3.90941816605246 -39.069934532841970Q3.90941816605246 -43.52870908302623 6.28102059397355 -47.22631151094732Q8.65262302189464 -50.92391393886841 13.52661272490786 -53.14825818339475Q18.40060242792109 -55.37260242792109 25.87380728376327 -55.37260242792109Q30.80058183394754 -55.37260242792109 35.63927032300022 -54.13468848905268Q40.47795881205290 -52.89677455018426 44.08881942336874 -50.546688489052684L40.85989334489486 -42.64180359852590Q37.21137697810535 -44.873545415131154 33.32650606980273 -45.92150238456536Q29.44163516150010 -46.96945935399956 25.78572122263169 -46.96945935399956Q21.63961456752655 -46.96945935399956 18.99299154563191 -45.95814784305224Q16.34636852373726 -44.94683633210491 15.14005701278994 -43.28395512681551Q13.93374550184261 -41.62107392152612 13.93374550184261 -39.53053696076306Q13.93374550184261 -37.03991393886841 15.70757337957944 -35.541774550184260Q17.48140125731628 -34.04363516150010 20.34218610448732 -33.158065467158025Q23.20297095165835 -32.27249577281595 26.67766973769781 -31.478710925644915Q30.15236852373726 -30.684926078473880 33.62202427921092 -29.660840017342295Q37.09168003468458 -28.636753956210708 39.95246488185562 -26.978581833947537Q42.81324972902666 -25.320409711684370 44.58707760676349 -22.763559397355300Q46.36090548450032 -19.752151528289616 46.36090548450032 -15.462151528289615Q46.36090548450032 -11.081376978105354 43.95534608714502 -7.383774550184261Q41.54978668978972 -3.686172122263169 36.64688304790808 -1.456784847171038Q31.74397940602644 0.772602427921093 24.26068848905267 0.772602427921093ZM59.54829937134186 0.0V-54.6H99.38006546715803V-46.08120117060814H69.63045458486886V-8.518798829395188H100.46197940602644V0.0ZM68.85785215694776 -23.572815738131368V-31.875098200737046H96.04623758942120V-23.572815738131368ZM140.1760860611316 0.772602427921093Q133.8957418166052 0.772602427921093 128.5564406026447 -1.294397572078907Q123.2171393886841 -3.361397572078907 119.2919242358552 -7.149440602644699Q115.3667090830262 -10.937483633210491 113.1726230218946 -16.061612724907867Q110.9785369607630 -21.185741816605248 110.9785369607630 -27.3Q110.9785369607630 -33.414258183394750 113.1726230218946 -38.53838727509213Q115.3667090830262 -43.66251636678950 119.3258812052894 -47.4505154730295Q123.2850533275256 -51.238514579269760 128.6243545414861 -53.30560242792109Q133.9636557554367 -55.37260242792109 140.244 -55.37260242792109Q146.5566884890527 -55.37260242792109 152.47553880338177 -53.07395696943421Q158.3943891177018 -50.77531151094732 161.8157006286581 -46.28627877736830L155.2872460437892 -40.055029048341640Q152.3259345328419 -43.300770864946890 148.6538812052894 -44.90985692607847Q144.9818278777368 -46.518942987210060 140.7046024279211 -46.518942987210060Q136.4603236505527 -46.518942987210060 132.8978727509213 -45.10754541513115Q129.3354218512898 -43.69614784305224 126.7076267071320 -41.12113754606547Q124.0798315629741 -38.546127249078694 122.6344770214610 -35.02637513548667Q121.1891224799479 -31.506623021894647 121.1891224799479 -27.3Q121.1891224799479 -23.093376978105354 122.6344770214610 -19.573624864513334Q124.0798315629741 -16.053872750921310 126.7076267071320 -13.47886245393453Q129.3354218512898 -10.903852156947755 132.8978727509213 -9.49245458486884Q136.4603236505527 -8.081057012789941 140.7046024279211 -8.081057012789941Q144.9818278777368 -8.081057012789941 148.6538812052894 -9.690143073921526Q152.3259345328419 -11.299229135053110 155.2872460437892 -14.612884890526772L161.8157006286581 -8.381635161500109Q158.0313563841318 -3.902688489052677 152.4755388033817 -1.56504303056579Q146.9197212263170 0.772602427921093 140.1760860611316 0.772602427921093ZM197.4657418166052 0.772602427921093Q186.2660205939735 0.772602427921093 179.9251599826577 -5.537999999999999Q173.5842993713418 -11.848602427921092 173.5842993713418 -23.822946672447430V-54.6H183.7067988293951V-24.165204855842184Q183.7067988293951 -15.751958812052894 187.3270776067635 -11.916507912421418Q190.9473563841318 -8.081057012789941 197.5538278777368 -8.081057012789941Q204.1703854324734 -8.081057012789941 207.7856211792759 -11.916507912421418Q211.4008569260785 -15.751958812052894 211.4008569260785 -24.165204855842184V-54.6H221.3471842618686V-23.82294667244743Q221.3471842618686 -11.848602427921092 215.0063236505528 -5.537999999999999Q208.6654630392369 0.772602427921093 197.4657418166052 0.772602427921093ZM238.7142993713418 0.0V-54.6H261.0283442445263Q271.9564097116844 -54.6 278.1688400173423 -49.4355266637762Q284.3812703230002 -44.27105332755257 284.3812703230002 -35.162536960763056Q284.3812703230002 -29.18410665510514 281.5769691090397 -24.858805441144593Q278.7726678950791 -20.533504227184046 273.5691945588554 -18.21737513548667Q268.3657212263170 -15.901246043789290 261.1292048558422 -15.901246043789290H244.3141515282896L248.8367988293952 -20.479032733579018V0.0ZM274.3845126815521 0.0 260.5610290483416 -19.822086061131586H271.4359588120529L285.3475285063950 0.0ZM248.8367988293952 -19.401827877736828 244.3141515282896 -24.284216995447647H260.7062581833947Q267.3806436158682 -24.284216995447647 270.7756642098418 -27.154753956210710Q274.1706848038153 -30.025290916973770 274.1706848038153 -35.162536960763056Q274.1706848038153 -40.36769694342077 270.7756642098418 -43.20427693474962Q267.3806436158682 -46.040856926078476 260.7062581833947 -46.040856926078476H244.3141515282896L248.8367988293952 -50.99115998265771ZM298.8522993713418 0.0V-54.6H308.9747988293952V0.0ZM337.8953321049209 0.0V-46.03077086494689H319.8V-54.6H366.1131636678951V-46.03077086494689H348.0178315629742V0.0ZM390.2911599826577 0.0V-21.569012139605466L392.6015696943421 -15.392901799262953L368.8841927162367 -54.6H379.6811224799480L398.7601964014741 -23.005958812052896H392.6795696943421L411.8467296769998 -54.6H421.8206267071320L398.1234218512898 -15.392901799262953L400.4136594407110 -21.569012139605466V0.0Z" fill="#FFFFFF"/><path transform="translate(688.6,127.3)" d="M7.36629937134186 0.0V-54.6H32.93886061131584Q42.75475395621070 -54.6 47.89905517017125 -50.75278484717104Q53.04335638413180 -46.90556969434208 53.04335638413180 -40.39391393886841Q53.04335638413180 -36.05617212226317 51.01401213960547 -32.955Q48.98466789507913 -29.853827877736830 45.60142000867114 -28.185569694342078Q42.21817212226316 -26.517311510947323 38.19915998265770 -26.517311510947323L39.62333210492088 -29.303118794710600Q44.25356969434207 -29.303118794710600 47.90981758075006 -27.644946672447432Q51.56606546715803 -25.986774550184260 53.69358183394754 -22.76355939735530Q55.82109820073705 -19.540344244526338 55.82109820073705 -14.850258183394754Q55.82109820073705 -7.820172122263169 50.44145274225016 -3.910086061131584Q45.06180728376328 0.0 34.49886061131585 0.0ZM17.44845458486885 -7.980196401474096H33.88965575547366Q39.58029937134186 -7.980196401474096 42.59540602644699 -9.853206698460873Q45.61051268155213 -11.726216995447649 45.61051268155213 -15.80172122263169Q45.61051268155213 -19.877225449815740 42.59540602644699 -21.784192716236724Q39.58029937134186 -23.691159982657705 33.88965575547366 -23.691159982657705H16.67585215694775V-31.580581833947540H31.80113938868415Q37.09438543247344 -31.580581833947540 39.96357814871017 -33.448549100368524Q42.83277086494689 -35.316516366789510 42.83277086494689 -39.10019271623672Q42.83277086494689 -42.893955126815520 39.96357814871017 -44.75687936267071Q37.09438543247344 -46.619803598525905 31.80113938868415 -46.619803598525905H17.44845458486885ZM69.84429937134186 0.0V-54.6H79.96679882939519V-8.569229135053110H108.48589334489486V0.0ZM145.2080754743459 0.772602427921093Q138.8594624596392 0.772602427921093 133.4613439547274 -1.333397572078907Q128.0632254498157 -3.439397572078907 124.0990102969876 -7.232483633210492Q120.1347951441578 -11.025569694342076 117.9356660524604 -16.132765039612202Q115.7365369607630 -21.239960384882327 115.7365369607630 -27.304754857390602Q115.7365369607630 -33.369549329898880 117.9356994500138 -38.46982851896449Q120.1348619392646 -43.57010770803010 124.1076818709752 -47.37515473029553Q128.0805018026857 -51.18020175256097 133.4544805105993 -53.27640209024103Q138.8284592185129 -55.37260242792109 145.1882581833947 -55.37260242792109Q151.5566884890526 -55.37260242792109 156.9068411625612 -53.28848074379816Q162.2569938360696 -51.20435905967524 166.2153671623630 -47.42119035328687Q170.1737404886564 -43.63802164689851 172.3729029779072 -38.51430549069400Q174.5720654671580 -33.390589334489490 174.5720654671580 -27.297963463503763Q174.5720654671580 -21.205337592518040 172.3729363754606 -16.08149667399585Q170.1738072837632 -10.957655755473661 166.2154005599164 -7.176648347899211Q162.2569938360696 -3.395640940324760 156.9068411625612 -1.31151925620183Q151.5566884890526 0.772602427921093 145.2080754743459 0.772602427921093ZM145.1878065687172 -8.081057012789941Q149.3242787773683 -8.081057012789941 152.8087173085724 -9.502569426827975Q156.2931558397765 -10.924081840866007 158.8819633523616 -13.517891234762072Q161.4707708649468 -16.111700628658138 162.9161254064600 -19.617998093983780Q164.3614799479731 -23.124295559309417 164.3614799479731 -27.320502321167826Q164.3614799479731 -31.516709083026228 162.9237561861081 -34.996671923273590Q161.4860324242431 -38.47663476352095 158.8939747643529 -41.07420826845142Q156.3019171044529 -43.671781773381895 152.8135495560108 -45.095362380295980Q149.3251820075673 -46.518942987210060 145.1878097980723 -46.518942987210060Q141.0522375894212 -46.518942987210060 137.5476481475166 -45.093159703942280Q134.0430587056121 -43.66737642067449 131.4393005173459 -41.065794044780276Q128.8355423290797 -38.464211668886065 127.3913324045138 -34.978918351862745Q125.9471224799479 -31.49362503483943 125.9471224799479 -27.32241494534080Q125.9471224799479 -23.151204855842185 127.3882027176162 -19.644907390516547Q128.8292829552844 -16.138609925190910 131.4273954338529 -13.521231041069331Q134.0255079124214 -10.903852156947755 137.5384211362437 -9.49245458486884Q141.0513343600661 -8.081057012789941 145.1878065687172 -8.081057012789941ZM181.78236483849992 0.0 204.828 -31.698926078473878 204.81791393886843 -24.058299371341857 182.8918484717104 -54.6H194.39346672447434L210.7021964014741 -32.01092607847388L205.96303273357904 -31.932926078473876L222.1635042271840 -54.6H233.14669217429008L211.3564545848688 -24.556557554736617V-31.915442445263384L234.5204339908953 0.0H222.83255755473664L205.70886061131586 -24.00047149360503L210.2718521569477 -24.010557554736614L193.3922412746586 0.0Z" fill="#FFFFFF"/></svg>
    <h1 class="sb-title">Security Program</h1>
    <p class="sb-sub">Maturity assessment · ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${company ? ' · ' + company : ''}</p>
  </header>

  <p class="sb-take">Program maturity averages <b>${overallScore.toFixed(1)}</b> out of 5 against a target of <b>${TARGET}.0</b>. <b>${gapCount}</b> of <b>${totalTopics}</b> topics are two or more levels short of target. ${strongFunctions.length > 0 ? 'Strong performance in <b>' + strongFunctions.map(f => f.name).join('</b> and <b>') + '</b>.' : ''} ${weakFunctions.length > 0 ? 'Priority areas: <b>' + weakFunctions.map(f => f.name).join('</b>, <b>') + '</b>.' : ''}</p>

  <section class="sb-tiles">
    <div class="sb-tile">
      <p class="sb-tile-label">Average Maturity (0–5)</p>
      <p class="sb-tile-num" style="color:${overallScore >= 4 ? 'var(--ok)' : overallScore >= 3 ? 'var(--warn)' : 'var(--bad)'}">${overallScore.toFixed(1)}</p>
      <p class="sb-tile-note">Target ${TARGET}.0 across all topics</p>
    </div>
    <div class="sb-tile">
      <p class="sb-tile-label">Topics 2+ Levels Below Target</p>
      <p class="sb-tile-num" style="color:${gapCount === 0 ? 'var(--ok)' : gapCount < 5 ? 'var(--warn)' : 'var(--bad)'}">${gapCount}</p>
      <p class="sb-tile-note">of ${totalTopics} program topics</p>
    </div>
    <div class="sb-tile">
      <p class="sb-tile-label">Top Gaps Identified</p>
      <p class="sb-tile-num">${topGaps.length}</p>
      <p class="sb-tile-note">areas requiring attention</p>
    </div>
    <div class="sb-tile">
      <p class="sb-tile-label">Functions Assessed</p>
      <p class="sb-tile-num">${functionScores.length}</p>
      <p class="sb-tile-note">CSF-aligned domains</p>
    </div>
  </section>

  <div class="sb-two">
    <div class="sb-card">
      <h2 class="sb-h2">Maturity by Function</h2>
      <p class="sb-note">Average score per domain. Target marked with vertical line.</p>
      <div class="sb-legend"><span><i class="sb-sw" style="background:var(--acc)"></i>Current</span><span><i class="sb-sw" style="background:var(--grid)"></i>To target</span></div>
      ${functionScores.map(fn => {
        const pct = (fn.score / 5) * 100;
        const tgtPct = (TARGET / 5) * 100;
        const color = fn.score >= 4 ? 'var(--l4)' : fn.score >= 3 ? 'var(--l3)' : fn.score >= 2 ? 'var(--l2)' : 'var(--l1)';
        return '<div class="sb-fn-row"><span class="sb-fn-name">' + fn.name + '</span><div class="sb-fn-bar"><div class="sb-fn-fill" style="width:' + pct + '%;background:' + color + '"></div><div class="sb-fn-tgt" style="left:' + tgtPct + '%"></div></div><span class="sb-fn-score" style="color:' + color + '">' + fn.score.toFixed(1) + '</span><span class="sb-fn-tgt-label">' + TARGET + '.0</span></div>';
      }).join('')}
    </div>

    <div class="sb-card">
      <h2 class="sb-h2">Top Gaps to Address</h2>
      <p class="sb-note">Topics with the lowest maturity ratings.</p>
      ${topGaps.slice(0, 6).map((gap, i) => {
        const bgColor = (gap.rating || 0) <= 1 ? 'var(--l1)' : 'var(--l2)';
        return '<div class="sb-gap-row"><div class="sb-gap-num" style="background:' + bgColor + '">' + (i + 1) + '</div><div class="sb-gap-info"><div class="sb-gap-name">' + gap.name + '</div><div class="sb-gap-meta">' + gap.function + ' · Level ' + (gap.rating || 0) + '</div></div><span class="sb-lv sb-lv' + (gap.rating || 1) + '">' + (gap.rating || 0) + '</span></div>';
      }).join('')}
    </div>
  </div>

  <div class="sb-card">
    <h2 class="sb-h2">Detailed Topic Ratings</h2>
    <p class="sb-note">Each topic's current score with target marked. Target: Level ${TARGET} (Managed).</p>
    <div class="sb-legend"><span><i class="sb-sw" style="background:var(--acc)"></i>Current level</span><span><i class="sb-sw" style="width:3px;height:12px;background:var(--fg)"></i>Target</span></div>
    ${assessmentFunctions.map(fn => {
      const rows = fn.topics.map(t => {
        const rating = ratings[t.id] || 0;
        const pct = (rating / 5) * 100;
        const tgtPct = (TARGET / 5) * 100;
        const color = rating >= 4 ? 'var(--l4)' : rating >= 3 ? 'var(--l3)' : rating >= 2 ? 'var(--l2)' : 'var(--l1)';
        return '<div class="sb-topic-row"><span>' + t.name + '</span><div class="sb-topic-bar"><div class="sb-topic-fill" style="width:' + pct + '%;background:' + color + '"></div><div class="sb-topic-tgt" style="left:' + tgtPct + '%"></div></div><span class="sb-lv sb-lv' + (rating || 1) + '">' + rating + '</span></div>';
      }).join('');
      return '<div class="sb-topic-group"><div class="sb-topic-header">' + fn.name + '</div>' + rows + '</div>';
    }).join('')}
  </div>

  ${userComments ? '<div class="sb-card"><h2 class="sb-h2">Additional Context</h2><p style="white-space:pre-wrap;margin-top:12px">' + userComments.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</p></div>' : ''}

  <div class="sb-card">
    <h2 class="sb-h2">Maturity Scale</h2>
    <p class="sb-note">This assessment uses a 5-level maturity model based on NIST CSF and CMMI.</p>
    <div class="sb-scale">
      <div class="sb-scale-item" style="background:color-mix(in srgb,var(--l1) 12%,transparent);border:1px solid color-mix(in srgb,var(--l1) 30%,transparent)"><span class="sb-lv sb-lv1">1</span><div><b>Initial</b> — Ad-hoc, reactive, undocumented processes</div></div>
      <div class="sb-scale-item" style="background:color-mix(in srgb,var(--l2) 12%,transparent);border:1px solid color-mix(in srgb,var(--l2) 30%,transparent)"><span class="sb-lv sb-lv2">2</span><div><b>Developing</b> — Basic processes emerging, some documentation</div></div>
      <div class="sb-scale-item" style="background:color-mix(in srgb,var(--l3) 12%,transparent);border:1px solid color-mix(in srgb,var(--l3) 30%,transparent)"><span class="sb-lv sb-lv3">3</span><div><b>Defined</b> — Documented, owned, applied across organization</div></div>
      <div class="sb-scale-item" style="background:color-mix(in srgb,var(--l4) 12%,transparent);border:1px solid color-mix(in srgb,var(--l4) 30%,transparent)"><span class="sb-lv sb-lv4">4</span><div><b>Managed</b> — Measured with KPIs, regularly reviewed</div></div>
      <div class="sb-scale-item" style="background:color-mix(in srgb,var(--l5) 12%,transparent);border:1px solid color-mix(in srgb,var(--l5) 30%,transparent)"><span class="sb-lv sb-lv5">5</span><div><b>Optimized</b> — Continuously improved and automated</div></div>
    </div>
  </div>

  <div class="sb-cta">
    <h3>Ready to Close These Gaps?</h3>
    <p>SecurityBlox can help you build and execute a roadmap to improve your security maturity.</p>
    <a href="https://securityblox.co/#contact">Schedule a Free Consultation</a>
  </div>

  <div class="sb-footer">
    <p>© ${new Date().getFullYear()} SecurityBlox LLC · securityblox.co · hello@securityblox.co</p>
  </div>
</div>
</body>
</html>`;
                  const blob = new Blob([reportHTML], { type: 'text/html' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `SecurityBlox-Assessment-${new Date().toISOString().split('T')[0]}.html`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
              >
                <Download className="h-5 w-5" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="/"><Logo /></a>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="/#services" className="hover:text-white transition-colors">Services</a>
            <a href="/methodology" className="hover:text-white transition-colors">Methodology</a>
            <a href="/maturity-model" className="hover:text-white transition-colors">Framework</a>
            <a href="/assessment" className="text-white">Assessment</a>
            <a href="/#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a href="/#contact" className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">
            Free Consultation
            <ChevronRight className="h-4 w-4" />
          </a>
          <MobileNav />
        </div>
      </nav>

      {/* Main content */}
      {state === 'intro' && renderIntro()}
      {state === 'assessment' && renderAssessment()}
      {state === 'email' && renderEmailCapture()}
      {state === 'results' && renderResults()}

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800/50">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-zinc-500">
          © 2026 SecurityBlox LLC. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

// Radar Chart Component
function RadarChart({ scores }: { scores: { name: string; score: number; color: string }[] }) {
  const size = 300;
  const center = size / 2;
  const radius = 120;
  const levels = 5;

  // Calculate points for each function
  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / scores.length - Math.PI / 2;
    const r = (value / 5) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Create polygon points string
  const polygonPoints = scores
    .map((s, i) => {
      const point = getPoint(i, s.score);
      return `${point.x},${point.y}`;
    })
    .join(' ');

  return (
    <svg width={size} height={size} className="overflow-visible">
      {/* Background rings */}
      {Array.from({ length: levels }).map((_, i) => {
        const r = ((i + 1) / levels) * radius;
        const points = scores
          .map((_, j) => {
            const angle = (Math.PI * 2 * j) / scores.length - Math.PI / 2;
            return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
          })
          .join(' ');
        return (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="rgb(63, 63, 70)"
            strokeWidth="1"
          />
        );
      })}

      {/* Axis lines */}
      {scores.map((_, i) => {
        const angle = (Math.PI * 2 * i) / scores.length - Math.PI / 2;
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={center + radius * Math.cos(angle)}
            y2={center + radius * Math.sin(angle)}
            stroke="rgb(63, 63, 70)"
            strokeWidth="1"
          />
        );
      })}

      {/* Data polygon */}
      <polygon
        points={polygonPoints}
        fill="rgba(59, 130, 246, 0.2)"
        stroke="rgb(59, 130, 246)"
        strokeWidth="2"
      />

      {/* Data points */}
      {scores.map((s, i) => {
        const point = getPoint(i, s.score);
        return (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="6"
            fill="rgb(59, 130, 246)"
            stroke="white"
            strokeWidth="2"
          />
        );
      })}

      {/* Labels */}
      {scores.map((s, i) => {
        const angle = (Math.PI * 2 * i) / scores.length - Math.PI / 2;
        const labelRadius = radius + 30;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-zinc-400 text-xs font-medium"
          >
            {s.name}
          </text>
        );
      })}
    </svg>
  );
}
