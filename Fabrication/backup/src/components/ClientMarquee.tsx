"use client";

const CLIENTS = [
  "M/S Shasun Chemicals & Drugs",
  "M/S Sanmar Speciality Chemicals",
  "M/S Actavis Pharma Limited",
  "M/S Aditya Birla, Grasim Industries",
  "M/S Sun Pharmaceuticals",
  "M/S Stahl India Private Limited",
  "M/S Chem Fab Alkalis Ltd",
  "M/S Tagros Chemicals India Ltd",
  "M/S Par Active Pharmaceuticals",
  "M/S Strides Pharma Science Ltd",
  "M/S Malladi Drugs & Pharmaceuticals",
  "M/S Solara Active Pharma Sciences",
  "M/S Hindustan Foods Ltd",
  "M/S Daikin Air Conditioning India",
  "M/S Life Cell"
];

export default function ClientMarquee() {
  const duplicatedClients = [...CLIENTS, ...CLIENTS];

  return (
    <section className="py-10 bg-slate-100/40 dark:bg-[#050E1A]/40 border-t border-b border-slate-200 dark:border-slate-900/50 overflow-hidden relative">
      <div 
        className="absolute top-0 bottom-0 left-0 w-24 z-10 pointer-events-none" 
        style={{
          background: "linear-gradient(to right, var(--fade-from) 0%, transparent 100%)"
        }}
      />
      <div 
        className="absolute top-0 bottom-0 right-0 w-24 z-10 pointer-events-none" 
        style={{
          background: "linear-gradient(to left, var(--fade-from) 0%, transparent 100%)"
        }}
      />
      
      <div className="max-w-7xl mx-auto px-6 mb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] text-center block">
          Trusted by 55+ Valued Clients Pan-India
        </span>
      </div>

      <div className="flex select-none overflow-hidden w-full relative">
        <div className="animate-marquee-infinite flex gap-6 items-center whitespace-nowrap">
          {duplicatedClients.map((client, idx) => (
            <div
              key={idx}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded border border-slate-200 dark:border-slate-900/60 bg-white/50 dark:bg-[#030812]/50 hover:border-[#C89B3C]/30 hover:bg-white dark:hover:bg-[#050E1A]/80 transition-colors duration-300 shadow-inner group cursor-default"
            >
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-700 dark:text-slate-200 group-hover:text-[#C89B3C] dark:group-hover:text-white transition-colors">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
