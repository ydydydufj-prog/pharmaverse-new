"use client";

import React from 'react';
import { motion } from 'framer-motion';

const StatsTicker = () => {
  const stats = [
    { value: '100+', label: 'EXPERT-LED COURSES', sub: 'CLINICAL PHARMACOLOGY' },
    { value: '99%', label: 'SUCCESS RATE', sub: 'NAPLEX PREP COMPATIBLE' },
    { value: '5+ YRS', label: 'HAND WRITTEN NOTES', sub: 'PHARMD STUDY ARCHIVE' },
    { value: 'TOOLS', label: 'DECISION SUPPORT', sub: 'CLINICAL CALCULATORS' },
  ];

  // Exactly two sets for a perfect 0% to -50% seamless transition
  const tickerItems = [...stats, ...stats];

  return (
    <section className="relative overflow-hidden z-20 select-none border-t border-b border-white/5">
      {/* 
        PREMIUM BAR:
        - Deep Teal: #042424
        - Professional Height: h-24 to h-28
      */}
      <div className="bg-[#042424] h-24 md:h-28 flex items-center relative group">
        
        {/* PREMIUM EFFECT: FIXED CENTER GLOW (Lens Flare)
            This makes items 'light up' as they pass through the center.
        */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-full bg-teal-400/10 blur-[90px] rounded-full pointer-events-none z-10" />

        <motion.div 
          className="flex whitespace-nowrap gap-0 cursor-default"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30, // Premium slow speed
            ease: "linear",
            repeat: Infinity,
          }}
          // INTERACTIVE STOPPER (Pause on Hover)
          whileHover={{ animationPlayState: "paused" }}
        >
          {tickerItems.map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center px-12 md:px-24 border-l border-white/10 first:border-l-0"
            >
              {/* THE NUMBER (Clean white, high weight) */}
              <div className="flex flex-col mr-6 md:mr-8">
                <span className="text-3xl md:text-[2.6rem] font-black text-white tracking-tighter leading-none drop-shadow-md">
                  {item.value}
                </span>
              </div>

              {/* THE TEXT BLOCK (Amboss-Inspired Soul) */}
              <div className="flex flex-col py-1 text-left">
                <span className="text-[10px] md:text-xs font-black text-teal-400 tracking-[0.2em] mb-1 leading-tight">
                  {item.label}
                </span>
                <span className="text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] leading-tight">
                  {item.sub}
                </span>
              </div>

              {/* LUXURY ELEMENT: THE CLINICAL STAR */}
              <span className="hidden md:block text-white/5 text-xl ml-12">✦</span>
            </div>
          ))}
        </motion.div>

        {/* 
           THE SIDE FADES (Mist edge)
           'pointer-events-none' ensures mouse hover works through the fade.
        */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#042424] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#042424] to-transparent z-20 pointer-events-none" />
      </div>

      {/* COOL TOUCH: THE UNDER-BAR SCANNER
          A very subtle teal line that 'scans' along the bottom.
      */}
      <div className="absolute bottom-0 left-0 w-full h-[1.5px] overflow-hidden bg-white/5 z-30">
        <motion.div 
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-1/3 h-full bg-gradient-to-r from-transparent via-teal-400/40 to-transparent"
        />
      </div>
    </section>
  );
};

export default StatsTicker;
