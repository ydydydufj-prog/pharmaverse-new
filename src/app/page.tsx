"use client";

import Header from "@/components/hostinger/Header";
import Hero from "@/components/hostinger/Hero";
import Stats from "@/components/hostinger/Stats";
import StudentStruggle from "@/components/hostinger/StudentStruggle";
import Platform from "@/components/hostinger/Platform";
import Testimonials from "@/components/hostinger/Testimonials";
import Pricing from "@/components/hostinger/Pricing"; // <-- MAKE SURE THIS LINE IS HERE
import FAQ from "@/components/hostinger/FAQ";
import CallToAction from "@/components/hostinger/CallToAction";
import CinematicArchive from "@/components/hostinger/CinematicArchive"; 
import NeoTicker from "@/components/hostinger/NeoTicker";
import Footer from "@/components/hostinger/Footer";
import { Toaster } from "@/components/ui/toaster";
// ... other imports

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d4444] selection:bg-orange-500/30">
      <Header />
      
      <main>
  <Hero />
  <Stats />
  <div className="bg-white overflow-hidden text-slate-900">
    <StudentStruggle />
    <Platform />
    
    {/* PLACE THE SHOWCASE HERE TO BREAK THE FLOW LIKE VEV */}
    <CinematicArchive /> 
    
    <Testimonials />
    <Pricing />
    <FAQ />
  </div>
  <CallToAction />
</main>
      
      <NeoTicker />
      <Footer />
      <Toaster />
    </div>
  );
}
