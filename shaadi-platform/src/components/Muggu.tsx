import React from 'react';
import { motion } from 'framer-motion';

interface MugguProps {
  className?: string;
  size?: number;
  opacity?: number;
}

export default function Muggu({ className = '', size = 150, opacity = 0.15 }: MugguProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -10 }}
      whileInView={{ opacity, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className={`pointer-events-none select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-full h-full text-[#c9a96e]"
      >
        {/* Simple traditional muggu / rangoli pattern */}
        <circle cx="100" cy="100" r="10" strokeDasharray="2 2" />
        
        {/* Main structure */}
        <path d="M100 20 L100 180 M20 100 L180 100" opacity="0.3" />
        
        {/* Petal-like shapes */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 40 C120 40 130 60 100 80 C70 60 80 40 100 40"
              strokeLinecap="round"
            />
            <circle cx="100" cy="30" r="2" fill="currentColor" />
          </g>
        ))}
        
        {/* Outer dots */}
        {[0, 90, 180, 270].map((angle) => (
          <g key={`outer-${angle}`} transform={`rotate(${angle} 100 100)`}>
            <path d="M60 20 Q100 0 140 20" strokeDasharray="4 4" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
