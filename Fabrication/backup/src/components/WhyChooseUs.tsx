import { Shield, Sparkles, Trophy, Clock, CheckCircle2, Factory } from "lucide-react";
import { motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

const STRENGTHS = [
  {
    title: "Safety First Culture",
    desc: "100% compliant with industrial safety regulations, complete safety gear, strict site policies, and zero-accident record.",
    icon: Shield
  },
  {
    title: "Uncompromising Quality",
    desc: "High-grade SS & MS raw material supply, precise ASME B31.3 checking, and meticulous NDT pressure testing.",
    icon: CheckCircle2
  },
  {
    title: "Engineering Excellence",
    desc: "Innovative mechanical rigging methodologies and structural planning to optimize material yield and strength.",
    icon: Trophy
  },
  {
    title: "Experienced Team",
    desc: "Led by Managing Director Sakthivel Chandran and supported by skilled supervisors with decades of refinery project experience.",
    icon: Sparkles
  },
  {
    title: "On-time Delivery",
    desc: "Strict adherence to shutdown schedules and project timelines to prevent operational downtime for our clients.",
    icon: Clock
  },
  {
    title: "Modern Workshops",
    desc: "Equipped with high-performance TIG/MIG welding sets, pipe bending equipment, and heavy shifts pulley tackles.",
    icon: Factory
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="absolute right-0 top-1/2 w-96 h-96 radial-glow-blue opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12">
          <div className="lg:col-span-6 flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
              Why Sri Thirumal Fabrications
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase">
              Our Core <span className="gold-text">Strengths & Values</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium font-sans leading-relaxed">
              We separate ourselves through exceptional engineering standards, rigorous safety protocols, and a deep commitment to delivering every project within budget and on time.
            </p>
          </div>
        </div>

        {/* Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STRENGTHS.map((strength, idx) => {
            const IconComponent = strength.icon;
            return (
              <SpotlightCard
                key={strength.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-5 rounded border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-[#050E1A]/20 hover:border-slate-300 dark:hover:border-slate-800 hover:bg-white dark:hover:bg-[#050E1A]/40 transition-all duration-300 flex items-start gap-4 relative overflow-hidden group animate-fade-in hover:shadow-[0_0_25px_rgba(200,155,60,0.06)]"
              >
                <div className="absolute left-0 top-0 w-1 h-full bg-[#C89B3C] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom z-20" />

                <div className="p-2.5 rounded bg-slate-50 dark:bg-[#030812] border border-slate-200 dark:border-slate-800 group-hover:border-[#C89B3C] transition-colors duration-300 relative z-20">
                  <IconComponent className="w-5 h-5 text-[#C89B3C]" />
                </div>

                <div className="flex flex-col gap-1 relative z-20">
                  <h3 className="text-sm font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    {strength.title}
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-medium font-sans leading-relaxed">
                    {strength.desc}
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
