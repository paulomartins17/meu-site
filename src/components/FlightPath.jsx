import React from 'react';
import { motion } from 'framer-motion';
// MUDANÇA 1: Voltamos para o ícone do avião
import { FaFighterJet } from 'react-icons/fa'; 

export default function FlightPath({ currentSection, totalSections }) {
  const progress = (currentSection / (totalSections - 1)) * 100;

  return (
    <div className="absolute left-0 top-0 h-full w-16 md:w-24 flex justify-center z-40">
      <div className="relative h-full py-16"> 
        
        {/* A linha de fundo (branca transparente) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-1 bg-white/20 rounded-full"></div>
        
        {/* A linha de progresso (branca) */}
        <motion.div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1 bg-white rounded-full"
          initial={{ height: 0 }}
          animate={{ height: `${progress}%` }} 
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        ></motion.div>

        {/* O Ícone do Avião */}
        <motion.div
          // MUDANÇA 2: Cor do ícone definida para branco
          className="absolute left-1/2 -translate-x-1/2 text-white text-2xl" 
          initial={{ top: '0%' }} 
          animate={{ top: `${progress}%` }} 
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* MUDANÇA 3: Usando o ícone do avião */}
          <FaFighterJet />
        </motion.div>
      </div>
    </div>
  );
}   