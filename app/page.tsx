"use client";

import { useState } from "react";

interface Dimension {
  name: string;
  score: number;
  insight: string;
}

interface AssessmentResult {
  overallScore: number;
  riskLevel: "Low" | "Moderate" | "High" | "Critical";
  summary: string;
  dimensions: Dimension[];
  riskFlags: string[];
  recommendations: string[];
}

function getRiskColor(riskLevel: string) {
  switch (riskLevel) {
    case "Low":
      return "bg-green-100 text-green-700 border-green-200";
    case "Moderate":
      return "bg-amber-100 text-amber-700 border-amber-200";
    case "High":
      return "bg-red-100 text-red-700 border-red-200";
    case "Critical":
      return "bg-red-200 text-red-800 border-red-300";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

function getScoreColor(score: number) {
  if (score >= 75) return "bg-green-500";
  if (score >= 50) return "bg-amber-500";
  if (score >= 25) return "bg-red-500";
  return "bg-red-700";
}

function getScoreTextColor(score: number) {
  if (score >= 75) return "text-green-600";
  if (score >= 50) return "text-amber-600";
  if (score >= 25) return "text-red-600";
  return "text-red-700";
}

export default function Home() {
  const [vendorInput, setVendorInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [analyzedVendor, setAnalyzedVendor] = useState("");

  async function analyzeVendor() {
    if (!vendorInput.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    setAnalyzedVendor(vendorInput.trim());

    try {
      const res = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vendor: vendorInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error || "Assessment failed. Please try again.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* NAV */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur-sm z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Vendor<span className="text-indigo-600">Watch</span>
            </span>
            <div className="hidden md:flex items-center gap-6 text-sm text-slate-600">
              <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
              <a href="#demo" className="hover:text-slate-900 transition-colors">Demo</a>
              <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="hidden sm:block text-sm text-slate-600 hover:text-slate-900 transition-colors">Sign in</a>
            <a href="#" className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              Start free trial
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-24 pb-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full mb-6 uppercase tracking-wide">
              <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
              Vendor Risk Intelligence
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight tracking-tight text-slate-900 mb-6">
              Know before your<br />
              <span className="text-indigo-600">vendors fail you</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 max-w-xl">
              Monitor the financial health, security posture, and reliability of every SaaS vendor in your stack — before a surprise bankruptcy, breach, or outage hits your business.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#demo" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors text-sm">
                Try the live demo
              </a>
              <a href="#features" className="bg-white text-slate-700 px-6 py-3 rounded-lg font-semibold border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors text-sm">
                See how it works →
              </a>
            </div>
          </div>

          {/* Hero card mockup */}
          <div className="mt-16 grid sm:grid-cols-3 gap-4 max-w-2xl">
            {[
              { name: "Stripe", score: 91, level: "Low", color: "text-green-600" },
              { name: "Notion", score: 68, level: "Moderate", color: "text-amber-600" },
              { name: "Vercel", score: 84, level: "Low", color: "text-green-600" },
            ].map((v) => (
              <div key={v.name} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-slate-800 text-sm">{v.name}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${v.level === "Low" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>
                    {v.level}
                  </span>
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">{v.score}</div>
                <div className="text-xs text-slate-400 mb-3">Risk score</div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${v.level === "Low" ? "bg-green-500" : "bg-amber-500"}`} style={{ width: `${v.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-12 border-y border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-xs text-slate-400 uppercase tracking-widest font-medium mb-8">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {["Acme Corp", "Meridian", "Stackwell", "Pinewave", "Orbitly"].map((name) => (
              <span key={name} className="text-slate-400 font-semibold text-lg tracking-tight hover:text-slate-600 transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Your stack is a blindspot</h2>
            <p className="text-lg text-slate-500">
              You monitor your own infrastructure obsessively — but the 100+ vendors you depend on? Zero visibility.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                stat: "47 days",
                label: "Average warning before vendor bankruptcy",
                desc: "Most companies get no early signals before a vendor shuts down, leaving them scrambling to migrate.",
              },
              {
                stat: "60%",
                label: "Of companies affected by a vendor breach",
                desc: "Third-party breaches are now the #1 attack vector. Your vendor's security is your security.",
              },
              {
                stat: "$5,600/min",
                label: "Average cost of SaaS-related downtime",
                desc: "When a critical vendor goes down, the cascade hits revenue, reputation, and your team's time.",
              },
            ].map((item) => (
              <div key={item.label} className="bg-slate-50 border border-slate-100 rounded-2xl p-8">
                <div className="text-4xl font-bold text-indigo-600 mb-2">{item.stat}</div>
                <div className="font-semibold text-slate-800 mb-3 text-sm leading-snug">{item.label}</div>
                <div className="text-sm text-slate-500 leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Complete vendor intelligence</h2>
            <p className="text-lg text-slate-500">Four signal dimensions. One unified risk score. Continuous monitoring.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: "📊",
                title: "Financial Health Monitoring",
                desc: "Track funding runway, revenue signals, layoff news, and financial distress indicators. Know if your vendor is 6 months from bankruptcy before they do.",
              },
              {
                icon: "🔐",
                title: "Security Posture Scoring",
                desc: "Continuous monitoring of CVEs, breach history, bug bounty programs, and compliance certifications like SOC 2, ISO 27001, and HIPAA.",
              },
              {
                icon: "📈",
                title: "Reliability Benchmarking",
                desc: "Real uptime data, SLA performance history, and incident frequency — compared against industry benchmarks for vendors of similar size and type.",
              },
              {
                icon: "🗺️",
                title: "Dependency Mapping",
                desc: "Understand the blast radius of each vendor. See how deeply embedded a tool is across teams and workflows before making migration decisions.",
              },
            ].map((f) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-sm transition-shadow">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Up and running in minutes</h2>
            <p className="text-lg text-slate-500">No integrations to configure. No data to export. Just connect and monitor.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Connect your stack",
                desc: "Import your vendor list via CSV, or connect your SSO/identity provider to auto-discover every tool your team uses.",
              },
              {
                step: "2",
                title: "Get risk scores",
                desc: "VendorWatch immediately scores each vendor across financial health, security, reliability, and compliance dimensions.",
              },
              {
                step: "3",
                title: "Act on alerts",
                desc: "Receive real-time Slack and email alerts when a vendor's risk profile changes — with context and recommended next steps.",
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-5">
                <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE DEMO */}
      <section id="demo" className="py-24 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse"></span>
              Live Demo
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Analyze any vendor, right now</h2>
            <p className="text-lg text-slate-500">Enter any software vendor name to get an instant AI-powered risk assessment.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="flex gap-3 mb-6">
              <input
                type="text"
                value={vendorInput}
                onChange={(e) => setVendorInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && analyzeVendor()}
                placeholder="e.g. Salesforce, Notion, Stripe..."
                className="flex-1 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                onClick={analyzeVendor}
                disabled={loading || !vendorInput.trim()}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                Analyze Vendor
              </button>
            </div>

            {/* Loading */}
            {loading && (
              <div className="flex items-center gap-3 py-8 justify-center text-slate-500">
                <svg className="animate-spin w-5 h-5 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-sm">Analyzing vendor risk profile...</span>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
                {error}
              </div>
            )}

            {/* Results */}
            {result && !loading && (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{analyzedVendor}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">Risk Assessment</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`text-4xl font-bold ${getScoreTextColor(result.overallScore)}`}>
                        {result.overallScore}
                      </div>
                      <div className="text-xs text-slate-400">/ 100</div>
                    </div>
                    <span className={`text-sm font-semibold px-3 py-1.5 rounded-full border ${getRiskColor(result.riskLevel)}`}>
                      {result.riskLevel} Risk
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-slate-600 leading-relaxed">{result.summary}</p>

                {/* Dimensions */}
                <div className="space-y-4">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Risk Dimensions</h4>
                  {result.dimensions.map((dim) => (
                    <div key={dim.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">{dim.name}</span>
                        <span className={`font-bold text-sm ${getScoreTextColor(dim.score)}`}>{dim.score}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${getScoreColor(dim.score)}`}
                          style={{ width: `${dim.score}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-slate-500">{dim.insight}</p>
                    </div>
                  ))}
                </div>

                {/* Risk Flags */}
                <div className="bg-red-50 border border-red-100 rounded-xl p-4 space-y-2">
                  <h4 className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-3">Risk Flags</h4>
                  {result.riskFlags.map((flag, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-red-700">
                      <span className="flex-shrink-0">⚠️</span>
                      <span>{flag}</span>
                    </div>
                  ))}
                </div>

                {/* Recommendations */}
                <div className="bg-green-50 border border-green-100 rounded-xl p-4 space-y-2">
                  <h4 className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-3">Recommendations</h4>
                  {result.recommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-green-700">
                      <span className="flex-shrink-0">✓</span>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-500">Start free. Scale as your vendor portfolio grows.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$49",
                period: "/mo",
                desc: "For small teams monitoring core vendors.",
                features: ["Up to 25 vendors", "Daily risk scans", "Email alerts", "7-day history", "CSV import"],
                cta: "Get started",
                highlight: false,
              },
              {
                name: "Growth",
                price: "$199",
                period: "/mo",
                desc: "For growing companies with complex stacks.",
                features: ["Up to 150 vendors", "Real-time monitoring", "Slack + email alerts", "90-day history", "API access", "Dependency mapping"],
                cta: "Start free trial",
                highlight: true,
                badge: "Most Popular",
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                desc: "For large teams with advanced compliance needs.",
                features: ["Unlimited vendors", "Custom integrations", "SOC 2 reports", "Dedicated CSM", "SLA guarantee", "SSO / SAML"],
                cta: "Contact sales",
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-8 flex flex-col ${plan.highlight ? "bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-200" : "bg-white border-slate-200"}`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-indigo-600 text-xs font-bold px-3 py-1 rounded-full border border-indigo-200 shadow-sm">
                    {plan.badge}
                  </div>
                )}
                <div className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-indigo-200" : "text-slate-500"}`}>{plan.name}</div>
                <div className="flex items-end gap-1 mb-2">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-900"}`}>{plan.price}</span>
                  {plan.period && <span className={`text-sm mb-1.5 ${plan.highlight ? "text-indigo-200" : "text-slate-400"}`}>{plan.period}</span>}
                </div>
                <p className={`text-sm mb-6 ${plan.highlight ? "text-indigo-200" : "text-slate-500"}`}>{plan.desc}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className={`text-sm flex items-center gap-2 ${plan.highlight ? "text-indigo-100" : "text-slate-600"}`}>
                      <span className={`text-xs ${plan.highlight ? "text-indigo-200" : "text-indigo-600"}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`text-center py-3 rounded-lg font-semibold text-sm transition-colors ${
                    plan.highlight
                      ? "bg-white text-indigo-600 hover:bg-indigo-50"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 py-12 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-lg font-bold text-slate-800">
              Vendor<span className="text-indigo-600">Watch</span>
            </span>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-slate-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Security</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Contact</a>
            </div>
            <span className="text-sm text-slate-400">© 2026 VendorWatch. All rights reserved.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
