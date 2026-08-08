"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Eye } from "lucide-react";
import Image from "next/image";

const CATEGORIES = ["All", "Pipelines", "Structural", "Equipment", "Tanks"];

const PROJECTS = [
  {
    title: "High-Pressure SS Process Lines",
    category: "Pipelines",
    client: "M/S Shasun Chemicals & Drugs Ltd",
    image: "/images/ss_piping_chemical_plant.png",
    desc: "Complete fabrication and erection of high-precision stainless steel pipeline network inside a chemical reactor room. Compliant with ASME standards and verified by pressure testing."
  },
  {
    title: "Multi-Level Structural Steel Erection",
    category: "Structural",
    client: "International Ingredients & Excipients Pvt Ltd",
    image: "/images/structural_steel_erection.png",
    desc: "Heavy structural steel columns and access walkways erection using mobile cranes. Features custom sandblasting and epoxy coat for corrosion protection."
  },
  {
    title: "Evaporation Plant Reactor Erection",
    category: "Equipment",
    client: "M/S Solara Active Pharma Sciences Ltd",
    image: "/images/distillation_columns.png",
    desc: "Erection of heavy duty glass-lined reactors (GLRs) and heat exchangers on a structure bay. Done using custom pulley systems and heavy rigging cranes."
  },
  {
    title: "SS Storage Tanks & Silos",
    category: "Tanks",
    client: "M/S Tagros Chemicals India Ltd",
    image: "/images/tank_fabrication_field.png",
    desc: "Workshop and field fabrication of cylindrical storage tanks. Includes rejacketing work, steam lining checks, and high density cladding insulation."
  },
  {
    title: "PTFE Piping & Manifold Headers",
    category: "Pipelines",
    client: "M/S Actavis Pharma Limited",
    image: "/images/ss_piping_chemical_plant.png", 
    desc: "Fabrication of PTFE-lined process pipe manifolds and gas header line routing on high elevation racks."
  },
  {
    title: "Heavy Duty Workshop Fabrication",
    category: "Structural",
    client: "M/S Stahl India Private Limited",
    image: "/images/industrial_workshop_welding.png",
    desc: "Pre-fabrication of heavy y-branch pipes and structural joints inside our workshop. Welded by certified ASME 6G welding crews."
  }
];

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeProject, setActiveProject] = useState<typeof PROJECTS[0] | null>(null);

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C89B3C]">
              Portfolio
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase">
              Completed <span className="gold-text">Projects Gallery</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium max-w-md font-sans">
              A showcase of our completed mechanical contracting works across pharmaceuticals, chemical, and heavy processing units.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded text-[10px] uppercase font-bold tracking-widest border transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#C89B3C] text-[#030812] border-[#C89B3C]"
                    : "bg-white dark:bg-[#050E1A] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-900 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.title}
                onClick={() => setActiveProject(project)}
                 className="group relative h-72 rounded overflow-hidden cursor-pointer border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-[#050E1A]/40 backdrop-blur-sm"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-85"
                />

                <div 
                  className="absolute inset-0 opacity-90 pointer-events-none"
                  style={{
                    background: "linear-gradient(to top, var(--fade-from) 0%, var(--fade-from-40) 50%, transparent 100%)"
                  }}
                />

                <div className="absolute inset-0 flex flex-col justify-end p-5 z-20">
                  <span className="text-[8px] uppercase tracking-widest font-mono text-[#C89B3C] mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-xs font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2 leading-snug">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center gap-1 text-[9px] text-slate-500 font-sans border-t border-slate-200 dark:border-slate-900/60 pt-2 w-full justify-between">
                    <span className="truncate max-w-[150px]">{project.client}</span>
                    <span className="flex items-center gap-1 text-[#C89B3C] font-semibold tracking-wider group-hover:translate-x-1 transition-transform">
                      VIEW <Eye className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                <div className="absolute top-4 right-4 w-6 h-6 rounded bg-white/80 dark:bg-[#030812]/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-3.5 h-3.5 text-[#C89B3C]" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-100/95 dark:bg-[#030812]/95 backdrop-blur-md p-4"
              onClick={() => setActiveProject(null)}
            >
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                className="w-full max-w-3xl bg-white dark:bg-[#050E1A] border border-slate-200 dark:border-slate-800 rounded relative overflow-hidden flex flex-col md:flex-row shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full md:w-1/2 h-64 md:h-auto min-h-[300px]">
                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent to-white/40 dark:to-[#050E1A]/40" />
                </div>

                <div className="w-full md:w-1/2 p-6 flex flex-col justify-between gap-6 relative">
                  <button
                    onClick={() => setActiveProject(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#030812] text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
                    aria-label="Close Details"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1 mt-4 md:mt-0">
                      <span className="text-[8px] uppercase tracking-widest font-mono text-[#C89B3C]">
                        Project Overview | {activeProject.category}
                      </span>
                      <h3 className="text-sm md:text-base font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        {activeProject.title}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-1.5 p-3 rounded bg-slate-50 dark:bg-[#030812] border border-slate-200 dark:border-slate-900">
                      <span className="text-[8px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">Client Organization</span>
                      <span className="text-[10px] font-bold text-slate-900 dark:text-white uppercase tracking-wider">{activeProject.client}</span>
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-200 font-medium leading-relaxed font-sans">
                      {activeProject.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-900">
                    <span className="text-[9px] text-slate-600 dark:text-slate-300 font-semibold uppercase tracking-widest font-mono">COMPLIANT WITH ASME / IS</span>
                    <button
                      onClick={() => setActiveProject(null)}
                      className="px-4 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-[#C89B3C] rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
