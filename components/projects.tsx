"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Lock, Brain, Utensils, Palette, Map, Layout, ChevronRight } from 'lucide-react';

// --- DATA STRUCTURE ---
const PROJECTS = [
  {
    title: "MindExtract",
    desc: "Intelligence Note Assistant that extracts key insights and summarizes complex content.",
    tech: ["Next.js", "AI APIs", "TypeScript"],
    icon: <Brain size={24} />,
    repo: "https://github.com/arfan2308/mindextract",
    isPrivate: false,
  },
  {
    title: "AI Healthy Recipes App",
    desc: "AI-powered recipe generator for personalized healthy meal planning and nutrition.",
    tech: ["React", "AI APIs", "Tailwind"],
    icon: <Utensils size={24} />,
    repo: "https://github.com/arfan2308/ai-recipes",
    isPrivate: false,
  },
  {
    title: "Designify",
    desc: "Browser-based graphic design platform for creating banners and social media content.",
    tech: ["Next.js", "Canvas API", "Fabric.js"],
    icon: <Palette size={24} />,
    repo: "https://github.com/arfan2308/designify",
    isPrivate: false,
  },
  {
    title: "PlanMate",
    desc: "AI travel planner that generates smart itineraries and recommendations.",
    tech: ["Next.js", "Google Maps", "AI"],
    icon: <Map size={24} />,
    repo: "https://github.com/arfan2308/planmate",
    isPrivate: false,
  },
  {
    title: "Next.js Boilerplate",
    desc: "Enterprise starter template with scalable architecture and reusable components.",
    tech: ["Next.js", "Tailwind", "Architecture"],
    icon: <Layout size={24} />,
    repo: "#",
    isPrivate: true,
  },
];

// --- COMPONENT: UNIFORM PROJECT CARD ---
const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative flex flex-col h-full p-8 rounded-2xl bg-[#111116] border border-white/5 hover:border-blue-500/50 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.2)] transition-all duration-300"
    >
      {/* Top Section: Icon & Badge */}
      <div className="flex justify-between items-start mb-8">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
          {project.icon}
        </div>
        {project.isPrivate && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-gray-500 uppercase tracking-tighter">
            <Lock size={10} /> Private
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {project.desc}
        </p>
      </div>

      {/* Bottom Section: Tech & Action */}
      <div className="mt-auto space-y-6">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tag: string) => (
            <span key={tag} className="px-2 py-1 rounded bg-white/5 text-[10px] font-mono text-gray-500 uppercase border border-white/5">
              {tag}
            </span>
          ))}
        </div>

        <a 
          href={project.repo}
          className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all
            ${project.isPrivate ? 'text-gray-600 cursor-not-allowed' : 'text-white hover:text-blue-400'}`}
        >
          <Github size={16} />
          {project.isPrivate ? 'Restricted Access' : 'View Repository'}
          {!project.isPrivate && <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />}
        </a>
      </div>
    </motion.div>
  );
};

// --- MAIN SECTION ---
export default function GithubSection() {
  return (
    <section className="relative py-24 bg-[#0B0B0F] text-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="mb-20 space-y-4">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-mono text-xs tracking-[0.4em] uppercase"
          >
            Projects
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            My GitHub Work
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            className="h-px w-24 bg-blue-500 origin-left"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 max-w-xl text-lg pt-2"
          >
            Real-world apps and AI tools built with modern web technologies and 
            focused on clean, production-ready architecture.
          </motion.p>
        </div>

        {/* Professional Uniform Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>

        {/* Subtle Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 pt-12 border-t border-white/5 flex flex-col items-center gap-4 text-center"
        >
          <p className="text-gray-600 text-sm font-mono">Exploring more repositories?</p>
          <a 
            href="https://github.com/arfan2308"
            className="group flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            <Github size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">arfan2308 Profile</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}