"use client";

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Icon from '@/components/ui/Icon';

const StudentStruggle = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. PREMIUM MOTION DYNAMICS
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 45, damping: 25 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);
  const sheenX = useTransform(mouseXSpring, [-0.5, 0.5], ["-10%", "110%"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const struggles = [
    {
      icon: 'BookOpen',
      title: 'Scattered Resources',
      description: 'Traditional pharmacy education leaves students hunting through multiple textbooks, websites, and notes to find what they need.'
    },
    {
      icon: 'Clock',
      title: 'Time Pressure',
      description: 'Between lectures, labs, rotations, and exams, pharmacy students struggle to manage their heavy course load effectively.'
    },
    {
      icon: 'Brain',
      title: 'Clinical Overwhelm',
      description: 'Transitioning from classroom theory to real-world clinical practice can feel overwhelming without proper guidance.'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#FDFDFD] px-4 md:px-8 overflow-visible">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* LEFT SIDE: PRECISE TYPOGRAPHY & READABLE SUB-TEXT */}
          <div className="space-y-12 order-2 lg:order-1">
            <header className="space-y-4">
               <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex items-center gap-3">
                 <div className="h-[2px] w-8 bg-teal-600/30" />
                 <span className="text-[11px] font-bold tracking-[0.25em] text-teal-800/70 uppercase">Challenges</span>
               </motion.div>
               <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-[3.25rem] font-bold text-[#052C2E] leading-[1.1] tracking-[-0.02em]"
              >
                The Pharmacy <br /> 
                <span className="text-teal-600">Student Struggle</span>
              </motion.h2>
            </header>

            <div className="space-y-2">
              {struggles.map((s, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group flex gap-6 p-7 rounded-[2.2rem] transition-all duration-500 hover:bg-white hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.06)] border border-transparent hover:border-slate-100"
                >
                  <div className="bg-white p-4 rounded-2xl h-fit border border-slate-100 shadow-sm group-hover:border-teal-100 transition-colors">
                    <Icon name={s.icon} className="w-6 h-6 text-teal-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-2xl text-[#052C2E] group-hover:text-teal-700 transition-colors">
                      {s.title}
                    </h3>
                    {/* BUMPED TO 17px FOR PERFECT READABILITY */}
                    <p className="text-slate-500 text-[16px] md:text-[17px] leading-relaxed max-w-md">
                      {s.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: PREMIUM LAYERED VISUAL */}
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            className="flex justify-center items-center order-1 lg:order-2 perspective-[1500px] pt-8 lg:pt-0"
          >
            <div className="relative w-full max-w-[400px] md:max-w-[460px]"> 
              
              {/* MAIN IMAGE FRAME */}
              <motion.div 
                style={{ 
                    rotateX: typeof window !== 'undefined' && window.innerWidth > 1024 ? rotateX : 0, 
                    rotateY: typeof window !== 'undefined' && window.innerWidth > 1024 ? rotateY : 0, 
                    transformStyle: "preserve-3d" 
                }}
                className="relative rounded-[2.5rem] md:rounded-[3.2rem] bg-white p-3 md:p-3.5 shadow-[0_45px_110px_-20px_rgba(0,0,0,0.1)] border border-slate-200/50"
              >
                <div className="relative rounded-[1.8rem] md:rounded-[2.6rem] overflow-hidden">
                    <img 
                      src="/struggle-img.png" 
                      alt="Education Struggle" 
                      className="w-full h-full object-cover aspect-[4/5.5] scale-[1.01] brightness-[1.03]" 
                    />
                    <motion.div style={{ left: sheenX }} className="absolute inset-y-0 w-2/3 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none" />
                </div>
              </motion.div>

              {/* COMPACT CARD: DOWNSIDE & READABLE */}
              <motion.div
                style={{ 
                  x: typeof window !== 'undefined' && window.innerWidth > 1024 ? useTransform(mouseXSpring, [-0.5, 0.5], [12, -12]) : 0, 
                  y: typeof window !== 'undefined' && window.innerWidth > 1024 ? useTransform(mouseYSpring, [-0.5, 0.5], [18, -18]) : 0, 
                  translateZ: "80px" 
                }}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                // Sizing: max-width refined to be compact yet legible
                className="absolute bottom-[-3rem] right-[-0.5rem] lg:bottom-[-4.5rem] lg:right-[-2rem] bg-white p-6 md:p-7 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_35px_80px_-15px_rgba(0,0,0,0.15),0_0_1px_rgba(0,0,0,0.2)] border border-white flex flex-col gap-4 max-w-[260px] md:max-w-[300px] z-20"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-[#FF7020] h-10 w-10 md:h-12 md:w-12 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                     <Icon name="AlertTriangle" className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <h4 className="text-[#052C2E] font-bold text-lg md:text-[1.3rem] tracking-tight leading-tight">
                    Efficiency Leak
                  </h4>
                </div>
                
                {/* READABLE BUMPED CARD TEXT */}
                <p className="text-slate-500 text-[14px] md:text-[16px] leading-relaxed font-medium">
                  Students spend <span className="text-[#FF7020] font-bold">~40% of their time</span> just organizing instead of learning.
                </p>

                {/* Aesthetic Detail */}
                <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "40%" }}
                        transition={{ duration: 1.2, delay: 0.8 }}
                        className="h-full bg-orange-500"
                    />
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StudentStruggle;
