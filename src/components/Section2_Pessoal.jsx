import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

const animation = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', damping: 10, stiffness: 100 } },
};

const textAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.2 } },
};

export default function Section2({ isActive }) {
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
      <motion.div variants={animation}>
        {/* --- MUDANÇA AQUI --- */}
        {/* Cor trocada de 'text-red-500' para 'text-yellow-500' */}
        <FaHeart className="text-7xl text-yellow-500 mb-6" />
      </motion.div>
      
      <motion.h2 variants={textAnimation} className="text-4xl font-bold text-white mb-4">
        De onde vem minha paixão por tecnologia?
      </motion.h2>

      <motion.p variants={textAnimation} className="text-xl text-center max-w-3xl text-gray-300 leading-relaxed">
        Desde pequeno, sempre fui muito conectado à cultura pop — músicas, filmes e livros despertaram minha curiosidade
        e imaginação.Minha paixão por tecnologia nasceu da forma como ela era retratada nessas obras, muitas vezes como algo
         fascinante, transformador e até meio utópico, capaz de mudar o mundo e expandir os limites do possível. Um exemplo disso é o filme
        “Ex Machina” (2014), que me inspirou pela forma profunda e provocativa com que aborda a inteligência artificial e 
        a relação entre humanos e máquinas.

      </motion.p>
      
      <motion.p variants={textAnimation} className="text-xl text-center max-w-3xl text-white font-medium mt-4">
        Essa conexão inicial com a cultura pop me levou a explorar mais sobre tecnologia, programação e inovação ao longo dos anos,
        transformando essa paixão em uma carreira e estilo de vida.
      </motion.p>
    </motion.div>
  );
}