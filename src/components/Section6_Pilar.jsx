import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaPlaneDeparture } from 'react-icons/fa';
import { SiReact, SiVite, SiTailwindcss, SiFramer } from 'react-icons/si';

const containerAnim = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const pilarAnim = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', damping: 8, stiffness: 100 } },
};

export default function Section6({ isActive }) {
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
      className="w-screen h-screen flex flex-col items-center p-12 bg-transparent text-white relative"
      variants={containerAnim}
      initial="hidden"
      animate={controls}
    >
      {/* Wrapper para centralizar o conteúdo principal */}
      <div className="flex flex-col justify-center items-center h-full pb-40">
        <motion.div variants={itemAnim}>
          <FaPlaneDeparture className="text-8xl text-embraer-yellow mb-6" />
        </motion.div>
        
        <motion.h2 variants={itemAnim} className="text-4xl font-bold mb-4">
          O Pilar que me move:
        </motion.h2>
        
        <motion.h3 variants={pilarAnim} className="text-5xl font-extrabold text-embraer-yellow mb-8 p-3 text-center">
          "Trate a Complexibilidade Com simplicidade"
        </motion.h3>
        
        {/* --- MUDANÇA AQUI --- */}
        {/* Fonte diminuída de 'text-2xl' para 'text-xl' */}
        <motion.p variants={itemAnim} className="text-xl text-center max-w-3xl leading-relaxed text-gray-300">
          Acredito que a tecnologia deve tornar o complexo acessível e funcional. Escolhi esse pilar por acreditar que compreender o propósito antes de agir e focar no que realmente agrega valor é fundamental para entregar resultados consistentes. Essa mentalidade pode impulsionar meu desenvolvimento ao me ensinar a equilibrar excelência e objetividade, aprimorando minha capacidade de resolver problemas de forma eficiente e inovadora.
        </motion.p>
        
        <motion.p variants={itemAnim} className="text-3xl font-bold mt-12 text-white">
          Obrigado.
        </motion.p>
      </div>

      {/* --- RODAPÉ --- */}
      <motion.div 
        className="absolute bottom-12 left-0 right-0 text-center"
        variants={itemAnim} 
      >
        <p className="text-sm text-gray-400 mb-3">Tecnologias utilizadas no desenvolvimento do site:</p>
        <div className="flex justify-center space-x-6 text-4xl text-embraer-yellow">
          <SiReact title="React" />
          <SiVite title="Vite" />
          <SiTailwindcss title="Tailwind CSS" />
          <SiFramer title="Framer Motion" />
        </div>
      </motion.div>
    </motion.div>
  );
}