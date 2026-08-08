"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LOGS = [
  "INITIALIZING INDUSTRIAL INTERFACE...",
  "LOADING PROCEDURAL 3D REFINERY MODELS...",
  "CALIBRATING HEAT EXCHANGERS...",
  "ESTABLISHING PIPE RACK MATRIX...",
  "ASSEMBLING STRUCTURAL SCHEMATICS...",
  "COORDINATING CRANE LOGISTICS...",
  "ACTIVATING SPARKS & SMOKE PARTICLES...",
  "COMPILING METALLIC MATERIALS...",
  "SYSTEM STATUS: ONLINE. EXCELLENCE READY."
];

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const duration = 2400; 
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setIsFinished(true);
          setTimeout(() => {
            onComplete();
          }, 800); 
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Dynamically compute logIndex to avoid state synchronizations in useEffect
  const logIndex = progress < 100
    ? Math.min(Math.floor((progress / 100) * BOOT_LOGS.length), BOOT_LOGS.length - 1)
    : BOOT_LOGS.length - 1;

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--background)] select-none text-[var(--foreground)] font-mono"
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          <div className="absolute inset-0 radial-glow-blue opacity-50 pointer-events-none" />
          
          <div className="w-full max-w-lg px-6 flex flex-col gap-6 z-10">
            <div className="flex flex-col gap-1 items-center sm:items-start text-center sm:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#C89B3C] font-semibold"
              >
                ESTABLISHED 1997
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-xl md:text-2xl font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white flex flex-col sm:flex-row items-center gap-2"
              >
                <span>SRI THIRUMAL</span>
                <span className="text-[#C89B3C]">FABRICATIONS</span>
              </motion.h1>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-[#050E1A]/40 backdrop-blur-md p-6 rounded flex flex-col gap-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#C89B3C]" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#C89B3C]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#C89B3C]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#C89B3C]" />

              {/* Animated SVG Telemetry Grid */}
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center mt-2">
                {/* Inner Spinning Gear */}
                <svg className="w-12 h-12 text-[#C89B3C]/30 animate-[spin_8s_linear_infinite] relative z-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>

                {/* Outer SVG circles */}
                <svg className="absolute inset-0 w-full h-full -rotate-90 z-10" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    className="stroke-slate-200 dark:stroke-slate-900 fill-none"
                    strokeWidth="2"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    className="stroke-slate-300/40 dark:stroke-slate-800/40 fill-none"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="44"
                    className="stroke-[#C89B3C] fill-none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 44}
                    style={{
                      strokeDashoffset: 2 * Math.PI * 44 * (1 - progress / 100),
                    }}
                    transition={{ ease: "linear" }}
                  />
                </svg>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mt-2">
                <span className="animate-pulse tracking-wide font-mono text-[10px]">&gt; CORE_SYSTEM_LOAD</span>
                <span className="font-display text-[#C89B3C] font-bold text-sm">
                  {Math.floor(progress)}%
                </span>
              </div>

              <div className="w-full h-1 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden border border-slate-200 dark:border-slate-900">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#0B1F35] via-[#C89B3C] to-[#E5C158]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="h-6 overflow-hidden text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 tracking-wider">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={logIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                  >
                    &gt; {BOOT_LOGS[logIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            
            <div className="text-[9px] text-slate-500 dark:text-slate-600 text-center tracking-widest uppercase">
              INDUSTRIAL MECHANICAL ENGINEERING CONTRACTOR
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
