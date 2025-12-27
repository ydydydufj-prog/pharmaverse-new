"use client";

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

const VisualArchive = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // 1. MOUSE PHYSICS (Tilt)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 100, damping: 30 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  // Balanced Tilt values (Professional, not extreme)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  // 2. SCROLL REVEAL (Entry Animation)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const entryScale = useTransform(scrollYProgress, [0, 0.8], [0.94, 1]);
  const entryOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    if (videoRef.current) videoRef.current.play().catch(() => {});
  }, []);

  return (
    <section className="relative w-full py-12 md:py-24 bg-transparent px-4 flex justify-center perspective-[1500px]">
      
      {/* OUTER WRAPPER: Handles entry scale and opacity */}
      <motion.div 
        ref={containerRef}
        style={{ 
          opacity: entryOpacity,
          scale: entryScale,
        }}
        className="w-full max-w-[1080px] relative z-10"
      >
        
        {/* AMBIENT SOFT GLOW (Moves subtly with tilt) */}
        <motion.div 
            style={{ 
                x: useTransform(mouseXSpring, [-0.5, 0.5], [20, -20]),
                y: useTransform(mouseYSpring, [-0.5, 0.5], [20, -20]),
            }}
            className="absolute -inset-10 bg-teal-500/5 blur-[100px] rounded-full pointer-events-none"
        />

        {/* INNER WRAPPER: The 3D Device Frame */}
        <motion.div 
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ 
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
          className="relative w-full aspect-[4/3] md:aspect-video rounded-[2.5rem] bg-[#0c0c0c] p-[8px] md:p-[12px] border border-white/10 shadow-2xl"
        >
          {/* THE SCREEN (Inner Housing) */}
          <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-black shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] border border-white/5">
            
            <div className="absolute inset-0 w-full h-full bg-[#111]">
              <video 
                ref={videoRef}
                autoPlay loop muted playsInline 
                className="w-full h-full object-cover"
              >
                <source src="/official-brand.mp4" type="video/mp4" />
              </video>
            </div>

            {/* REFINED GLASS GLARE: (Replaces the 'glitching' skew beam) */}
            <motion.div 
                style={{ 
                    left: useTransform(mouseXSpring, [-0.5, 0.5], ["-10%", "90%"]),
                }}
                className="absolute inset-0 w-[20%] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" 
            />

            {/* SCREEN INNER EDGING (Bezel depth) */}
            <div className="absolute inset-0 rounded-[2rem] border-[1.5px] border-white/5 pointer-events-none" />

          </div>

          {/* SENSOR BAR DETAIL */}
          <div className="absolute top-[8px] left-1/2 -translate-x-1/2 flex gap-2 items-center opacity-30">
            <div className="w-[4px] h-[4px] rounded-full bg-white/40" />
            <div className="w-[20px] h-[3px] rounded-full bg-white/10" />
          </div>

        </motion.div>

        {/* BOTTOM METADATA TEXT */}
        <div className="mt-8 flex justify-between items-center px-4 opacity-30 select-none">
            <p className="text-white text-[9px] tracking-[0.4em] font-mono">PHARMAVERSE_PREVIEW_SYS</p>
            <div className="h-[1px] flex-grow mx-10 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <p className="text-white text-[9px] tracking-[0.4em] font-mono">2025 // EN_US</p>
        </div>

      </motion.div>
    </section>
  );
};

export default VisualArchive;
