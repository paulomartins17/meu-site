import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

// Animação para o conteúdo (stagger)
const contentAnim = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

// Animação para os itens
const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Section5({ isActive }) {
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
      variants={contentAnim}
      initial="hidden"
      animate={controls}
    >
      <motion.div variants={itemAnim}>
        {/* --- MUDANÇA AQUI --- */}
        <img 
          src="/embraer.jpg" 
          alt="Logo Embraer" 
          // Tamanho aumentado de w-48 para w-64
          className="w-64 h-auto mb-6 rounded-lg" 
        />
      </motion.div>
      
      <motion.div 
        className="text-center"
        variants={itemAnim}
      >
        <h2 className="text-5xl font-extrabold text-white mb-6">
          Meu Próximo Destino: Embraer
        </h2>
        <p className="text-2xl max-w-3xl text-gray-300 leading-relaxed">
          Por morar em uma cidade próxima, a Embraer sempre foi uma referência de sucesso na minha vida,
          simbolizando inovação e excelência. Quero fazer parte da empresa como estagiário na área tech
          para aprender com profissionais que lideram a transformação digital da aviação, aplicando meus
          conhecimentos em programação, inteligência artificial, análise de dados e contribuindo com novas ideias 
            em um ambiente que inspira tecnologia e visão de futuro.

        </p>
      </motion.div>
    </motion.div>
  );
}