import Navbar from "@/components/Navbar";
import ContractorCard from "@/components/ContractorCard";
import { contractors } from "@/lib/data";
import { Search, SlidersHorizontal } from "lucide-react";

export default function ContractorsPage() {
  return (
    <main className="min-h-screen bg-[#0F1117]">
      <Navbar />
      <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#F59E0B] text-sm font-semibold uppercase tracking-widest mb-3">Directory</p>
          <h1 className="text-4xl font-black text-white mb-2">Find Roofing Contractors</h1>
          <p className="text-[#6B7280]">Verified, licensed roofers ready to quote your project.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1 flex items-center gap-2 bg-[#1E2330] border border-[#2A3144] rounded-xl px-4">
            <Search size={16} className="text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search by city, state, or service..."
              className="flex-1 bg-transparent text-white placeholder-[#6B7280] text-sm py-3.5 outline-none"
            />
          </div>
          <button className="flex items-center gap-2 bg-[#1E2330] border border-[#2A3144] text-[#6B7280] hover:text-white px-4 py-3.5 rounded-xl text-sm font-medium transition-colors">
            <SlidersHorizontal size={16} />
            Filters
          </button>
          <select className="bg-[#1E2330] border border-[#2A3144] text-[#6B7280] px-4 py-3.5 rounded-xl text-sm outline-none">
            <option>All States</option>
            <option>Texas</option>
            <option>Arizona</option>
            <option>Florida</option>
            <option>California</option>
          </select>
        </div>

        {/* Results count */}
        <p className="text-[#6B7280] text-sm mb-6">{contractors.length} contractors found</p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contractors.map(c => <ContractorCard key={c.id} c={c} />)}
        </div>
      </div>
    </main>
  );
}
