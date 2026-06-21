"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

const steps = ["Project", "Location", "Contact"];

const serviceOptions = [
  "Roof Replacement", "Roof Repair", "Leak Fix",
  "Storm Damage", "Gutter Install", "Inspection",
  "Flat Roof", "Metal Roofing", "Shingle Repair",
];

export default function GetQuotePage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    service: "", urgency: "", roofSize: "",
    address: "", city: "", state: "", zip: "",
    name: "", email: "", phone: "",
  });

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => setSubmitted(true);

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#0F1117]">
        <Navbar />
        <div className="pt-32 pb-20 px-4 flex items-center justify-center">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-[#F59E0B]" />
            </div>
            <h1 className="text-3xl font-black text-white mb-4">Quote Request Sent!</h1>
            <p className="text-[#6B7280] mb-8 leading-relaxed">
              We&apos;ve matched you with <span className="text-white font-semibold">3 verified contractors</span> in your area.
              Expect to hear back within <span className="text-white font-semibold">1–2 hours</span>.
            </p>
            <div className="bg-[#1E2330] border border-[#2A3144] rounded-2xl p-6 mb-8 text-left">
              <p className="text-[#6B7280] text-sm mb-3">What happens next:</p>
              {["Contractors review your request", "They call or text you directly", "You compare quotes and hire"].map((t, i) => (
                <div key={t} className="flex items-center gap-3 py-2.5 border-b border-[#2A3144] last:border-0">
                  <span className="w-6 h-6 rounded-full bg-[#F59E0B] text-[#0F1117] text-xs font-bold flex items-center justify-center">{i+1}</span>
                  <span className="text-white text-sm">{t}</span>
                </div>
              ))}
            </div>
            <Link href="/" className="text-[#F59E0B] text-sm font-semibold hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0F1117]">
      <Navbar />
      <div className="pt-28 pb-20 px-4 sm:px-6 max-w-xl mx-auto">
        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  i < step ? "bg-[#F59E0B] text-[#0F1117]" :
                  i === step ? "bg-[#F59E0B] text-[#0F1117]" :
                  "bg-[#1E2330] border border-[#2A3144] text-[#6B7280]"
                }`}>
                  {i < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span className={`text-sm font-medium ${i === step ? "text-white" : "text-[#6B7280]"}`}>{s}</span>
                {i < steps.length - 1 && <div className="w-12 h-px bg-[#2A3144] ml-2" />}
              </div>
            ))}
          </div>
          <div className="h-1 bg-[#2A3144] rounded-full">
            <div
              className="h-1 bg-[#F59E0B] rounded-full transition-all"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-[#1E2330] border border-[#2A3144] rounded-2xl p-8">
          {/* Step 1 — Project */}
          {step === 0 && (
            <div>
              <h2 className="text-2xl font-black text-white mb-2">What do you need done?</h2>
              <p className="text-[#6B7280] text-sm mb-6">Select the service that best describes your project.</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
                {serviceOptions.map(s => (
                  <button
                    key={s}
                    onClick={() => update("service", s)}
                    className={`text-sm py-2.5 px-3 rounded-xl border text-left transition-colors ${
                      form.service === s
                        ? "bg-[#F59E0B]/10 border-[#F59E0B] text-[#F59E0B]"
                        : "bg-[#0F1117] border-[#2A3144] text-[#6B7280] hover:border-[#374151] hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <label className="text-white text-sm font-medium block mb-2">How urgent is this?</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Emergency", "This week", "No rush"].map(u => (
                    <button
                      key={u}
                      onClick={() => update("urgency", u)}
                      className={`text-sm py-2.5 rounded-xl border transition-colors ${
                        form.urgency === u
                          ? "bg-[#F59E0B]/10 border-[#F59E0B] text-[#F59E0B]"
                          : "bg-[#0F1117] border-[#2A3144] text-[#6B7280] hover:text-white"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep(1)}
                disabled={!form.service || !form.urgency}
                className="w-full bg-[#F59E0B] disabled:opacity-40 hover:bg-[#D97706] text-[#0F1117] font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* Step 2 — Location */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-black text-white mb-2">Where&apos;s the property?</h2>
              <p className="text-[#6B7280] text-sm mb-6">We&apos;ll find contractors near you.</p>

              <div className="space-y-4 mb-6">
                {[
                  { key: "address", label: "Street Address", placeholder: "123 Main St" },
                  { key: "city", label: "City", placeholder: "Dallas" },
                  { key: "state", label: "State", placeholder: "TX" },
                  { key: "zip", label: "ZIP Code", placeholder: "75001" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-white text-sm font-medium block mb-1.5">{f.label}</label>
                    <input
                      type="text"
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => update(f.key, e.target.value)}
                      className="w-full bg-[#0F1117] border border-[#2A3144] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] text-sm outline-none focus:border-[#F59E0B]/50 transition-colors"
                    />
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="flex items-center gap-2 px-4 py-3.5 rounded-xl border border-[#2A3144] text-[#6B7280] hover:text-white text-sm transition-colors">
                  <ArrowLeft size={15} /> Back
                </button>
                <button
                  onClick={() => setStep(2)}
                  disabled={!form.city || !form.zip}
                  className="flex-1 bg-[#F59E0B] disabled:opacity-40 hover:bg-[#D97706] text-[#0F1117] font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3 — Contact */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-black text-white mb-2">How should contractors reach you?</h2>
              <p className="text-[#6B7280] text-sm mb-6">Your info is shared only with matched contractors.</p>

              <div className="space-y-4 mb-6">
                {[
                  { key: "name", label: "Full Name", placeholder: "John Smith", type: "text" },
                  { key: "email", label: "Email Address", placeholder: "john@email.com", type: "email" },
                  { key: "phone", label: "Phone Number", placeholder: "(555) 000-0000", type: "tel" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-white text-sm font-medium block mb-1.5">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => update(f.key, e.target.value)}
                      className="w-full bg-[#0F1117] border border-[#2A3144] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] text-sm outline-none focus:border-[#F59E0B]/50 transition-colors"
                    />
                  </div>
                ))}
              </div>

              <p className="text-[#6B7280] text-xs mb-6">
                By submitting, you agree to be contacted by up to 3 local roofing contractors regarding your project.
              </p>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex items-center gap-2 px-4 py-3.5 rounded-xl border border-[#2A3144] text-[#6B7280] hover:text-white text-sm transition-colors">
                  <ArrowLeft size={15} /> Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!form.name || !form.email || !form.phone}
                  className="flex-1 bg-[#F59E0B] disabled:opacity-40 hover:bg-[#D97706] text-[#0F1117] font-bold py-3.5 rounded-xl transition-colors"
                >
                  Get My Free Quotes →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
