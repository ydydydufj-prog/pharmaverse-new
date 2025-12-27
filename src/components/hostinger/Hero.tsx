"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Hero = () => {
  const { toast } = useToast();

  const handleAction = (label: string) => {
    toast({
      title: "🚀 Portal Initializing",
      description: `Synchronizing clinical database for ${label}...`,
    });
  };

  return (
    <section className="relative bg-gradient-to-br from-[#0d4444] to-[#1a5f5f] text-white overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Visual background dots */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <span className="inline-block bg-orange-500/20 text-orange-300 px-4 py-2 rounded-full text-sm font-medium mb-8">
            ⭐ Trusted by Pharmacy Students Nationwide
          </span>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white">
            Master your Pharm.D <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              from Day 1 to Dr.
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-teal-50 mb-10 max-w-3xl mx-auto opacity-90 leading-relaxed">
            The complete digital platform that helps pharmacy students excel from their first day to graduation with expert-led courses and clinical support.
          </p>

          {/* THE BUTTON FIX AREA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* 1. Main Action Button (Orange) */}
            <Button
              onClick={() => handleAction("Get Started")}
              size="lg"
              className="bg-[#f97316] text-white hover:bg-[#ea580c] text-lg px-10 py-7 font-bold shadow-lg transform transition hover:scale-105"
            >
              Get Started Free
            </Button>

            {/* 2. SECONDARY BUTTON (Fixed invisibility issues) */}
            <Button
              onClick={() => handleAction("Explore Features")}
              variant="outline"
              size="lg"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0d4444] text-lg px-10 py-7 font-bold transition-all duration-300"
            >
              Explore Features
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
