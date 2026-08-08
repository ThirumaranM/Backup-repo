"use client";

import { useState } from "react";
import LenisScroll from "@/components/LenisScroll";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import ProjectGallery from "@/components/ProjectGallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import ClientMarquee from "@/components/ClientMarquee";
import Testimonials from "@/components/Testimonials";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      <LenisScroll />

      <Loader onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="flex flex-col flex-1 w-full relative overflow-hidden">
          {/* Global Background Glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] radial-glow-gold opacity-30 pointer-events-none z-0" />
          <div className="absolute top-[25%] left-0 w-[600px] h-[600px] radial-glow-blue opacity-15 pointer-events-none z-0" />
          <div className="absolute top-[50%] right-0 w-[500px] h-[500px] radial-glow-gold opacity-25 pointer-events-none z-0" />
          <div className="absolute top-[75%] left-0 w-[600px] h-[600px] radial-glow-blue opacity-15 pointer-events-none z-0" />
          
          <Navbar />
          
          <main className="flex-1 w-full">
            <Hero />
            <About />
            <Services />
            <Industries />
            <ProjectGallery />
            <WhyChooseUs />
            <ClientMarquee />
            <Testimonials />
            <Certifications />
            <Contact />
          </main>
          
          <Footer />
        </div>
      )}
    </div>
  );
}
