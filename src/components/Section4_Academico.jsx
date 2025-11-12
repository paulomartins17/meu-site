import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaUserGraduate } from 'react-icons/fa';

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

export default function Section4({ isActive }) {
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
      {/* --- MUDANÇA AQUI --- */}
      {/* Cor trocada de 'text-green-500' para 'text-embraer-yellow' */}
      <FaUserGraduate className="text-7xl text-embraer-yellow mb-6" />
      <h2 className="text-4xl font-bold text-white mb-8">Formações e Atividades Acadêmicas</h2>

      <motion.div 
        className="flex flex-wrap justify-center gap-8"
        variants={containerAnim}
      >
        
        {/* --- CARD 1 (TCC - SÓ TEXTO) --- */}
        <motion.div 
          variants={cardAnim} 
          whileHover={{ 
            scale: 1.05, y: -5,
            borderColor: '#FFCB00',
            boxShadow: '0 0 20px rgba(255, 203, 0, 0.4)'
          }}
          transition={{ duration: 0.2 }}
          className="w-96 p-6 bg-gray-900/80 rounded-lg shadow-xl text-center cursor-pointer border border-white/20 flex flex-col justify-center"
        >
          <h3 className="text-xl font-bold text-white">Formações</h3>
          <p className="text-gray-200 mt-2">
            - Tecnico em Desenvolvimento de Sistemas - ETEC Araraquara<br/>
            - Cursos online nas plataformas Udemy Academy e Alura;<br/>
            - Nivel C1 de proeficiência em Inglês;
          </p>
        </motion.div>
        {/* --- FIM DO CARD 1 --- */}


        {/* --- CARD 2 (FEC 2025 - COM IMAGEM) --- */}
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
            src="/fec2025.jpeg" 
            alt="FEC 2025" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-bold text-white">Atividades acadêmicas</h3>
            <p className="text-gray-200 mt-2">
               - Desenvolvimento de projetos para a feira de cursos da universidade em 2023,2024 e 2025;<br/>
                - Participação nas Olímpiadas de Programação da universidade;<br/>
                - Membro do Centro acadêmico JRC.
            </p>
          </div>
        </motion.div>
        {/* --- FIM DO CARD 2 --- */}


        {/* --- CARD 3 (R2IA - COM IMAGEM) --- */}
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
            src="/r2ia.jpeg" 
            alt="R2IA Uniara" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-bold text-white">R2IA - Iniciação Cientifica</h3>
            <p className="text-gray-200 mt-2">
                Participei de uma iniciação científica entre 2023 e 2024 no desenvolvimento do software R2IA em Python, aplicando IA para análise de imagens. Atuei na implementação
                 e testes de algoritmos de visão computacional, utilizando principalmente a biblioteca OpenCV.
            </p>
          </div>
        </motion.div>
        {/* --- FIM DO CARD 3 --- */}

      </motion.div>
    </motion.div>
  );
}