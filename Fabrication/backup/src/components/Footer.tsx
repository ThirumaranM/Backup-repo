"use client";

import { Hammer, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-transparent border-t border-slate-200 dark:border-slate-900/60 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Logo/Description */}
          <div className="flex flex-col gap-4">
            <a href="#home" className="flex items-center gap-2 group self-start">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0B1F35] to-[#C89B3C] flex items-center justify-center border border-slate-700 shadow-inner">
                <Hammer className="w-4 h-4 text-slate-100 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-sm tracking-wide text-slate-900 dark:text-white">
                  SRI THIRUMAL
                </span>
                <span className="text-[11px] font-bold text-[#C89B3C] uppercase tracking-widest leading-none">
                  FABRICATIONS
                </span>
              </div>
            </a>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
              Industrial mechanical engineering contractor executing heavy pipeline fabrication, equipment installation, structural works, and maintenance packages since 1997.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-display font-bold uppercase tracking-widest text-[#C89B3C]">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {["Home", "About Us", "Services", "Projects", "Why Choose Us"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                    className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors uppercase tracking-wider"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-display font-bold uppercase tracking-widest text-[#C89B3C]">
              Services Catalog
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                "SS & MS Piping",
                "Structural Steelwork",
                "Equipment Erection",
                "Tank Fabrication",
                "Plant Maintenance",
                "Project Staffing"
              ].map((serv) => (
                <li key={serv} className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  {serv}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-display font-bold uppercase tracking-widest text-[#C89B3C]">
              Connect & Socials
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
              Follow our industrial feeds for pipeline project milestones and capability announcements.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050E1A] hover:border-[#C89B3C] hover:text-[#C89B3C] flex items-center justify-center text-slate-500 dark:text-slate-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8.37h2.8v-4.67c0-.25.02-.5.1-.68a1.14 1.14 0 0 1 1-.77c.76 0 1 .58 1 1.42v4.7zM6.5 8.37a1.37 1.37 0 1 0 0-2.75 1.37 1.37 0 0 0 0 2.75M8 18.5V10.13H5V18.5z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050E1A] hover:border-[#C89B3C] hover:text-[#C89B3C] flex items-center justify-center text-slate-500 dark:text-slate-400 transition-colors"
                aria-label="Facebook Page"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-900/60 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-xs text-slate-500 dark:text-slate-500 font-mono">
          <div className="flex flex-col md:flex-row gap-2 md:gap-6">
            <span>&copy; {currentYear} Sri Thirumal Fabrications. All Rights Reserved.</span>
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms of Work</a>
          </div>
          <div className="flex items-center gap-1.5 justify-center md:justify-start">
            <Shield className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span className="uppercase tracking-widest text-[#C89B3C]">Safety Audited</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
