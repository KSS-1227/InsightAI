// src/components/FloatingOrbs.tsx
// Purely decorative background orbs
import React from 'react';
import { motion } from 'framer-motion';

const orbs = [
  { x: '15%', y: '20%', size: 300, color: 'rgba(59,130,246,0.12)', delay: 0 },
  { x: '75%', y: '15%', size: 250, color: 'rgba(139,92,246,0.10)', delay: 2 },
  { x: '60%', y: '65%', size: 350, color: 'rgba(34,211,238,0.08)', delay: 1 },
  { x: '25%', y: '70%', size: 200, color: 'rgba(59,130,246,0.07)', delay: 3 },
];

const FloatingOrbs: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    {orbs.map((orb, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full blur-3xl"
        style={{
          left: orb.x,
          top: orb.y,
          width: orb.size,
          height: orb.size,
          background: orb.color,
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          delay: orb.delay,
          ease: 'easeInOut',
        }}
      />
    ))}
  </div>
);

export default FloatingOrbs;
