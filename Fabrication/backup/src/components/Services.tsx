"use client";

import { motion, useMotionValue, useTransform, useMotionTemplate } from "framer-motion";
import { Pipette, Construction, Activity, Database, KeyRound, Users } from "lucide-react";
import { MouseEvent } from "react";

const SERVICES = [
  {
    num: "01",
    title: "SS & MS Pipeline Fabrication",
    icon: Pipette,
    desc: "High-precision fabrication and erection of SS, MS, CS & GI process pipelines. Certified under ASME/IS codes for chemical, pharmaceutical, and food-grade plants.",
    details: ["Process pipeline welding & pressure testing", "ASME B31.3 compliance checks", "Chemical & Food grade SS polishing"]
  },
  {
    num: "02",
    title: "Structural Steel Fabrication",
    icon: Construction,
    desc: "Design, fabrication, and erection of industrial steel structures, pipe racks, platforms, access staircases, walkways, and mezzanines with blast & surface coatings.",
    details: ["Heavy pipe rack load calculation", "Surface sandblasting & epoxy paint", "Multi-level structural erection"]
  },
  {
    num: "03",
    title: "Equipment Erection Works",
    icon: Activity,
    desc: "Precision installation and alignment of heavy rotating machinery, industrial glass-lined reactors (GLRs), columns, heat exchangers, and pressure vessels.",
    details: ["Heavy shifting & crane engineering", "Precision leveling & epoxy grouting", "Commissioning support & alignment checks"]
  },
  {
    num: "04",
    title: "Tank Fabrication & Rejacketing",
    icon: Database,
    desc: "On-site and workshop fabrication of SS & MS storage tanks, silos, process vessels, and complex rejacketing of existing tanks for heating/cooling.",
    details: ["SS/MS storage tank construction", "Steam jacket repairs & cladding", "Insulation & metal lining work"]
  },
  {
    num: "05",
    title: "Plant Maintenance & Turnaround",
    icon: KeyRound,
    desc: "Complete preventive, corrective, and turnaround shutdown maintenance services. Overhaul of pumps, servicing of valves, compressors, and pipeline modifications.",
    details: ["24/7 shutdown emergency support", "Pump, valve, & rotary servicing", "Site welding repairs & hot work compliance"]
  },
  {
    num: "06",
    title: "Project Engineering & Manpower",
    icon: Users,
    desc: "End-to-end site project management. Direct supply of highly skilled mechanical crews, certified ASME 6G welders, fitters, riggers, and site safety supervisors.",
    details: ["ASME 6G certified welders supply", "Experienced riggers & mechanical fitters", "Comprehensive ESI/PF legal compliance"]
  }
];

function ServiceCard({ service }: { service: typeof SERVICES[0] }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    
    mouseX.set((x / width) - 0.5);
    mouseY.set((y / height) - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const glowX = useTransform(mouseX, [-0.5, 0.5], [0, 100]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [0, 100]);
  const background = useMotionTemplate`radial-gradient(
    250px circle at ${glowX}% ${glowY}%,
    rgba(200, 155, 60, 0.12) 0%,
    rgba(11, 31, 53, 0.05) 50%,
    transparent 100%
  )`;

  const IconComponent = service.icon;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      transition={{ type: "spring", stiffness: 150, damping: 20 }}
      className="glass-card rounded p-6 relative flex flex-col gap-5 group cursor-default"
    >
      <motion.div 
        className="absolute inset-0 pointer-events-none rounded opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background }}
      />
      
      <div className="absolute inset-0 border border-slate-200 dark:border-slate-900 rounded group-hover:border-[#C89B3C]/20 transition-colors duration-300 pointer-events-none" />

      <div className="flex justify-between items-start" style={{ transform: "translateZ(30px)" }}>
        <div className="w-10 h-10 rounded bg-slate-100 dark:bg-[#050E1A] border border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:border-[#C89B3C] group-hover:bg-[#C89B3C] transition-all duration-300 shadow-inner">
          <IconComponent className="w-5 h-5 text-[#C89B3C] group-hover:text-[#030812] transition-colors" />
        </div>
        <span className="font-display font-black text-xl text-slate-300 dark:text-slate-800 group-hover:text-[#C89B3C]/20 transition-colors tracking-tight">
          {service.num}
        </span>
      </div>

      <div className="flex flex-col gap-2" style={{ transform: "translateZ(20px)" }}>
        <h3 className="text-base font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          {service.title}
        </h3>
        
        <p className="text-xs text-slate-700 dark:text-slate-200 font-medium font-sans leading-relaxed">
          {service.desc}
        </p>
      </div>

      <ul className="flex flex-col gap-1 pt-3 border-t border-slate-200 dark:border-slate-900/60" style={{ transform: "translateZ(10px)" }}>
        {service.details.map((detail, idx) => (
          <li key={idx} className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300 font-medium font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89B3C] shadow-[0_0_8px_#C89B3C] group-hover:scale-125 transition-transform duration-300 shrink-0" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: "radial-gradient(#C89B3C 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] radial-glow-blue opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center gap-2.5 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
            Capabilities
          </span>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase">
            Our Core <span className="gold-text">Engineering Services</span>
          </h2>
          
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md font-sans">
            Delivering full-lifecycle mechanical engineering services conforming to international industrial safety standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1000px]">
          {SERVICES.map((service) => (
            <ServiceCard key={service.num} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
