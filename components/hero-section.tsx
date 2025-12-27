"use client";

import { Button } from "@/components/ui/button";
import { Play, Users, Trophy, Star, Sparkles, Award, VideoIcon, BellIcon, Phone, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "/hero-1.jpg",
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-5.jpg",
    "/hero-6.jpg",
  ];

  const meetingLinks = [
    { label: "G-Meet", icon: VideoIcon, bg: "bg-amber-500", href: "https://meet.google.com/vjj-cfpx-dav?pli=1" },
    { label: "START CALL", icon: Play, bg: "bg-[#1a5f5f]", href: "https://meet.jit.si/TelanganaChessAcademy" },
    { label: "Call Naresh", icon: Play, bg: "bg-indigo-600", href: "https://meet.google.com/wuk-nfie-mgx" },
    { label: "TCS Meeting", icon: Sparkles, bg: "bg-emerald-600", href: "https://meet.google.com/atu-ziid-ojg" },
    { label: "BCA Meeting", icon: BellIcon, bg: "bg-violet-600", href: "https://meet.google.com/uux-vyxa-pgq" },
    { label: "Call Rohith", icon: Phone, bg: "bg-rose-500", href: "https://meet.google.com/mxj-uwyj-vzp" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className="relative min-h-screen flex items-center bg-[#0B0F19] overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200 font-sans pt-10">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md text-indigo-300 text-xs font-semibold tracking-wide uppercase">
              <Star className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
              <span>Certified FIDE Coaches</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
                Telangana Chess Institute
              </span>
            </h1>

            {/* SIMPLE PRIMARY BUTTONS */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button asChild size="lg" className="bg-[#1a5f5f] hover:bg-[#134646] text-white font-bold px-8 h-14 rounded-xl text-lg shadow-sm transition-all">
                <Link href="https://coaching.telanganachessacademy.com/login" target="_blank">
                  <Users className="w-5 h-5 mr-2" /> ONLINE COACHING
                </Link>
              </Button>

              <Button asChild size="lg" className="bg-white hover:bg-slate-100 text-slate-950 font-bold px-8 h-14 rounded-xl text-lg shadow-sm transition-all">
                <Link href="https://pages.razorpay.com/pl_RimudLa05GzfHG/view" target="_blank">
                  <Trophy className="w-5 h-5 mr-2" /> EVENTS & TOURNAMENTS
                </Link>
              </Button>
            </div>

            {/* SIMPLE QUICK ACCESS GRID */}
            <div className="space-y-3">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Quick Access Links</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {meetingLinks.map((link, idx) => (
                  <Link key={idx} href={link.href} target="_blank" className={`flex items-center gap-2 p-4 ${link.bg} text-white rounded-xl hover:opacity-90 transition-all shadow-sm active:scale-95`}>
                    <link.icon className="w-4 h-4" />
                    <span className="font-bold text-xs uppercase tracking-wider">{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 pt-6">
              <div className="flex flex-col items-center justify-center text-center px-2">
                <span className="text-2xl sm:text-3xl font-black text-white">120+</span>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-medium mt-1">Tournaments</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center px-2">
                <span className="text-2xl sm:text-3xl font-black text-white">600+</span>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-medium mt-1">Students</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center px-2">
                <span className="text-2xl sm:text-3xl font-black text-white">60+</span>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-medium mt-1">Champions</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visuals */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-700/50 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-dashed border-slate-700/50 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

            <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-slate-700 shadow-2xl z-10">
                {heroImages.map((src, index) => (
                  <Image
                    key={index}
                    src={src}
                    alt="Chess Academy"
                    fill
                    className={`object-cover transition-all duration-1000 ${
                      index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-110"
                    }`}
                    priority={index === 0}
                  />
                ))}
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center gap-4">
                    <div className="bg-[#1a5f5f] p-3 rounded-lg text-white">
                       <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg leading-none">Join The Champions</p>
                      <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest mt-2">Become a Grandmaster</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
