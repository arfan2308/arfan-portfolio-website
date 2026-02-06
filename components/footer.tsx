"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MessageCircle, ArrowUp, Zap } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B0B0F] pt-24 pb-12 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- TOP SECTION: CALL TO ACTION --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group p-1px rounded-[2.5rem] bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 mb-20 overflow-hidden"
        >
          <div className="relative bg-[#111116]/80 backdrop-blur-xl rounded-[2.5rem] p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Have an idea? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Let’s build it together.
              </span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto mb-10 text-lg">
              Open to freelance projects, collaborations, and full-time opportunities.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-blue-600 text-white font-bold rounded-full transition-all flex items-center gap-3 mx-auto shadow-lg shadow-blue-500/20"
            >
              Contact Me 🚀
            </motion.button>
          </div>
        </motion.div>

        {/* --- MIDDLE SECTION: GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white tracking-tighter">Mohammed Arfan Shaikh</h3>
              <p className="text-cyan-500 font-mono text-xs uppercase tracking-widest mt-1">Full Stack Developer</p>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Building fast, scalable & modern web experiences with a focus on clean architecture and smooth UI.
            </p>
            <div className="text-[10px] font-mono text-gray-700">
              <span className="text-purple-500">{"<"}</span>
              <span className="text-white">BuiltWith passion={"{"}true{"}"} </span>
              <span className="text-purple-500">{"/>"}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase text-xs tracking-[0.2em]">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              {['About', 'Projects', 'Experience', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-blue-400 hover:translate-x-2 transition-all inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase text-xs tracking-[0.2em]">Contact</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-mono">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-blue-500" />
                <a href="mailto:shaikharfan1906@gmail.com" className="hover:text-white transition-colors">shaikharfan1906@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={16} className="text-blue-500" />
                <a href="tel:+919892247402" className="hover:text-white transition-colors">+91 9892247402</a>
              </li>
              <li className="flex items-center gap-3">
                <Zap size={16} className="text-blue-500" />
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Socials */}
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase text-xs tracking-[0.2em]">Follow Me</h4>
            <div className="flex gap-4">
              {[
                { Icon: Github, href: "https://github.com/arfan2308" },
                { Icon: Linkedin, href: "#" },
                { Icon: Mail, href: "mailto:shaikharfan1906@gmail.com" },
                { Icon: MessageCircle, href: "https://wa.me/919892247402" }
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  whileHover={{ y: -5, color: '#60A5FA' }}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 border border-white/5 transition-colors"
                >
                  <item.Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* --- BOTTOM AREA --- */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs font-mono">
            © 2026 Mohammed Arfan Shaikh. Built with Next.js & ❤️
          </p>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors group"
          >
            Back to Top <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;