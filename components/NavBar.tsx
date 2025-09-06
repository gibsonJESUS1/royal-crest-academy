"use client";

import Link from "next/link";
import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-brand-700">
          <span className="inline-block h-8 w-8 rounded-lg bg-brand-600"></span>
          Royal Crest Academy
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#about" className="hover:text-brand-700">About</Link>
          <Link href="#programs" className="hover:text-brand-700">Programs</Link>
          <Link href="#facilities" className="hover:text-brand-700">Facilities</Link>
          <Link href="#contact" className="hover:text-brand-700">Contact</Link>
          <Link href="/admission" className="btn btn-primary text-sm">Admission</Link>
        </nav>

        <button
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container py-3 flex flex-col gap-3">
            <Link href="#about" onClick={()=>setOpen(false)}>About</Link>
            <Link href="#programs" onClick={()=>setOpen(false)}>Programs</Link>
            <Link href="#facilities" onClick={()=>setOpen(false)}>Facilities</Link>
            <Link href="#contact" onClick={()=>setOpen(false)}>Contact</Link>
            <Link href="/admission" className="btn btn-primary w-full text-center" onClick={()=>setOpen(false)}>Admission</Link>
          </div>
        </div>
      )}
    </header>
  );
}