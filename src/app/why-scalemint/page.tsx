import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Lock, 
  Coins,
  BarChart3,
  Trophy,
  Users,
  Target
} from 'lucide-react';

export default function WhyScaleMintPage() {
  return (
    <div className="py-12 bg-grid-pattern relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-radial-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: 'Why ScaleMint' }]} />
        </div>

        {/* Hero */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The ScaleMint Advantage</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Why Leading Media Teams Choose ScaleMint
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            In media buying, operational latency kills profitability. Explore our institutional advertising infrastructure engineered for high-growth agencies.
          </p>
        </div>

        {/* Why Advertisers Choose Us (Styled in ScaleMint Dark Navy/Emerald Theme) */}
        <div className="mb-20 rounded-3xl bg-[#090f1d] text-white p-6 sm:p-12 lg:p-16 shadow-2xl overflow-hidden relative border border-white/10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Eyebrow & Main Headings */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 relative z-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span>— Why Advertisers Choose Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Scale faster. Advertise smarter.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                Grow without limits.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Everything you need to launch and scale TikTok campaigns across global markets — backed by a team that&apos;s done it 3,000+ times.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
            {/* Left Featured Card (Dark gradient) */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#10182c] to-[#070b16] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden border border-emerald-500/30">
              <div className="relative z-10">
                {/* Icon badge */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/30 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                  <BarChart3 className="w-5 h-5" />
                </div>

                <div className="text-sm font-semibold text-slate-300">
                  Enterprise-grade ad management
                </div>

                <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mt-2">
                  $50M+
                </div>

                <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Managing and optimizing over $50 million in ad spend — ensuring account safety and outstanding ROI at scale. Your budget is in proven hands.
                </p>
              </div>

              {/* Bottom Metrics */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 relative z-10">
                <div>
                  <div className="text-2xl font-black text-white tracking-tight">
                    99.2%
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                    Uptime
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black text-emerald-400 tracking-tight">
                    &lt;2h
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                    Avg Response
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Cards Grid (2x2) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Card 1: Proven performance */}
              <div className="p-6 rounded-2xl bg-[#0b1224] border border-white/10 hover:border-emerald-500/30 shadow-sm transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Proven performance
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    3,000+ real-world projects over 8 years — continuously optimized, always delivering industry-leading results.
                  </p>
                </div>
              </div>

              {/* Card 2: Trusted by thousands */}
              <div className="p-6 rounded-2xl bg-[#0b1224] border border-white/10 hover:border-emerald-500/30 shadow-sm transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 flex items-center justify-center mb-4">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Trusted by thousands
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    2,000+ enterprise clients chose us as their long-term partner, built on trust and consistent value.
                  </p>
                </div>
              </div>

              {/* Card 3: Speed & reliability */}
              <div className="p-6 rounded-2xl bg-[#0b1224] border border-white/10 hover:border-emerald-500/30 shadow-sm transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center mb-4">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Speed &amp; reliability
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    Fast, precise, proactive operations — timely responses and real-time, data-driven optimization.
                  </p>
                </div>
              </div>

              {/* Card 4: TikTok-first expertise */}
              <div className="p-6 rounded-2xl bg-[#0b1224] border border-white/10 hover:border-emerald-500/30 shadow-sm transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    TikTok-first expertise
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    A platform-native team with deep knowledge of trends, buyer behavior, and TikTok-standard execution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deep Dive Pillars */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Engineered with Institutional Standards
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Our core infrastructure pillars are built to withstand high spend volatility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#090f1d] border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Capital Liquidity Engine</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We bridge international banking rails, payment corridors, and advertising billing systems so your media spend is continuously liquid and ready to deploy.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#090f1d] border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Zero-Trust Security</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Access tokens, proxy networks, and billing credentials are fully partitioned. Media buyers perform work in secure environments with strictly governed rights.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#090f1d] border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Zero Platform Halts</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                When ad sets are converting at maximum return, balance exhaustion is inexcusable. Automated top-up thresholds preserve your winning campaign trajectories.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0c1428] to-[#070b16] border border-emerald-500/30 p-8 sm:p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Upgrade Your Agency Ad Operations Today</h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mb-6">
            Stop losing thousands in halted auctions and fragmented payment management.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20"
            >
              <span>Login to Platform</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 border border-white/10 transition-colors"
            >
              <span>Schedule Architecture Review</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
