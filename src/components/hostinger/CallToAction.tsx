"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const CallToAction = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-[#0d4444] to-[#1a5f5f] text-white overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Main Heading */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Ready to Master Your Clinical Skills?
          </h2>
          
          {/* Subtext */}
          <p className="text-xl text-teal-50 mb-10 opacity-90 max-w-2xl mx-auto">
            Join thousands of Pharm.D students turning complex clinical concepts into daily reality. Start your journey to becoming a clinical expert today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* 1. Main Button (Solid White) */}
            <Button 
              size="lg" 
              className="bg-white text-[#0d4444] hover:bg-teal-50 text-lg px-10 py-7 font-bold shadow-xl transition-all duration-300"
            >
              Get Started Now
            </Button>

            {/* 2. Secondary Button (Fixed invisibility issues) */}
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0d4444] text-lg px-10 py-7 font-bold transition-all duration-300"
            >
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
