"use client";
import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, Copy } from 'lucide-react';

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// --- COMPONENT: CONTACT INFO BLOCK ---
const ContactInfoBlock = ({ icon, label, value, href, action }: { icon: React.ReactNode; label: string; value: string; href: string; action?: () => void }) => {
  const [copied, setCopied] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (action) {
      e.preventDefault();
      action();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.a 
      href={href} 
      className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 flex items-center gap-5 overflow-hidden"
      variants={itemVariants}
      onClick={handleClick}
    >
      <div className="absolute inset-0 bg-blue-500/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10 w-12 h-12 flex items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
        {icon}
      </div>
      <div className="relative z-10">
        <p className="text-sm font-mono text-gray-400 uppercase tracking-widest">{label}</p>
        <h4 className="text-lg font-bold text-white group-hover:text-blue-200 transition-colors">
          {copied ? 'Copied!' : value}
        </h4>
      </div>
      {action && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: copied ? 1 : 0, x: copied ? 0 : -10 }}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-blue-400"
        >
          <Copy size={20} />
        </motion.div>
      )}
    </motion.a>
  );
};

// --- MAIN SECTION ---
export default function ContactSection() {
  const formRef = useRef(null);
  const isInView = useInView(formRef, { once: true, amount: 0.3 });

  // Placeholder for form submission logic
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted!");
    // Implement your actual form submission here
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shaikharfan1906@gmail.com");
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+919892247402");
  };

  return (
    <section className="relative py-24 bg-[#0B0B0F] overflow-hidden text-white">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/2 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-mono text-xs tracking-[0.5em] uppercase"
          >
            Contact
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter"
          >
            Let’s Build Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Amazing Together.
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 max-w-xl mx-auto text-lg pt-2"
          >
            Open to freelance projects, full-time roles, and innovative collaborations.
          </motion.p>
        </div>

        {/* Main Contact Card */}
        <motion.div 
          ref={formRef}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="relative max-w-5xl mx-auto p-[1px] rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent shadow-xl"
        >
          <div className="relative bg-[#111116]/80 backdrop-blur-2xl rounded-[2.5rem] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 p-8 md:p-12">
            
            {/* Left Side: Contact Info */}
            <div className="space-y-6">
              <ContactInfoBlock 
                icon={<Phone size={24} />} 
                label="Call Me" 
                value="+91 9892247402" 
                href="tel:+919892247402" 
                action={handleCopyPhone}
              />
              <ContactInfoBlock 
                icon={<Mail size={24} />} 
                label="Email Me" 
                value="shaikharfan1906@gmail.com" 
                href="mailto:shaikharfan1906@gmail.com" 
                action={handleCopyEmail}
              />
              <ContactInfoBlock 
                icon={<MapPin size={24} />} 
                label="Location" 
                value="Mumbai, India" 
                href="https://maps.app.goo.gl/YourLocation" // Replace with actual map link
              />

              {/* WhatsApp Quick Chat */}
              <motion.a
                href="https://wa.me/919892247402"
                target="_blank"
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] transition-all duration-300 flex items-center gap-5 overflow-hidden"
                variants={itemVariants}
              >
                <div className="absolute inset-0 bg-green-500/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500/10 text-green-400 group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <MessageCircle size={24} />
                </div>
                <div className="relative z-10">
                  <p className="text-sm font-mono text-gray-400 uppercase tracking-widest">Quick Chat</p>
                  <h4 className="text-lg font-bold text-white group-hover:text-green-200 transition-colors">
                    WhatsApp Me
                  </h4>
                </div>
              </motion.a>
            </div>

            {/* Right Side: Contact Form */}
            <motion.form 
              onSubmit={handleSubmit} 
              className="space-y-6"
              variants={itemVariants}
            >
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Your Name" 
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 outline-none text-white placeholder-gray-500 transition-all duration-300" 
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="Your Email" 
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 outline-none text-white placeholder-gray-500 transition-all duration-300" 
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  placeholder="Your Message" 
                  rows={6} 
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 outline-none text-white placeholder-gray-500 resize-y transition-all duration-300"
                />
              </div>
              <motion.button 
                type="submit" 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-lg overflow-hidden shadow-lg hover:shadow-blue-500/40 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Send Message <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}