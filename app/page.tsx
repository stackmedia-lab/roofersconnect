import Link from "next/link";
import { ArrowRight, Shield, Star, Zap, CheckCircle, MapPin, TrendingUp, Users, DollarSign } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContractorCard from "@/components/ContractorCard";
import { contractors, stats, howItWorks } from "@/lib/data";

export default function Home() {
  const featured = contractors.filter(c => c.badge === "Top Rated" || c.badge === "Featured").slice(0, 3);

  return (
    <main className="min-h-screen bg-[#0F1117]">
      <Navbar />

      {/* ── HERO ── */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Homeowner */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full px-4 py-1.5 mb-6">
              <Zap size={12} className="text-[#F59E0B]" fill="#F59E0B" />
              <span className="text-[#F59E0B] text-xs font-semibold tracking-wide uppercase">
                #1 Roofing Network in the USA
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-black text-white leading-[1.05] tracking-tight mb-6">
              Find a Roofer
              <br />
              <span className="text-[#F59E0B]">You Can Trust.</span>
              <br />
              <span className="text-[#374151]">In Minutes.</span>
            </h1>

            <p className="text-[#6B7280] text-lg leading-relaxed mb-8 max-w-lg">
              We connect homeowners with verified, licensed roofing contractors in their area.
              Get 3 free quotes from top-rated roofers — no spam, no sales calls.
            </p>

            {/* Search Bar */}
            <div className="flex gap-3 max-w-md mb-6">
              <div className="flex-1 flex items-center gap-2 bg-[#1E2330] border border-[#2A3144] rounded-xl px-4">
                <MapPin size={16} className="text-[#6B7280]" />
                <input
                  type="text"
                  placeholder="Enter your ZIP code"
                  className="flex-1 bg-transparent text-white placeholder-[#6B7280] text-sm py-3.5 outline-none"
                />
              </div>
              <Link
                href="/get-quote"
                className="bg-[#F59E0B] hover:bg-[#D97706] text-[#0F1117] font-bold px-5 py-3.5 rounded-xl transition-colors whitespace-nowrap flex items-center gap-2 text-sm"
              >
                Get Quotes <ArrowRight size={15} />
              </Link>
            </div>

            {/* Trust Line */}
            <div className="flex items-center gap-6 text-sm text-[#6B7280]">
              <div className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-green-400" />
                <span>Free — no obligation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield size={14} className="text-green-400" />
                <span>Verified contractors only</span>
              </div>
            </div>
          </div>

          {/* Right — Contractor Signup Card */}
          <div className="bg-[#1E2330] border border-[#2A3144] rounded-2xl p-8 amber-glow">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={18} className="text-[#F59E0B]" />
              <span className="text-[#F59E0B] text-sm font-semibold">For Roofing Contractors</span>
            </div>
            <h2 className="text-white text-2xl font-bold mb-2">
              Grow your business with qualified leads.
            </h2>
            <p className="text-[#6B7280] text-sm mb-6 leading-relaxed">
              Join 2,400+ contractors already receiving homeowner leads through RoofConnect. No cold calls — just ready-to-hire customers.
            </p>

            <div className="space-y-3 mb-8">
              {[
                { icon: Users, text: "Leads sent directly to your phone" },
                { icon: Star, text: "Build your rating and get more jobs" },
                { icon: DollarSign, text: "Pay only for leads that match your area" },
                { icon: Shield, text: "Verified profile builds instant trust" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={13} className="text-[#F59E0B]" />
                  </div>
                  <span className="text-[#9CA3AF] text-sm">{text}</span>
                </div>
              ))}
            </div>

            <Link
              href="/join"
              className="block w-full bg-[#F59E0B] hover:bg-[#D97706] text-[#0F1117] font-bold text-sm py-3.5 rounded-xl text-center transition-colors"
            >
              List Your Business Free →
            </Link>
            <p className="text-[#6B7280] text-xs text-center mt-3">First 30 days free. No credit card required.</p>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="border-y border-[#2A3144] bg-[#1E2330]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-black text-white mb-1">{s.value}</p>
                <p className="text-[#6B7280] text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#F59E0B] text-sm font-semibold uppercase tracking-widest mb-3">Simple Process</p>
          <h2 className="text-4xl font-black text-white">How RoofConnect Works</h2>
          <p className="text-[#6B7280] mt-4 max-w-md mx-auto">Three steps from roof problem to hired contractor — usually in under an hour.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {howItWorks.map((step, i) => (
            <div key={step.step} className="relative bg-[#1E2330] border border-[#2A3144] rounded-2xl p-8">
              {i < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-3 z-10 w-6 h-px bg-[#2A3144]" />
              )}
              <span className="text-5xl font-black text-[#F59E0B]/20 leading-none block mb-4">{step.step}</span>
              <h3 className="text-white font-bold text-lg mb-3">{step.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED CONTRACTORS ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#F59E0B] text-sm font-semibold uppercase tracking-widest mb-3">Top Rated</p>
            <h2 className="text-4xl font-black text-white">Featured Contractors</h2>
          </div>
          <Link href="/contractors" className="hidden md:flex items-center gap-2 text-[#6B7280] hover:text-white text-sm font-medium transition-colors">
            View all <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map(c => <ContractorCard key={c.id} c={c} />)}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link href="/contractors" className="text-[#F59E0B] text-sm font-semibold">
            View all contractors →
          </Link>
        </div>
      </section>

      {/* ── PRICING for contractors ── */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#F59E0B] text-sm font-semibold uppercase tracking-widest mb-3">For Contractors</p>
          <h2 className="text-4xl font-black text-white">Simple, Transparent Pricing</h2>
          <p className="text-[#6B7280] mt-4 max-w-md mx-auto">Start free. Upgrade when you start getting jobs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              name: "Starter",
              price: "Free",
              sub: "First 30 days",
              features: ["Listed on directory", "Up to 3 leads/month", "Basic profile", "Email support"],
              cta: "Get Started Free",
              highlight: false,
            },
            {
              name: "Pro",
              price: "$149",
              sub: "/month",
              features: ["Featured listing", "Unlimited leads", "Priority placement", "Review management", "Phone support", "Custom profile badge"],
              cta: "Start Pro",
              highlight: true,
            },
            {
              name: "Pay Per Lead",
              price: "$45",
              sub: "/lead",
              features: ["No monthly fee", "Pay only for leads", "Exclusive leads", "Lead quality guarantee"],
              cta: "Buy Leads",
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col gap-6 border ${
                plan.highlight
                  ? "bg-[#F59E0B] border-[#F59E0B]"
                  : "bg-[#1E2330] border-[#2A3144]"
              }`}
            >
              <div>
                <p className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-[#0F1117]" : "text-[#6B7280]"}`}>{plan.name}</p>
                <div className="flex items-end gap-1">
                  <span className={`text-4xl font-black ${plan.highlight ? "text-[#0F1117]" : "text-white"}`}>{plan.price}</span>
                  <span className={`text-sm mb-1 ${plan.highlight ? "text-[#0F1117]/60" : "text-[#6B7280]"}`}>{plan.sub}</span>
                </div>
              </div>

              <ul className="space-y-3 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5">
                    <CheckCircle size={14} className={plan.highlight ? "text-[#0F1117]" : "text-[#F59E0B]"} />
                    <span className={`text-sm ${plan.highlight ? "text-[#0F1117]" : "text-[#9CA3AF]"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/join"
                className={`block text-center py-3 rounded-xl font-bold text-sm transition-colors ${
                  plan.highlight
                    ? "bg-[#0F1117] text-white hover:bg-[#1E2330]"
                    : "bg-[#F59E0B] text-[#0F1117] hover:bg-[#D97706]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center bg-[#1E2330] border border-[#2A3144] rounded-3xl p-12 amber-glow">
          <h2 className="text-4xl font-black text-white mb-4">
            Need a roof fixed? <span className="text-[#F59E0B]">Let&apos;s find your roofer.</span>
          </h2>
          <p className="text-[#6B7280] mb-8 text-lg">Free quotes. No spam. Verified professionals only.</p>
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-[#0F1117] font-bold px-8 py-4 rounded-xl transition-colors text-base"
          >
            Get My Free Quotes <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#2A3144] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#F59E0B] rounded-lg flex items-center justify-center">
              <Zap size={13} className="text-[#0F1117]" fill="currentColor" />
            </div>
            <span className="text-white font-bold">Roof<span className="text-[#F59E0B]">Connect</span></span>
          </div>
          <div className="flex gap-6 text-[#6B7280] text-sm">
            <Link href="/contractors" className="hover:text-white transition-colors">Find Roofers</Link>
            <Link href="/join" className="hover:text-white transition-colors">Join as Contractor</Link>
            <Link href="/get-quote" className="hover:text-white transition-colors">Get a Quote</Link>
          </div>
          <p className="text-[#6B7280] text-sm">© 2026 RoofConnect. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
