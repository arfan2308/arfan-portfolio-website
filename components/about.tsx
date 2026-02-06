"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Terminal, Cpu, Globe, Zap, Code2, Rocket, Layout, Database, Github } from 'lucide-react';

// --- HELPER COMPONENT: ANIMATED COUNTER ---
const Counter = ({ value, title }: { value: number; title: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors group">
      <motion.h4 className="text-3xl md:text-4xl font-bold text-white group-hover:text-cyan-400 transition-colors">
        {count}+
      </motion.h4>
      <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">{title}</p>
    </div>
  );
};

// --- MAIN COMPONENT: ABOUT SECTION ---
const AboutSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={containerRef} className="relative py-24 bg-[#0B0B0F] overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- HEADER --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-6">
            About Me
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tighter">
            Hi, I'm Shaikh Arfan — I turn ideas into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500">
              fast, scalable digital products.
            </span>
          </h2>
        </motion.div>

        {/* --- BENTO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: The Story (Large) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-8 relative group overflow-hidden rounded-[2rem] bg-white/5 border border-white/10 p-8 md:p-12 flex flex-col justify-center"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap size={120} className="text-cyan-400" />
            </div>
            <div className="relative z-10 space-y-6">
              <h3 className="text-2xl font-semibold text-white">Engineering with Purpose</h3>
              <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
                I am a Software Developer obsessed with <span className="text-white">performance architecture</span> and clean user interfaces. 
                My workflow is built on the philosophy that code should be as elegant as the visual experience it creates.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS'].map(tag => (
                  <span key={tag} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2: Terminal Box */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="md:col-span-4 rounded-[2rem] bg-[#050508] border border-white/10 p-6 font-mono text-sm shadow-2xl relative overflow-hidden"
          >
             <div className="flex gap-1.5 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                <div className="w-3 h-3 rounded-full bg-green-500/20" />
             </div>
             <div className="space-y-4">
                <div className="flex gap-2">
                  <span className="text-cyan-500">➜</span>
                  <span className="text-white">whoami</span>
                </div>
                <div className="text-gray-400 ml-4 italic">“Shaikh Arfan”</div>
                
                <div className="flex gap-2 text-white">
                  <span className="text-cyan-500">➜</span>
                  <span>skills.list()</span>
                </div>
                <div className="grid grid-cols-2 gap-2 ml-4 text-purple-400">
                  <span>• React</span>
                  <span>• Next.js</span>
                  <span>• Node</span>
                  <span>• UI/UX</span>
                </div>

                <div className="flex gap-2 text-white">
                  <span className="text-cyan-500">➜</span>
                  <span className="animate-pulse">_</span>
                </div>
             </div>
          </motion.div>

          {/* Card 3: Stats (Grid inside grid) */}
          <motion.div 
            className="md:col-span-4 grid grid-cols-2 gap-4"
          >
            <Counter value={3} title="Years Exp" />
            <Counter value={20} title="Projects" />
            <Counter value={10} title="Clients" />
            <Counter value={1000} title="Hours Code" />
          </motion.div>

          {/* Card 4: Tech Stack (Interactive) */}
          <motion.div 
            className="md:col-span-5 rounded-[2rem] bg-gradient-to-br from-blue-600/10 to-transparent border border-white/10 p-8 flex flex-col justify-between"
          >
            <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
              <Cpu size={18} className="text-cyan-400" /> Core Stack
            </h3>
            <div className="grid grid-cols-4 gap-6">
              {[Layout, Code2, Database, Rocket, Globe, Zap, Github, Terminal].map((Icon, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="aspect-square rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all cursor-pointer"
                >
                  <Icon size={24} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Card 5: Personality Tags */}
          <motion.div 
            className="md:col-span-3 rounded-[2rem] bg-white/5 border border-white/10 p-8 flex flex-col items-center justify-center gap-4 overflow-hidden relative"
          >
            {[
              { label: "Problem Solver", color: "text-blue-400" },
              { label: "Clean Code", color: "text-purple-400" },
              { label: "Performance Freak", color: "text-cyan-400" },
              { label: "UI Lover", color: "text-pink-400" }
            ].map((tag, i) => (
              <motion.span 
                key={i}
                animate={{ x: i % 2 === 0 ? [-5, 5, -5] : [5, -5, 5] }}
                transition={{ repeat: Infinity, duration: 4, delay: i * 0.5 }}
                className={`text-sm font-mono border border-white/10 px-4 py-2 rounded-full bg-black/40 ${tag.color}`}
              >
                {tag.label}
              </motion.span>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;