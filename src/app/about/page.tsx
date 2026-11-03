import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ShieldCheck, Cpu, Code2, Users2, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  const principles = [
    {
      title: 'Operational Transparency',
      desc: 'We never invent metrics, falsify customer counts, or create opaque billing markups. What you spend on advertising is tracked to the exact cent on an auditable ledger.',
      icon: ShieldCheck
    },
    {
      title: 'Engineering Resilience',
      desc: 'Ad platforms are volatile. We design automated fallback corridors, warm reserve accounts, and proxy hygiene so high-performing campaigns maintain momentum.',
      icon: Cpu
    },
    {
      title: 'Decoupled Financial Rails',
      desc: 'By separating credit card risk from active campaign runtimes, media buyers are shielded from random card processor security freezes.',
      icon: Code2
    },
    {
      title: 'Agency-Centric Partnership',
      desc: 'We operate as an infrastructure partner for media teams, giving them the backend tools, role permissions, and capital liquidity to handle 6 and 7-figure monthly budgets.',
      icon: Users2
    }
  ];

  return (
    <div className="py-12 bg-grid-pattern relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-radial-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: 'About ScaleMint' }]} />
        </div>

        {/* Section 1: Who We Are & Section 2: Our Mission (Styled in ScaleMint Dark Navy/Emerald Theme) */}
        <div className="mb-20 rounded-3xl bg-[#090f1d] text-white shadow-2xl overflow-hidden border border-white/10">
          {/* Part 1: Who We Are (1st Pic) */}
          <div className="p-8 sm:p-14 lg:p-16 border-b border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span>— Who We Are</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] max-w-3xl">
              An official TikTok agency,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                global by design
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              ScaleMint is a specialized partner within the TikTok ecosystem, providing verified agency ad accounts and growth solutions to businesses across Europe, the Middle East, and beyond.
            </p>
          </div>

          {/* Part 2: Our Mission (2nd Pic) */}
          <div className="p-8 sm:p-14 lg:p-16 bg-[#070b16]/70">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span>— Our Mission</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-8">
              Built on data, execution, and trust
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Narrative & Checkmarks */}
              <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
                <p>
                  We combine data-driven insight, hands-on execution, and creative strategy to help brands reach the right audience, raise conversion rates, and optimize advertising costs.
                </p>
                <p>
                  With ScaleMint, businesses do not just run ads — they gain a real competitive advantage on one of the fastest-growing digital platforms today.
                </p>

                <div className="pt-2 space-y-3">
                  <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                      ✓
                    </span>
                    <span>One brand, consistent across every global market</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                      ✓
                    </span>
                    <span>Transparent operations and accountable campaign delivery</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                      ✓
                    </span>
                    <span>A connected, one-stop ecosystem of solutions</span>
                  </div>
                </div>
              </div>

              {/* Right Column: 4 Big Metric Numbers */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-8 sm:gap-10 p-6 sm:p-8 rounded-2xl bg-[#0b1224] border border-white/10 shadow-xl">
                <div>
                  <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    8+
                  </div>
                  <div className="text-xs font-semibold text-slate-400 mt-1">
                    Years of experience
                  </div>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    5,000+
                  </div>
                  <div className="text-xs font-semibold text-slate-400 mt-1">
                    Accounts delivered
                  </div>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    2,000+
                  </div>
                  <div className="text-xs font-semibold text-slate-400 mt-1">
                    Clients served
                  </div>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight">
                    $50M+
                  </div>
                  <div className="text-xs font-semibold text-slate-400 mt-1">
                    Ad spend / year
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guiding Principles Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Our Core Operating Principles
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              The ethical and engineering standards that guide everything we ship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#090f1d] border border-white/10 hover:border-emerald-500/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0c1428] to-[#070b16] border border-emerald-500/30 p-8 sm:p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">Partner with ScaleMint</h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mb-6">
            Experience what institutional advertising infrastructure feels like.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20"
            >
              <span>Login to Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-semibold text-xs hover:bg-white/15 border border-white/10 transition-colors"
            >
              <span>Contact Our Leadership</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
