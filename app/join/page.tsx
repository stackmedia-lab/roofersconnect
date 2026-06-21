"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { CheckCircle, Shield, Star, TrendingUp, Users } from "lucide-react";

const services = [
  "Roof Replacement", "Roof Repair", "Storm Damage",
  "Commercial Roofing", "Flat Roofing", "Metal Roofing",
  "Gutters", "Inspections", "Emergency Repairs",
];

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "",
    city: "", state: "", zip: "", years: "", license: "",
    services: [] as string[],
  });

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const toggleService = (s: string) => setForm(f => ({
    ...f,
    services: f.services.includes(s)
      ? f.services.filter(x => x !== s)
      : [...f.services, s],
  }));

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#0F1117]">
        <Navbar />
        <div className="pt-32 pb-20 px-4 flex items-center justify-center">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-[#F59E0B]" />
            </div>
            <h1 className="text-3xl font-black text-white mb-4">Application Received!</h1>
            <p className="text-[#6B7280] mb-6 leading-relaxed">
              Welcome to RoofConnect, <span className="text-white font-semibold">{form.name}</span>!
              We&apos;ll review your application and activate your listing within <span className="text-white font-semibold">24 hours</span>.
            </p>
            <div className="bg-[#1E2330] border border-[#2A3144] rounded-2xl p-6 text-left">
              <p className="text-[#6B7280] text-sm mb-3">What&apos;s next:</p>
              {[
                "We verify your license & insurance",
                "Your profile goes live on the directory",
                "You start receiving qualified leads",
              ].map((t, i) => (
                <div key={t} className="flex items-center gap-3 py-2.5 border-b border-[#2A3144] last:border-0">
                  <span className="w-6 h-6 rounded-full bg-[#F59E0B] text-[#0F1117] text-xs font-bold flex items-center justify-center">{i+1}</span>
                  <span className="text-white text-sm">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0F1117]">
      <Navbar />
      <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Benefits */}
          <div className="lg:sticky lg:top-28">
            <p className="text-[#F59E0B] text-sm font-semibold uppercase tracking-widest mb-4">For Contractors</p>
            <h1 className="text-4xl font-black text-white mb-4 leading-tight">
              Grow your roofing business with qualified leads.
            </h1>
            <p className="text-[#6B7280] mb-10 text-lg leading-relaxed">
              Join 2,400+ contractors on RoofConnect and get connected with homeowners actively looking for your services.
            </p>

            <div className="space-y-4 mb-10">
              {[
                { icon: Users, title: "Real Homeowner Leads", desc: "Leads come from homeowners actively searching for roofers — not cold traffic." },
                { icon: TrendingUp, title: "Build Your Reputation", desc: "Collect reviews, showcase past work, and rank higher over time." },
                { icon: Shield, title: "Verified Badge", desc: "Your license and insurance are verified, building instant trust." },
                { icon: Star, title: "No Contracts", desc: "Month-to-month, cancel anytime. First 30 days completely free." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 bg-[#1E2330] border border-[#2A3144] rounded-xl p-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{title}</p>
                    <p className="text-[#6B7280] text-sm mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-xl p-4">
              <p className="text-[#F59E0B] text-sm font-semibold mb-1">Average contractor earns</p>
              <p className="text-white text-3xl font-black">$4,200/mo</p>
              <p className="text-[#6B7280] text-sm mt-1">in new jobs from RoofConnect leads</p>
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-[#1E2330] border border-[#2A3144] rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Create Your Free Listing</h2>

            <div className="space-y-4">
              {/* Name + Company */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "name", label: "Your Name", placeholder: "John Smith" },
                  { key: "company", label: "Company Name", placeholder: "Smith Roofing" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-white text-sm font-medium block mb-1.5">{f.label}</label>
                    <input
                      type="text"
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form] as string}
                      onChange={e => update(f.key, e.target.value)}
                      className="w-full bg-[#0F1117] border border-[#2A3144] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] text-sm outline-none focus:border-[#F59E0B]/50 transition-colors"
                    />
                  </div>
                ))}
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "email", label: "Email", placeholder: "you@company.com" },
                  { key: "phone", label: "Phone", placeholder: "(555) 000-0000" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-white text-sm font-medium block mb-1.5">{f.label}</label>
                    <input
                      type="text"
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form] as string}
                      onChange={e => update(f.key, e.target.value)}
                      className="w-full bg-[#0F1117] border border-[#2A3144] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] text-sm outline-none focus:border-[#F59E0B]/50 transition-colors"
                    />
                  </div>
                ))}
              </div>

              {/* Location */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { key: "city", label: "City", placeholder: "Dallas" },
                  { key: "state", label: "State", placeholder: "TX" },
                  { key: "zip", label: "ZIP", placeholder: "75001" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-white text-sm font-medium block mb-1.5">{f.label}</label>
                    <input
                      type="text"
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form] as string}
                      onChange={e => update(f.key, e.target.value)}
                      className="w-full bg-[#0F1117] border border-[#2A3144] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] text-sm outline-none focus:border-[#F59E0B]/50 transition-colors"
                    />
                  </div>
                ))}
              </div>

              {/* Years + License */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "years", label: "Years in Business", placeholder: "8" },
                  { key: "license", label: "License Number", placeholder: "TX-12345" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-white text-sm font-medium block mb-1.5">{f.label}</label>
                    <input
                      type="text"
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form] as string}
                      onChange={e => update(f.key, e.target.value)}
                      className="w-full bg-[#0F1117] border border-[#2A3144] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] text-sm outline-none focus:border-[#F59E0B]/50 transition-colors"
                    />
                  </div>
                ))}
              </div>

              {/* Services */}
              <div>
                <label className="text-white text-sm font-medium block mb-2">Services You Offer</label>
                <div className="flex flex-wrap gap-2">
                  {services.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleService(s)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                        form.services.includes(s)
                          ? "bg-[#F59E0B]/10 border-[#F59E0B] text-[#F59E0B]"
                          : "bg-[#0F1117] border-[#2A3144] text-[#6B7280] hover:text-white"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSubmitted(true)}
                disabled={!form.name || !form.company || !form.email || !form.phone}
                className="w-full bg-[#F59E0B] disabled:opacity-40 hover:bg-[#D97706] text-[#0F1117] font-bold py-3.5 rounded-xl transition-colors mt-2"
              >
                Submit Application — It&apos;s Free
              </button>

              <p className="text-[#6B7280] text-xs text-center">
                No credit card. First 30 days free. Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
