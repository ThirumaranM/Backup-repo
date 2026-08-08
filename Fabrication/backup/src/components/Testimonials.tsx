"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Carried out various equipment installation, structural fabrication and erection, MS & SS pipeline works in our expansion project. Completed all works as per timelines demonstrating good quality. Accident-free man-hours during project execution. The overall performance exceeds our expectation.",
    author: "Shasun Chemicals and Drugs Ltd",
    location: "Cuddalore"
  },
  {
    quote: "Services for the MS piping, Chillers, Hot water Generators and related structural works were exemplary. Coordination for supply of materials and providing workspace was outstanding. This appreciation letter is unsolicited — arising from our immense satisfaction on your unstinted support.",
    author: "Hemair Systems India Ltd",
    location: "Hyderabad"
  },
  {
    quote: "Carried out various CS, SS Pipeline, MS Structural fabrication and erection works at our premises. They executed and completed the works as per the time lines agreed with our satisfactions. The overall performance is found satisfactory.",
    author: "Solara Active Pharma Sciences Ltd",
    location: "Pondicherry"
  },
  {
    quote: "Carried out various CS & SS pipeline, MS Structural fabrication and erection work at our formulation facility. They have completed the work satisfactorily. The overall performance related to fabrication and erection works were found satisfied.",
    author: "Strides Pharma Science Ltd",
    location: "Pondicherry"
  },
  {
    quote: "Successfully completed the piping and related fabrication work in our Phase-1 project. The workmanship is good. We wish them all success in future endeavours.",
    author: "Shimoga Life Sciences Pvt Ltd",
    location: "Andhra Pradesh"
  },
  {
    quote: "Services for Process plant Pipe Rack Structural fabrication and erection work with Material supply and Heavy-duty Equipment erection and S.S & M.S Pipeline Fabrication works were exemplary. Work was carried out and delivered on Time.",
    author: "International Ingredients & Excipients Pvt Ltd",
    location: "Naidupet"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#0B1F35]/10 to-[#C89B3C]/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col gap-2 mb-10 text-left">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C89B3C]">
            Client Appreciations
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase">
            Testimonials of <span className="gold-text">Performance</span>
          </h2>
        </div>

        {/* Carousel Window */}
        <div className="w-full min-h-[220px] flex items-center justify-center relative px-2 sm:px-8">
          <Quote className="absolute top-0 left-0 w-12 h-12 text-[#C89B3C]/10 -translate-y-4 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="glass-card-gold rounded p-6 sm:p-8 flex flex-col gap-6 w-full text-left relative"
            >
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-semibold leading-relaxed font-sans italic">
                &ldquo;{TESTIMONIALS[current].quote}&rdquo;
              </p>
              
              <div className="flex flex-col gap-1 border-t border-[#C89B3C]/20 dark:border-[#C89B3C]/10 pt-4 w-full">
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[#C89B3C]">
                  {TESTIMONIALS[current].author}
                </span>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                  {TESTIMONIALS[current].location}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="flex gap-2.5 mt-8 justify-start">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                current === idx 
                  ? "bg-[#C89B3C] w-6" 
                  : "bg-slate-300 dark:bg-slate-800 hover:bg-slate-400 dark:hover:bg-slate-600"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
