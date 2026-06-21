import { Shield, Star, Clock, CheckCircle } from "lucide-react";
import type { Contractor } from "@/lib/data";
import Link from "next/link";

export default function ContractorCard({ c }: { c: Contractor }) {
  const badgeColor =
    c.badge === "Top Rated" ? "bg-[#F59E0B] text-[#0F1117]" :
    c.badge === "Featured" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" :
    "bg-green-500/20 text-green-400 border border-green-500/30";

  return (
    <div className="card-hover bg-[#1E2330] border border-[#2A3144] rounded-2xl p-6 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center text-[#F59E0B] font-bold text-sm">
            {c.image}
          </div>
          <div>
            <h3 className="text-white font-semibold text-base leading-tight">{c.name}</h3>
            <p className="text-[#6B7280] text-sm">{c.company}</p>
          </div>
        </div>
        {c.badge && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColor}`}>
            {c.badge}
          </span>
        )}
      </div>

      {/* Location + Rating */}
      <div className="flex items-center justify-between">
        <span className="text-[#6B7280] text-sm">{c.city}, {c.state}</span>
        <div className="flex items-center gap-1.5">
          <Star size={14} className="text-[#F59E0B]" fill="#F59E0B" />
          <span className="text-white font-semibold text-sm">{c.rating}</span>
          <span className="text-[#6B7280] text-sm">({c.reviews})</span>
        </div>
      </div>

      {/* Services */}
      <div className="flex flex-wrap gap-2">
        {c.services.slice(0, 3).map((s) => (
          <span key={s} className="text-xs bg-[#0F1117] border border-[#2A3144] text-[#6B7280] px-2.5 py-1 rounded-lg">
            {s}
          </span>
        ))}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#2A3144]">
        <div className="text-center">
          <p className="text-white font-bold text-sm">{c.yearsExp}yr</p>
          <p className="text-[#6B7280] text-xs">Experience</p>
        </div>
        <div className="text-center border-x border-[#2A3144]">
          <p className="text-white font-bold text-sm">{c.jobsCompleted}</p>
          <p className="text-[#6B7280] text-xs">Jobs Done</p>
        </div>
        <div className="text-center">
          <p className="text-white font-bold text-sm truncate text-xs leading-4 mt-0.5">{c.responseTime}</p>
          <p className="text-[#6B7280] text-xs">Response</p>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex items-center gap-3">
        {c.licensed && (
          <div className="flex items-center gap-1 text-green-400 text-xs">
            <CheckCircle size={12} />
            <span>Licensed</span>
          </div>
        )}
        {c.insured && (
          <div className="flex items-center gap-1 text-green-400 text-xs">
            <Shield size={12} />
            <span>Insured</span>
          </div>
        )}
        <div className="flex items-center gap-1 text-[#6B7280] text-xs ml-auto">
          <Clock size={12} />
          <span>{c.responseTime}</span>
        </div>
      </div>

      {/* CTA */}
      <Link
        href="/get-quote"
        className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-[#0F1117] font-semibold text-sm py-2.5 rounded-xl text-center transition-colors block"
      >
        Request Free Quote
      </Link>
    </div>
  );
}
