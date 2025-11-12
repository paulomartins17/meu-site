import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const containerAnim = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, 
    },
  },
};

const itemAnim = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Section1({ isActive }) {
  const controls = useAnimation(); 

  useEffect(() => {
    if (isActive) {
      controls.start('visible'); 
    } else {
      controls.start('hidden'); 
    }
  }, [isActive, controls]);

  return (
    <motion.div
      className="w-screen h-screen flex flex-col md:flex-row justify-center items-center p-8 bg-transparent"
      variants={containerAnim}
      initial="hidden"
      animate={controls}
    >
      {/* Container da Foto */}
      <motion.div 
        variants={itemAnim} 
        // --- MUDANÇA AQUI ---
        // Aumentei de w-48 para w-56 e de md:w-64 para md:w-80
        className="w-56 md:w-80 aspect-square rounded-full mb-6 md:mb-0 md:mr-12 overflow-hidden shadow-[0_0_35px_rgba(255,255,255,0.15)]" 
      >
        <motion.img 
          src="/minha-foto.jpg"
          alt="Paulo Henrique Martins" 
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05, rotate: 1 }}
        />
      </motion.div>

      {/* Container do Texto (com suas informações) */}
      <motion.div className="text-center md:text-left">
        <motion.h1 variants={itemAnim} className="text-5xl md:text-6xl font-extrabold text-white">
          Paulo Henrique Martins
        </motion.h1>
        
        <motion.p variants={itemAnim} className="text-2xl md:text-3xl text-white font-medium mt-2">
          20 Anos | Estudante de Sistemas de Informação
        </motion.p>
        
        <motion.div variants={itemAnim} className="flex justify-center md:justify-start items-center mt-4">
          <span className="text-xl text-white">
            Araraquara - SP
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}