"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, MessageCircle, ArrowRight, Terminal } from 'lucide-react';

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

// --- COMPONENT: PRELOADER ---
const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [percent, setPercent] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const logs = [
    "initializing_core_assets...",
    "fetching_projects.json",
    "compiling_styles...",
    "starting_os_interface...",
    "welcome_user_v1.0"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 800); // Small delay after 100%
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
      setLogIndex((prev) => (prev < logs.length - 1 ? prev + 1 : prev));
    }, 200);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div 
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-[#050508] flex flex-col items-center justify-center font-mono text-cyan-500"
    >
      <div className="w-64 space-y-4">
        <div className="flex justify-between text-xs mb-2">
          <span className="flex items-center gap-2"><Terminal size={14}/> SYSTEM_BOOT</span>
          <span>{Math.min(percent, 100)}%</span>
        </div>
        
        {/* Progress Bar */}
        <div className="h-[2px] w-full bg-white/10 overflow-hidden relative">
          <motion.div 
            className="h-full bg-cyan-500 shadow-[0_0_15px_#22d3ee]"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
          />
        </div>

        {/* Status Logs */}
        <div className="h-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p 
              key={logIndex}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-[10px] uppercase tracking-widest text-white/40"
            >
              {logs[logIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

// --- COMPONENT: HERO SECTION ---
const HeroSection = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle Mouse Parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <main className="relative min-h-screen w-full bg-[#0B0B0F] text-white overflow-hidden selection:bg-cyan-500/30">
        
        {/* --- DYNAMIC BACKGROUND --- */}
        <div className="absolute inset-0 z-0">
          {/* Moving Glow Blobs */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ scale: [1.2, 1, 1.2], x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px]" 
          />
          
          {/* Grid Texture */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-150 mix-blend-overlay"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        {/* --- CONTENT --- */}
        {!isLoading && (
          <div className="container mx-auto px-6 min-h-screen flex items-center relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
              
              {/* Left Column */}
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="space-y-8"
              >
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <span className="text-xs font-mono uppercase tracking-tighter text-cyan-400">Available for projects</span>
                </motion.div>

                <motion.div variants={fadeInUp} className="space-y-4">
                  <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight">
                    Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-white to-cyan-400">Arfan.</span>
                  </h1>
                  <h2 className="text-2xl md:text-3xl font-light text-white/70">
                    Full Stack Developer
                  </h2>
                </motion.div>

                <motion.p variants={fadeInUp} className="max-w-md text-white/50 leading-relaxed text-lg">
                  I engineer high-performance applications with a focus on buttery-smooth user experiences and scalable clean code.
                </motion.p>

                <motion.div variants={fadeInUp} className="flex flex-wrap gap-5">
                  <button className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                    <span className="relative z-10 flex items-center gap-2 text-sm uppercase tracking-widest">
                      View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                  <button className="px-8 py-4 border border-white/10 text-white font-medium rounded-full backdrop-blur-sm hover:bg-white/5 transition-all active:scale-95 text-sm uppercase tracking-widest">
                    Contact Me
                  </button>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex gap-6 pt-4 items-center">
                  {[Github, Linkedin, Mail, MessageCircle].map((Icon, i) => (
                    <motion.a 
                      key={i} 
                      href="#" 
                      whileHover={{ scale: 1.2, color: '#22d3ee' }} 
                      className="text-white/30 transition-colors"
                    >
                      <Icon size={22} />
                    </motion.a>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right Column: Interactive Profile Card */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative hidden lg:flex justify-center"
                style={{ rotateX: mousePos.y / 2, rotateY: -mousePos.x / 2 }}
              >
                <div className="relative group p-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] w-[400px] aspect-[4/5] shadow-2xl">
                  {/* Internal Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-[2.5rem]" />
                  
                  {/* Main Image placeholder */}
                  <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[#050508] border border-white/5">
                    <img 
                      src="/arfan-img.jpeg" 
                      alt="Developer" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100"
                    />
                  </div>

                  {/* Floating Badges */}
                  <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-5 -right-5 p-4 bg-black/60 border border-white/10 backdrop-blur-xl rounded-2xl shadow-xl"
                  >
                    <span className="text-cyan-400 font-mono text-sm">{"<React.js />"}</span>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute -bottom-8 -left-8 p-4 bg-black/60 border border-white/10 backdrop-blur-xl rounded-2xl shadow-xl"
                  >
                    <span className="text-purple-400 font-mono text-sm">{"const app = Next.js"}</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Bottom Scroll Hint */}
        {!isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          >
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
            <span className="text-[10px] tracking-[0.3em] uppercase vertical-text">Scroll</span>
          </motion.div>
        )}
      </main>
    </>
  );
};

export default HeroSection;