"use client";

import { Button } from "@/components/ui/button";
import { Play, Users, Trophy, Star, Sparkles, Award, VideoIcon, BellIcon, Phone, ChevronRight, Crown } from "lucide-react";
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
    "/hero.jpeg",
  ];

  const meetingLinks = [
    { label: "G-Meet", icon: VideoIcon, bg: "from-blue-600 to-indigo-600", href: "https://meet.google.com/vjj-cfpx-dav?pli=1" },
    { label: "START CALL", icon: Play, bg: "from-cyan-500 to-blue-600", href: "https://meet.jit.si/TelanganaChessAcademy" },
    { label: "Call NARESH", icon: Play, bg: "from-purple-600 to-fuchsia-600", href: "https://meet.google.com/wuk-nfie-mgx" },
    { label: "TCS Meeting", icon: Sparkles, bg: "from-emerald-600 to-teal-700", href: "https://meet.google.com/atu-ziid-ojg" },
    { label: "BCA Meeting", icon: BellIcon, bg: "from-rose-500 to-pink-600", href: "https://meet.google.com/uux-vyxa-pgq" },
    { label: "Call Rohith", icon: Phone, bg: "from-orange-500 to-red-600", href: "https://meet.google.com/mxj-uwyj-vzp" },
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
          <div className="lg:col-span-7 space-y-10">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md text-emerald-300 text-xs font-bold tracking-wide uppercase animate-pulse">
              <Crown className="w-3.5 h-3.5" />
              <span>Whatsapp +91 98 64 64 64 81</span>
            </div>

            <h1 className="text-xl sm:text-4xl md:text-3xl font-black tracking-tight text-white leading-[0.9]">
              TELANGANA CHESS {" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
                INSTITUTE
              </span>
            </h1>

            {/* VIBRANT PRIMARY BUTTONS */}
            <div className="flex flex-wrap gap-4 pt-2">
                 <Button asChild size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold px-8 h-16 rounded-2xl text-lg shadow-xl shadow-emerald-900/20 transition-all hover:scale-105 active:scale-95 border-0">
                <Link href="https://pages.razorpay.com/pl_RimudLa05GzfHG/view" target="_blank">
                  <Trophy className="w-6 h-6 mr-2" /> EVENTS & TOURNAMENTS
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold px-8 h-16 rounded-2xl text-lg shadow-xl shadow-red-900/20 transition-all hover:scale-105 active:scale-95 border-0">
                <Link href="https://coaching.telanganachessacademy.com/login" target="_blank">
                  <Users className="w-6 h-6 mr-2" /> ONLINE COACHING
                </Link>
              </Button>

           
            </div>

            {/* QUICK ACCESS GRID - DIFFERENT COLORS */}
            <div className="space-y-4">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">Direct Meeting Portals</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {meetingLinks.map((link, idx) => (
                  <Link key={idx} href={link.href} target="_blank" className="group">
                    <div className={`relative overflow-hidden flex items-center gap-3 p-4 bg-gradient-to-br ${link.bg} text-white rounded-2xl transition-all shadow-lg hover:shadow-2xl active:scale-95`}>
                      <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors" />
                      <link.icon className="w-5 h-5 relative z-10" />
                      <span className="font-bold text-xs uppercase tracking-widest relative z-10">{link.label}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 pt-8">
              <div className="flex flex-col items-center justify-center text-center px-2">
                <span className="text-3xl sm:text-4xl font-black text-white">120+</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-2">Tournaments</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center px-2">
                <span className="text-3xl sm:text-4xl font-black text-white">600+</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-2">Students</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center px-2">
                <span className="text-3xl sm:text-4xl font-black text-white">60+</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-2">Champions</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visuals */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-700/50 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-dashed border-slate-700/50 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

            <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden border-2 border-slate-700 shadow-2xl z-10">
                {heroImages.map((src, index) => (
                  <Image
                    key={index}
                    src={src}
                    alt="Bharat Chess Academy"
                    fill
                    className={`object-cover transition-all duration-1000 ${
                      index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-110"
                    }`}
                    priority={index === 0}
                  />
                ))}
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                
                <div className="absolute bottom-8 left-6 right-6">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl flex items-center gap-4">
                    <div className="bg-gradient-to-br from-amber-400 to-orange-600 p-3 rounded-xl text-white shadow-lg">
                       <Award className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-white font-black text-xl leading-none">JOIN THE BEST</p>
                      <p className="text-indigo-300 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">Master the Board</p>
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
