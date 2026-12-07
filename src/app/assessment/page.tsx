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
                  // Generate branded HTML report
                  const scoreColor = overallScore >= 4 ? '#22c55e' : overallScore >= 3 ? '#eab308' : overallScore >= 2 ? '#f97316' : '#ef4444';
                  const reportHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Security Maturity Assessment - ${company || 'Report'}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0a0a0f; color: #e4e4e7; line-height: 1.6; padding: 40px; }
    .container { max-width: 800px; margin: 0 auto; }
    .header { text-align: center; margin-bottom: 40px; padding-bottom: 30px; border-bottom: 1px solid #27272a; }
    .logo { font-size: 24px; font-weight: bold; color: #3b82f6; margin-bottom: 10px; }
    .title { font-size: 28px; font-weight: bold; margin-bottom: 10px; }
    .subtitle { color: #71717a; }
    .score-card { background: linear-gradient(135deg, #18181b, #1f1f23); border: 1px solid #27272a; border-radius: 16px; padding: 30px; margin-bottom: 30px; text-align: center; }
    .score-circle { width: 150px; height: 150px; border-radius: 50%; border: 8px solid ${scoreColor}; display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 0 auto 20px; }
    .score-value { font-size: 48px; font-weight: bold; color: ${scoreColor}; }
    .score-label { color: #a1a1aa; font-size: 14px; }
    .maturity-badge { display: inline-block; background: ${scoreColor}22; color: ${scoreColor}; padding: 6px 16px; border-radius: 20px; font-weight: 600; }
    .section { background: #18181b; border: 1px solid #27272a; border-radius: 12px; padding: 24px; margin-bottom: 20px; }
    .section-title { font-size: 18px; font-weight: 600; margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
    .section-title::before { content: ''; width: 4px; height: 20px; background: #3b82f6; border-radius: 2px; }
    .function-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #27272a; }
    .function-row:last-child { border-bottom: none; }
    .function-name { font-weight: 500; }
    .function-score { font-weight: 600; }
    .progress-bar { width: 150px; height: 8px; background: #27272a; border-radius: 4px; overflow: hidden; margin-left: 15px; }
    .progress-fill { height: 100%; border-radius: 4px; }
    .gap-item { display: flex; align-items: flex-start; gap: 12px; padding: 12px 0; border-bottom: 1px solid #27272a; }
    .gap-item:last-child { border-bottom: none; }
    .gap-number { width: 28px; height: 28px; background: #ef4444; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px; flex-shrink: 0; }
    .gap-number.warning { background: #f97316; }
    .gap-content { flex: 1; }
    .gap-name { font-weight: 500; }
    .gap-function { color: #71717a; font-size: 14px; }
    .topic-group { margin-bottom: 20px; }
    .topic-group-title { font-weight: 600; color: #3b82f6; margin-bottom: 10px; text-transform: uppercase; font-size: 12px; letter-spacing: 0.5px; }
    .topic-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #1f1f23; font-size: 14px; }
    .topic-row:last-child { border-bottom: none; }
    .level-badge { padding: 2px 10px; border-radius: 10px; font-size: 12px; font-weight: 500; }
    .level-1 { background: #ef444422; color: #ef4444; }
    .level-2 { background: #f9731622; color: #f97316; }
    .level-3 { background: #eab30822; color: #eab308; }
    .level-4 { background: #22c55e22; color: #22c55e; }
    .level-5 { background: #3b82f622; color: #3b82f6; }
    .cta { background: linear-gradient(135deg, #3b82f622, #8b5cf622); border: 1px solid #3b82f644; border-radius: 16px; padding: 30px; text-align: center; margin-top: 30px; }
    .cta-title { font-size: 20px; font-weight: bold; margin-bottom: 10px; }
    .cta-text { color: #a1a1aa; margin-bottom: 20px; }
    .cta-button { display: inline-block; background: #3b82f6; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; }
    .footer { text-align: center; margin-top: 40px; padding-top: 30px; border-top: 1px solid #27272a; color: #71717a; font-size: 14px; }
    @media print { body { background: white; color: #1f1f23; } .section, .score-card { background: #f4f4f5; border-color: #e4e4e7; } }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">SB SECURITYBLOX</div>
      <h1 class="title">Security Maturity Assessment</h1>
      <p class="subtitle">Generated ${new Date().toLocaleDateString()} ${company ? `for ${company}` : ''}</p>
    </div>

    <div class="score-card">
      <div class="score-circle">
        <span class="score-value">${overallScore.toFixed(1)}</span>
        <span class="score-label">out of 5</span>
      </div>
      <div class="maturity-badge">${getMaturityLabel(overallScore)} Maturity</div>
    </div>

    <div class="section">
      <h2 class="section-title">Executive Summary</h2>
      <p style="margin-bottom: 15px;">
        ${company ? company + "'s" : "Your organization's"} security program achieved an overall maturity score of <strong style="color: ${scoreColor}">${overallScore.toFixed(1)} out of 5.0</strong>, 
        placing it at the <strong style="color: ${scoreColor}">${getMaturityLabel(overallScore)}</strong> maturity level.
        ${overallScore >= 4 ? ' This represents a well-established and continuously improving security posture.' :
         overallScore >= 3 ? ' This indicates a security program with defined processes that can be enhanced through optimization and automation.' :
         overallScore >= 2 ? ' This suggests foundational controls are in place but processes need formalization and consistent application.' :
         ' This indicates an early-stage security program requiring immediate attention to establish basic controls and policies.'}
      </p>
      <p style="margin-bottom: 15px;">
        <strong>Key Strengths:</strong> ${functionScores.filter(f => f.score >= 3.5).length > 0 
          ? 'Strong performance in ' + functionScores.filter(f => f.score >= 3.5).map(f => f.name).join(', ') + ' demonstrates mature capabilities in these areas.'
          : 'Focus on building foundational capabilities across all security functions to establish a baseline of maturity.'}
      </p>
      <p style="margin-bottom: 15px;">
        <strong>Priority Areas:</strong> ${topGaps.length > 0
          ? 'The assessment identified ' + topGaps.length + ' area' + (topGaps.length > 1 ? 's' : '') + ' requiring attention, with the most critical being ' + topGaps.slice(0, 3).map(g => g.name).join(', ') + '.'
          : 'No significant gaps were identified. Continue to monitor and improve all areas.'}
      </p>
      <p>
        <strong>Recommended Focus:</strong> ${
          overallScore < 2 
            ? 'Prioritize establishing basic security policies, deploying foundational controls, and gaining visibility into your environment.'
            : overallScore < 3 
            ? 'Focus on documenting and standardizing security processes. Implement consistent practices across all business units.'
            : overallScore < 4
            ? 'Pursue automation of security processes, implement continuous monitoring, and establish KPIs. Consider certifications like SOC 2 or ISO 27001.'
            : 'Maintain your strong posture through continuous improvement, threat hunting, and staying ahead of emerging threats.'
        }
      </p>
    </div>

    <div class="section">
      <h2 class="section-title">Understanding Maturity Levels</h2>
      <p style="color: #a1a1aa; font-size: 14px; margin-bottom: 15px;">This assessment uses a 5-level maturity model based on industry frameworks like NIST CSF and CMMI.</p>
      <div style="display: grid; gap: 10px;">
        <div style="display: flex; align-items: center; gap: 10px; padding: 10px; background: #ef444411; border: 1px solid #ef444433; border-radius: 8px;">
          <span style="width: 24px; height: 24px; background: #ef4444; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">1</span>
          <div><strong>Initial</strong> — Ad-hoc, reactive processes with little documentation</div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; padding: 10px; background: #f9731611; border: 1px solid #f9731633; border-radius: 8px;">
          <span style="width: 24px; height: 24px; background: #f97316; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">2</span>
          <div><strong>Developing</strong> — Basic processes emerging, some documentation</div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; padding: 10px; background: #eab30811; border: 1px solid #eab30833; border-radius: 8px;">
          <span style="width: 24px; height: 24px; background: #eab308; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">3</span>
          <div><strong>Defined</strong> — Documented and standardized processes</div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; padding: 10px; background: #22c55e11; border: 1px solid #22c55e33; border-radius: 8px;">
          <span style="width: 24px; height: 24px; background: #22c55e; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">4</span>
          <div><strong>Managed</strong> — Measured, controlled, and regularly reviewed</div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; padding: 10px; background: #3b82f611; border: 1px solid #3b82f633; border-radius: 8px;">
          <span style="width: 24px; height: 24px; background: #3b82f6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">5</span>
          <div><strong>Optimized</strong> — Continuously improving with automation</div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Function Scores</h2>
      ${functionScores.map(fn => {
        const color = fn.score >= 4 ? '#22c55e' : fn.score >= 3 ? '#eab308' : fn.score >= 2 ? '#f97316' : '#ef4444';
        return `<div class="function-row">
          <span class="function-name">${fn.name}</span>
          <div style="display: flex; align-items: center;">
            <span class="function-score" style="color: ${color}">${fn.score.toFixed(1)}</span>
            <div class="progress-bar"><div class="progress-fill" style="width: ${(fn.score/5)*100}%; background: ${color}"></div></div>
          </div>
        </div>`;
      }).join('')}
    </div>

    <div class="section">
      <h2 class="section-title">Top Gaps to Address</h2>
      ${topGaps.slice(0, 5).map((gap, i) => `<div class="gap-item">
        <div class="gap-number ${gap.rating > 1 ? 'warning' : ''}">${i + 1}</div>
        <div class="gap-content">
          <div class="gap-name">${gap.name}</div>
          <div class="gap-function">${gap.function} · Level ${gap.rating || 0}</div>
        </div>
      </div>`).join('')}
    </div>

    <div class="section">
      <h2 class="section-title">Detailed Ratings</h2>
      ${assessmentFunctions.map(fn => {
        const topicRows = fn.topics.map(t => {
          const rating = ratings[t.id] || 0;
          const levelClass = rating > 0 ? 'level-' + rating : '';
          const levelText = rating > 0 ? 'Level ' + rating : 'Not Rated';
          return '<div class="topic-row"><span>' + t.name + '</span><span class="level-badge ' + levelClass + '">' + levelText + '</span></div>';
        }).join('');
        return '<div class="topic-group"><div class="topic-group-title">' + fn.name + '</div>' + topicRows + '</div>';
      }).join('')}
    </div>

    ${userComments ? `<div class="section">
      <h2 class="section-title">Additional Context</h2>
      <p style="white-space: pre-wrap;">${userComments.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
    </div>` : ''}

    <div class="cta">
      <h3 class="cta-title">Want Help Improving Your Score?</h3>
      <p class="cta-text">SecurityBlox can help you build a roadmap to close these gaps.</p>
      <a href="https://securityblox.co/#contact" class="cta-button">Schedule a Consultation</a>
    </div>

    <div class="footer">
      <p>© ${new Date().getFullYear()} SecurityBlox LLC. All rights reserved.</p>
      <p>securityblox.co · hello@securityblox.co</p>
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
