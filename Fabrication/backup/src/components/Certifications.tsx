"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, FileText, ClipboardList } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const CERTS = [
  {
    title: "GST Registration",
    code: "33ABDFS9846C1ZH",
    authority: "Ministry of Finance, India",
    icon: FileText
  },
  {
    title: "ESI Compliance",
    code: "33000456120001001",
    authority: "Employees' State Insurance",
    icon: ShieldCheck
  },
  {
    title: "PF Registration",
    code: "CB/CUD/26789/EST",
    authority: "Employees' Provident Fund",
    icon: ClipboardList
  },
  {
    title: "ASME Qualified",
    code: "SEC-IX / ASME B31.3",
    authority: "ASME Welding Standards",
    icon: Award
  }
];

export default function Certifications() {
  return (
    <section className="py-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-2.5 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
            Statutory Compliances
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase">
            Registrations & <span className="gold-text">Certifications</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 font-medium max-w-md font-sans">
            Fully registered mechanical engineering contractor adhering strictly to government standards, labor insurances, and safety protocols.
          </p>
        </div>

        {/* Certs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTS.map((cert, idx) => {
            const IconComponent = cert.icon;
            return (
              <SpotlightCard
                key={cert.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded p-6 flex flex-col gap-4 relative overflow-hidden group hover:border-[#C89B3C]/30 transition-colors hover:shadow-[0_0_25px_rgba(200,155,60,0.06)]"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#C89B3C]/5 to-transparent rounded-bl-full pointer-events-none z-20" />

                <div className="w-10 h-10 rounded bg-slate-50 dark:bg-[#030812] border border-slate-200 dark:border-slate-800 flex items-center justify-center text-[#C89B3C] group-hover:scale-105 transition-transform relative z-20">
                  <IconComponent className="w-5 h-5" />
                </div>

                <div className="flex flex-col gap-1 relative z-20">
                  <h3 className="text-sm font-display font-bold uppercase tracking-wider text-slate-800 dark:text-slate-300">
                    {cert.title}
                  </h3>
                  
                  <span className="text-xs font-mono font-bold text-[#C89B3C] tracking-wide break-all">
                    {cert.code}
                  </span>
                  
                  <span className="text-[11px] text-slate-600 dark:text-slate-300 font-semibold font-sans tracking-wide uppercase mt-1">
                    {cert.authority}
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Engineering Standards Adherence bar */}
        <div className="mt-12 p-4 rounded border border-slate-200 dark:border-slate-900 bg-white/60 dark:bg-[#050E1A]/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Adherence to Engineering Standards
            </span>
            <span className="text-xs text-slate-700 dark:text-slate-200 font-semibold font-sans leading-relaxed">
              We execute SS & MS pipeline welding checking in strict compliance with ASME Section IX / B31.3 & IS standards.
            </span>
          </div>
          <span className="px-3 py-1 rounded border border-[#C89B3C]/20 bg-[#C89B3C]/5 text-[11px] font-mono font-bold text-[#C89B3C] tracking-widest uppercase">
            ASME / IS COMPLIANT
          </span>
        </div>

      </div>
    </section>
  );
}
