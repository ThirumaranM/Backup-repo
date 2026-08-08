"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";

const MILESTONES = [
  {
    year: "1997",
    title: "Company Founded",
    desc: "Established by Sakthivel Chandran as a dedicated mechanical contractor in Cuddalore, Tamil Nadu, focusing on structural fabrication.",
  },
  {
    year: "2005",
    title: "Refinery & Piping Expansion",
    desc: "Began specialized high-precision SS & MS process pipeline fabrication for major chemical and pharmaceutical plants across South India.",
  },
  {
    year: "2012",
    title: "Major Client Acquisitions",
    desc: "Secured repeat contracts with Fortune 500 equivalent companies, including M/S Shasun Chemicals, Strides, Solara, and Sanmar Group.",
  },
  {
    year: "2020",
    title: "Pan-India Mobilization",
    desc: "Extended operations to cover more than 10 states in India, deploying specialized riggers and certified ASME-grade welding crews.",
  },
  {
    year: "Present",
    title: "Engineering Excellence",
    desc: "Currently executing complex multi-level structures, massive storage tankages, and round-the-clock plant turnaround maintenance.",
  }
];

export default function About() {
  return (
    <section id="about" className="pt-12 pb-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 radial-glow-blue opacity-30 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 radial-glow-gold opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left panel: Company Info */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
                Who We Are
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase leading-tight">
                30+ Years of <br />
                <span className="metallic-text">Mechanical Contracting</span>
              </h2>
            </div>
            
            <div className="flex flex-col gap-4 border-l-2 border-[#C89B3C]/20 pl-4 ml-1">
              <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed font-sans">
                <strong className="text-slate-900 dark:text-white font-semibold">Sri Thirumal Fabrications</strong> is a premier industrial mechanical contractor based in <span className="text-slate-900 dark:text-white font-medium">Cuddalore, Tamil Nadu</span>. Since our inception in <span className="text-[#C89B3C] font-semibold">1997</span>, we have specialized in the complete lifecycle of heavy industrial sites—from initial drafting and structural fabrication to mechanical equipment erection and long-term turnaround maintenance.
              </p>

              <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed font-sans">
                Our workforce is fully backed by <span className="text-slate-900 dark:text-white font-semibold">certified ASME welders</span>, expert riggers, site supervisors, and modern workshops equipped with specialized tooling. We strictly adhere to statutory compliances (PF, ESI) and maintain an exemplary <span className="text-[#C89B3C] font-semibold">zero-incident safety record</span>.
              </p>
            </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="flex items-center gap-3 p-3 rounded border border-slate-200 dark:border-slate-900 bg-white/60 dark:bg-[#050E1A]/40 backdrop-blur-sm">
                <ShieldCheck className="w-6 h-6 text-[#C89B3C]" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Safety First</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-300 font-medium">100% Insured & Compliant</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded border border-slate-200 dark:border-slate-900 bg-white/60 dark:bg-[#050E1A]/40 backdrop-blur-sm">
                <Award className="w-6 h-6 text-[#C89B3C]" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">ASME Standards</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-300 font-medium">High-Precision Welds</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-8">
             <div className="flex flex-col gap-1 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
                Our Journey
              </span>
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Timeline & Milestones
              </h3>
            </div>

            <div className="relative ml-4 lg:ml-8 pl-8 flex flex-col gap-8">
              {/* Vertical timeline line with gradient */}
              <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#C89B3C]/40 via-slate-300 dark:via-slate-800 to-slate-200/10 dark:to-slate-900/10 pointer-events-none" />

              {MILESTONES.map((milestone, idx) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative flex flex-col gap-1.5 group"
                >
                  {/* Timeline indicator node */}
                  <div className="absolute -left-[41px] top-1 w-6 h-6 rounded-full bg-[var(--background)] border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:border-[#C89B3C] group-hover:ring-4 group-hover:ring-[#C89B3C]/20 transition-all duration-300 z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-[#C89B3C] transition-colors duration-300" />
                  </div>

                  <div className="flex items-baseline gap-3">
                    <span className="font-display font-black text-lg md:text-xl text-[#C89B3C]">
                      {milestone.year}
                    </span>
                    <h4 className="text-xs uppercase font-bold tracking-widest text-slate-900 dark:text-white">
                      {milestone.title}
                    </h4>
                  </div>
                  
                  <p className="text-xs md:text-[13px] text-slate-700 dark:text-slate-200 font-medium font-sans leading-relaxed max-w-xl">
                    {milestone.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
