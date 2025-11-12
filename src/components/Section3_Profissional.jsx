import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
// MUDANÇA 1: Removi os ícones não utilizados (React, NodeJs, Database)
import { FaBriefcase } from 'react-icons/fa'; 

// Animação do container (stagger)
const containerAnim = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
};

// Animação individual de CADA CARD
const cardAnim = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

export default function Section3({ isActive }) {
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
      className="w-screen h-screen flex flex-col justify-center items-center p-12 bg-transparent"
      initial="hidden"
      animate={controls}
    >
      <FaBriefcase className="text-7xl text-embraer-yellow mb-6" />
      <h2 className="text-4xl font-bold text-white mb-8">Experiência Profissional</h2>
      
      <motion.div
        className="flex flex-wrap justify-center gap-8"
        variants={containerAnim}
      >
        
        {/* --- CARD 1 (COM IMAGEM) --- */}
        <motion.div 
          variants={cardAnim}
          whileHover={{ 
            scale: 1.05, y: -5,
            borderColor: '#FFCB00',
            boxShadow: '0 0 20px rgba(255, 203, 0, 0.4)'
          }}
          transition={{ duration: 0.2 }}
          className="w-96 bg-gray-900/80 rounded-lg shadow-xl cursor-pointer border border-white/20 overflow-hidden"
        >
          <img 
            src="/cutrale.jpeg" 
            alt="Equipe Cutrale" 
            className="w-full h-48 object-cover"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-white">Cutrale | Assistente administrativo</h3>
            <p className="text-sm text-gray-300 mb-3">06/2023 - 10/2024</p>
            <p className="text-gray-200 mb-4">
              Controle de relatorios, organização de documentos, arquivos e suporte administrativo.
            </p>
            
            {/* MUDANÇA 2: Div com ícones de tecnologia REMOVIDA daqui */}

          </div>
        </motion.div>
        {/* --- FIM DO CARD 1 --- */}


        {/* --- CARD 2 (TEXTO CENTRALIZADO) --- */}
        <motion.div 
          variants={cardAnim} 
          whileHover={{ 
            scale: 1.05, y: -5,
            borderColor: '#FFCB00',
            boxShadow: '0 0 20px rgba(255, 203, 0, 0.4)'
          }}
          transition={{ duration: 0.2 }}
          // MUDANÇA 3: Adicionado 'flex flex-col justify-center' para centralizar verticalmente
          className="w-96 p-6 bg-gray-900/80 rounded-lg shadow-xl cursor-pointer border border-white/20 text-center flex flex-col justify-center"
        >
          <h3 className="text-xl font-bold text-white">Usicon | Suporte de T.I</h3>
          <p className="text-sm text-gray-300 mb-3">07/2025 - Atual</p>
          <p className="text-gray-200 mb-4">
            Instalação e manutenção de computadores, suporte a usuários, 
            configuração de redes e sistemas internos.
          </p>
          
          {/* MUDANÇA 4: Div com ícones de tecnologia REMOVIDA daqui */}

        </motion.div>
        {/* --- FIM DO CARD 2 --- */}

      </motion.div>
    </motion.div>
  );
}