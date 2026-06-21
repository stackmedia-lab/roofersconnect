"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#2A3144] bg-[#0F1117]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#F59E0B] rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-[#0F1117]" fill="currentColor" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Roof<span className="text-[#F59E0B]">Connect</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/contractors" className="text-[#6B7280] hover:text-white text-sm font-medium transition-colors">
              Find Roofers
            </Link>
            <Link href="#how-it-works" className="text-[#6B7280] hover:text-white text-sm font-medium transition-colors">
              How It Works
            </Link>
            <Link href="#pricing" className="text-[#6B7280] hover:text-white text-sm font-medium transition-colors">
              For Contractors
            </Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/join" className="text-sm font-medium text-[#6B7280] hover:text-white transition-colors">
              List Your Business
            </Link>
            <Link
              href="/get-quote"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-[#0F1117] text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile menu */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-[#6B7280] hover:text-white">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden border-t border-[#2A3144] bg-[#0F1117] px-4 py-4 flex flex-col gap-4">
          <Link href="/contractors" className="text-[#6B7280] hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>Find Roofers</Link>
          <Link href="#how-it-works" className="text-[#6B7280] hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>How It Works</Link>
          <Link href="#pricing" className="text-[#6B7280] hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>For Contractors</Link>
          <Link href="/join" className="text-[#6B7280] hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>List Your Business</Link>
          <Link href="/get-quote" className="bg-[#F59E0B] text-[#0F1117] font-semibold text-sm px-4 py-2.5 rounded-lg text-center" onClick={() => setOpen(false)}>
            Get Free Quote
          </Link>
        </div>
      )}
    </nav>
  );
}
