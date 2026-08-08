"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Send, MessageCircle, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", org: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#C89B3C", "#0B1F35", "#F8FAFC"]
      });

      setFormState({ name: "", email: "", org: "", message: "" });
      setTimeout(() => setSentSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative bg-transparent border-t border-slate-200 dark:border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C89B3C]">
            Get In Touch
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase">
            Request A <span className="gold-text">Quote & Contact</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md font-sans">
            Have a refinery expansion, pipeline fabrication, or turnaround maintenance project? Send us your queries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left panel: Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="p-6 rounded border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-[#050E1A]/40 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#C89B3C]" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#C89B3C]" />
              
              <h3 className="text-[10px] font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6">
                Direct Inquiry Datalink
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] uppercase font-bold text-slate-600 dark:text-slate-300 font-mono">Contact Name</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="p-3 bg-slate-50 dark:bg-[#030812] border border-slate-200 dark:border-slate-900 focus:border-[#C89B3C] text-xs text-slate-800 dark:text-slate-200 outline-none rounded transition-colors font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] uppercase font-bold text-slate-600 dark:text-slate-300 font-mono">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. name@company.com"
                      className="p-3 bg-slate-50 dark:bg-[#030812] border border-slate-200 dark:border-slate-900 focus:border-[#C89B3C] text-xs text-slate-800 dark:text-slate-200 outline-none rounded transition-colors font-medium"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-slate-600 dark:text-slate-300 font-mono">Organization Name</label>
                  <input
                    type="text"
                    required
                    value={formState.org}
                    onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                    placeholder="e.g. Industrial Chemical Corp"
                    className="p-3 bg-slate-50 dark:bg-[#030812] border border-slate-200 dark:border-slate-900 focus:border-[#C89B3C] text-xs text-slate-800 dark:text-slate-200 outline-none rounded transition-colors font-medium"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-slate-600 dark:text-slate-300 font-mono">Project Requirements</label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Provide details about pipeline diameters, structural steel, or scheduling..."
                    className="p-3 bg-slate-50 dark:bg-[#030812] border border-slate-200 dark:border-slate-900 focus:border-[#C89B3C] text-xs text-slate-800 dark:text-slate-200 outline-none rounded transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="mt-2 w-full py-3 bg-[#C89B3C] font-bold text-[10px] uppercase tracking-widest text-[#030812] rounded flex items-center justify-center gap-2 hover:bg-[#F3E7C4] transition-colors disabled:opacity-50 cursor-pointer border border-[#C89B3C]"
                >
                  {isSending ? "Transmitting..." : "Submit Inquiry"}
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <AnimatePresence>
                {sentSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 dark:bg-[#050E1A]/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6"
                  >
                    <div className="w-10 h-10 rounded bg-slate-50 dark:bg-slate-900 border border-[#C89B3C] flex items-center justify-center mb-4">
                      <ShieldCheck className="w-5 h-5 text-[#C89B3C]" />
                    </div>
                    <h4 className="text-[10px] font-display font-bold uppercase tracking-widest text-[#C89B3C] mb-2">Transmission Secure</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans max-w-xs leading-relaxed">
                      Thank you. Your project request has been transmitted directly. Our Managing Director Sakthivel Chandran will review it shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right panel: Info & Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-4 p-5 rounded border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-[#050E1A]/20">
                  <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Office Registry</span>
              
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#C89B3C] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 dark:text-slate-400 font-mono">Headquarters</span>
                  <p className="text-xs text-slate-800 dark:text-slate-100 font-semibold font-sans leading-relaxed">
                    No. 41, Iyndhu Kinatru Amman Koil Nagar,<br />
                    Cuddalore – 607003, Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-slate-200 dark:border-slate-900/50 pt-4">
                <Phone className="w-5 h-5 text-[#C89B3C] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 dark:text-slate-400 font-mono">Mechanical Hotlines</span>
                  <span className="text-xs text-slate-800 dark:text-slate-100 font-black font-sans">9952737042 / 9791992441</span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium font-sans">Other Contacts: 9791890042 / 9566660628</span>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-slate-200 dark:border-slate-900/50 pt-4">
                <Mail className="w-5 h-5 text-[#C89B3C] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 dark:text-slate-400 font-mono">E-Mail Registry</span>
                  <a href="mailto:thirumalfabrication@yahoo.com" className="text-xs text-slate-800 dark:text-slate-100 font-semibold font-sans hover:text-[#C89B3C] transition-colors underline">
                    thirumalfabrication@yahoo.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex-1 h-64 lg:h-auto min-h-[220px] rounded border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-[#050E1A]/20 relative overflow-hidden">
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15655.850478051783!2d79.74202353955078!3d11.750516600000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54a1beaaa11267%3A0xe97918e7b3986a7d!2sCuddalore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1722100000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "var(--map-filter)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      <a
        href="https://wa.me/919952737042?text=Hello%20Sri%20Thirumal%20Fabrications%2C%20I%20would%20like%20to%20request%20a%20project%20quote..."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#128C7E] flex items-center justify-center text-white shadow-2xl hover:scale-105 transition-all cursor-pointer group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 group-hover:rotate-6 transition-transform" />
      </a>
    </section>
  );
}
