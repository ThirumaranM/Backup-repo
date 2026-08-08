"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Settings } from "lucide-react";
import { useEffect, useState } from "react";

const RefineryScene = dynamic(() => import("./refinery/RefineryScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-50 dark:bg-[#030812]">
      <div className="flex flex-col items-center gap-4">
        <Settings className="w-8 h-8 animate-spin text-[#C89B3C]" />
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">Connecting Datalink...</span>
      </div>
    </div>
  )
});

interface StatCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function StatCounter({ end, suffix = "", duration = 1.5 }: StatCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const endVal = end;
    if (start === endVal) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / endVal), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === endVal) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span className="font-display font-black text-2xl md:text-4xl text-[#C89B3C] tracking-tight">
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center bg-transparent overflow-hidden">
      {/* 3D Canvas Background container */}
      <div className="absolute inset-0 z-10 w-full h-full lg:w-1/2 lg:left-1/2">
        <RefineryScene />
      </div>

      {/* Radiant Gradients to fade 3D into text */}
      <div 
        className="absolute inset-0 z-15 pointer-events-none lg:w-[65%]" 
        style={{
          background: "linear-gradient(to right, var(--fade-from) 0%, var(--fade-from-90) 60%, transparent 100%)"
        }}
      />
      <div 
        className="absolute bottom-0 left-0 w-full h-32 z-15 pointer-events-none" 
        style={{
          background: "linear-gradient(to top, var(--fade-from) 0%, transparent 100%)"
        }}
      />

      {/* Hero text panel */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-12 relative z-20 w-full flex flex-col justify-between min-h-screen lg:w-1/2 lg:mr-auto">
        <div className="flex flex-col gap-6 max-w-xl my-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full border border-[#C89B3C]/40 bg-[#0B1F35]/40 shadow-[0_0_20px_rgba(200,155,60,0.25)] backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89B3C] animate-pulse shadow-[0_0_10px_#C89B3C]" />
            <span className="text-[11px] uppercase font-bold tracking-widest text-[#C89B3C] drop-shadow-[0_0_6px_rgba(200,155,60,0.5)]">
              Fortune 500 Industrial mechanical contractor
            </span>
          </motion.div>

          <div className="flex flex-col gap-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.1] text-slate-900 dark:text-white"
            >
              Engineering <br />
              <span className="gold-text">Industrial Excellence</span> <br />
              Since 1997
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-3.5 max-w-lg p-4 dark:p-0 rounded-lg bg-white/40 dark:bg-transparent backdrop-blur-md dark:backdrop-blur-none border border-white/20 dark:border-transparent shadow-sm dark:shadow-none"
            >
              <p className="text-xs md:text-sm text-slate-800 dark:text-slate-300 font-semibold font-sans leading-relaxed tracking-wide uppercase">
                Executing core industrial services across South India:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pl-1">
                {[
                  "High-precision carbon/SS process piping",
                  "Heavy steel structural fabrication & erection",
                  "Pressure vessel shifting & rigging",
                  "Long-term mechanical plant maintenance",
                ].map((capability, index) => (
                  <div key={index} className="flex items-center gap-2.5 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C89B3C] shadow-[0_0_8px_#C89B3C] group-hover:scale-125 transition-transform duration-300 shrink-0" />
                    <span className="text-[12px] md:text-[13px] font-sans font-medium text-slate-800 dark:text-slate-300 group-hover:text-[#C89B3C] transition-colors duration-200 leading-snug">
                      {capability}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center mt-3"
          >
            <a
              href="#projects"
              className="px-5 py-3 rounded bg-[#C89B3C] font-bold text-xs uppercase tracking-widest text-[#030812] border border-[#C89B3C] hover:bg-transparent hover:text-[#C89B3C] hover:shadow-[0_0_15px_rgba(200,155,60,0.3)] transition-all duration-300 flex items-center gap-2 group"
            >
              View Projects
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#contact"
              className="px-5 py-3 rounded border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 backdrop-blur-sm font-bold text-xs uppercase tracking-widest text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white transition-all duration-300"
            >
              Request Quote
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 mt-12 border-t border-slate-200 dark:border-slate-900/50 max-w-xl w-full"
        >
          <div className="flex flex-col">
            <StatCounter end={30} suffix="+" />
            <span className="text-[10px] md:text-[11px] uppercase font-bold text-slate-500 dark:text-slate-300 tracking-widest mt-1">
              Years Experience
            </span>
          </div>
          
          <div className="flex flex-col">
            <StatCounter end={55} suffix="+" />
            <span className="text-[10px] md:text-[11px] uppercase font-bold text-slate-500 dark:text-slate-300 tracking-widest mt-1">
              Valued Clients
            </span>
          </div>
          
          <div className="flex flex-col">
            <StatCounter end={10} suffix="+" />
            <span className="text-[10px] md:text-[11px] uppercase font-bold text-slate-500 dark:text-slate-300 tracking-widest mt-1">
              States Served
            </span>
          </div>
          
          <div className="flex flex-col">
            <StatCounter end={100} suffix="%" />
            <span className="text-[10px] md:text-[11px] uppercase font-bold text-slate-500 dark:text-slate-300 tracking-widest mt-1">
              Satisfaction
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
