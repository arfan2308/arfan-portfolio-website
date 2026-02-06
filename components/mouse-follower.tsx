'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function MouseFollower() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed w-48 h-48 rounded-full bg-gradient-to-r from-[#8b5cf6]/30 to-[#06b6d4]/30 blur-3xl hidden lg:block"
      animate={{
        x: mousePosition.x - 96,
        y: mousePosition.y - 96,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 30,
        mass: 0.5,
      }}
    />
  );
}
