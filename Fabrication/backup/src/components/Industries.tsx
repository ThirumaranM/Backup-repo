"use client";

import { motion } from "framer-motion";
import { Beaker, Pill, Lightbulb, Flame, Wrench, Factory } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const INDUSTRIES = [
  {
    name: "Chemicals & Petrochemicals",
    desc: "Rigorous piping systems conforming to ASME B31.3 for transporting hazardous compounds and corrosives safely.",
    icon: Beaker,
    glow: "rgba(200, 155, 60, 0.12)"
  },
  {
    name: "Pharmaceuticals & API",
    desc: "Ultra-clean high-purity orbital SS piping systems matching strict sanitary FDA/WHO standards.",
    icon: Pill,
    glow: "rgba(168, 178, 189, 0.15)"
  },
  {
    name: "Energy & Power Plants",
    desc: "Heavy structures, high-pressure steam headers, structural coal pipe racks, and mechanical plant turnarounds.",
    icon: Lightbulb,
    glow: "rgba(200, 155, 60, 0.12)"
  },
  {
    name: "Edible Oil & Food Processing",
    desc: "Stainless steel storage tanks, utilities integration, high-volume process pipelines, and equipment rigging.",
    icon: Flame,
    glow: "rgba(168, 178, 189, 0.15)"
  },
  {
    name: "Automotives & Ancillaries",
    desc: "Large warehouse steel erection, machinery foundations rigging, and utility pipelines routing.",
    icon: Wrench,
    glow: "rgba(200, 155, 60, 0.12)"
  },
  {
    name: "Distilleries & Breweries",
    desc: "Heavy machinery shifts, boiler process piping, jacketed vessel installations, and plant maintenance.",
    icon: Factory,
    glow: "rgba(168, 178, 189, 0.15)"
  }
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 radial-glow-blue opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center gap-2 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
            Sectors We Support
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase">
            Industries <span className="gold-text">We Serve</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 font-medium max-w-md font-sans">
            Delivering precision engineering solutions across critical process sectors and heavy mechanical infrastructure systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, idx) => {
            const IconComponent = ind.icon;
            return (
              <SpotlightCard
                key={ind.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                spotlightColor={ind.glow}
                className="relative p-6 rounded bg-white/50 dark:bg-[#050E1A]/40 border border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800 hover:bg-white dark:hover:bg-[#050E1A]/60 transition-all duration-300 flex flex-col gap-4 group hover:shadow-[0_0_25px_rgba(200,155,60,0.06)]"
              >
                <div 
                  className="absolute top-6 left-6 w-8 h-8 rounded-full blur-xl pointer-events-none group-hover:opacity-100 transition-opacity duration-300 z-20"
                  style={{ backgroundColor: ind.glow }}
                />

                <div className="w-10 h-10 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#030812] flex items-center justify-center group-hover:border-[#C89B3C] transition-colors duration-300 relative z-20">
                  <IconComponent className="w-5 h-5 text-[#C89B3C] group-hover:scale-110 transition-transform" />
                </div>

                <div className="flex flex-col gap-1.5 relative z-20">
                  <h3 className="text-sm font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    {ind.name}
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-medium font-sans leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
