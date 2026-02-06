"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, MapPin, Calendar, CheckCircle2, Star } from 'lucide-react';

// --- EXPERIENCE DATA ---
const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Deen Properties Dubai",
    duration: "Dec 08, 2024 – Present",
    location: "Mumbai, India",
    isPresent: true,
    tasks: [
      "Managing and enhancing two live production websites for a Dubai-based company",
      "Daily updates, performance improvements, and feature enhancements",
      "Developing responsive scalable applications using React, Next.js, Node.js, SQL",
      "Handling both frontend and backend development for real-world production systems",
      "Collaborating with stakeholders to implement features end-to-end"
    ],
    tech: ["React", "Next.js", "Node", "SQL"]
  },
  {
    role: "Web Developer",
    company: "Rabs Net Solutions",
    duration: "Jul 2024 – Nov 2024",
    location: "Mumbai, India",
    isPresent: false,
    tasks: [
      "Developed and enhanced CRM software modules with full-stack architecture",
      "Built apps using React.js, Node.js, Express, and SQL",
      "Implemented secure authentication and dynamic content systems",
      "Integrated Razorpay Payment Gateway for seamless transactions",
      "Led a team of 5 members as Team Leader, managing client communication"
    ],
    tech: ["React", "Node", "Express", "SQL", "Razorpay"]
  }
];

// --- COMPONENT: EXPERIENCE CARD ---
const ExperienceCard = ({ item, index }: { item: any; index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-center justify-between mb-12 md:mb-24 w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
      
      {/* 1. Timeline Dot */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 md:top-6 z-20">
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          className={`w-4 h-4 rounded-full border-2 bg-[#0B0B0F] transition-colors duration-500
            ${item.isPresent ? 'border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]' : 'border-gray-600'}`}
        />
      </div>

      {/* 2. Content Card */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        className={`w-full md:w-[45%] ml-8 md:ml-0 p-1px rounded-[2rem] overflow-hidden group
          ${item.isPresent ? 'bg-gradient-to-br from-blue-500/30 via-transparent to-transparent' : 'bg-white/5'}`}
      >
        <div className="bg-[#111116] rounded-[2rem] p-6 md:p-8 h-full border border-white/5 group-hover:border-blue-500/30 transition-all duration-500 relative overflow-hidden">
          
          {/* Active Glow for Present Role */}
          {item.isPresent && (
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full animate-pulse" />
          )}

          {/* Card Header */}
          <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {item.role}
                </h3>
                {item.isPresent && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase animate-pulse">
                    <Star size={10} fill="currentColor" /> Present
                  </span>
                )}
              </div>
              <p className="text-blue-500 font-medium">{item.company}</p>
            </div>
            <div className="text-right flex flex-col items-start md:items-end text-xs font-mono text-gray-500 gap-1">
              <span className="flex items-center gap-1"><Calendar size={12} /> {item.duration}</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> {item.location}</span>
            </div>
          </div>

          {/* Task List */}
          <ul className="space-y-3 mb-8">
            {item.tasks.map((task: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed">
                <CheckCircle2 size={16} className="text-blue-500/50 mt-1 flex-shrink-0" />
                {task}
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
            {item.tech.map((t: string) => (
              <span key={t} className="px-3 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- MAIN SECTION ---
export default function ExperienceSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="relative py-24 bg-[#0B0B0F] overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-mono text-xs tracking-[0.5em] uppercase"
          >
            Experience
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white tracking-tighter"
          >
            My Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Journey.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 max-w-xl mx-auto text-lg"
          >
            Building scalable products, leading teams, and delivering production-ready solutions.
          </motion.p>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative max-w-6xl mx-auto">
          
          {/* Vertical Line */}
          <div className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5 z-0" />
          
          {/* Animated Progress Line */}
          <motion.div 
            style={{ scaleY }}
            className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 to-purple-500 origin-top z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          />

          {/* Render Experience Cards */}
          <div className="relative z-20">
            {EXPERIENCE.map((item, idx) => (
              <ExperienceCard key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Closing Decoration */}
        <div className="mt-12 flex justify-center opacity-20">
          <Briefcase size={40} className="text-blue-500" />
        </div>
      </div>

      {/* Background Gradients */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}