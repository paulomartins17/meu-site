import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import Section1 from './components/Section1_Intro';
import Section2 from './components/Section2_Pessoal';
import Section3 from './components/Section3_Profissional';
import Section4 from './components/Section4_Academico';
import Section5 from './components/Section5_Aprender';
import Section6 from './components/Section6_Pilar';
import FlightPath from './components/FlightPath';
// 1. IMPORTA O NOVO FUNDO
import ParticleBackground from './components/ParticleBackground';

const sections = [
  Section1,
  Section2,
  Section3,
  Section4,
  Section5,
  Section6
];
const totalSections = sections.length;

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);

  // ... (funções nextSection, prevSection e useEffect continuam iguais)
  const nextSection = () => {
    setCurrentSection((prev) => (prev + 1) % totalSections);
  };
  const prevSection = () => {
    setCurrentSection((prev) => (prev - 1 + totalSections) % totalSections);
  };
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault(); 
        nextSection();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSection();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    // MUDANÇA: O 'div' principal não controla mais o fundo
    <div className="relative w-full h-full overflow-hidden">
      
      {/* 2. ADICIONA O FUNDO DE PARTÍCULAS (z-0) */}
      <ParticleBackground />

      {/* 3. FlightPath fica no z-40 (na frente) */}
      <FlightPath currentSection={currentSection} totalSections={totalSections} />

      <div className="absolute bottom-4 right-4 z-50 text-gray-300 text-sm opacity-70">
      </div>

      {/* 4. O "Trilho" do Conteúdo (z-10) flutua sobre as partículas */}
      <motion.div
        className="relative w-full h-full z-10" 
        animate={{ y: `-${currentSection * 100}vh` }}
        transition={{ 
          duration: 1.0, 
          ease: [0.22, 1, 0.36, 1] 
        }}
      >
        <Section1 isActive={currentSection === 0} />
        <Section2 isActive={currentSection === 1} />
        <Section3 isActive={currentSection === 2} />
        <Section4 isActive={currentSection === 3} />
        <Section5 isActive={currentSection === 4} />
        <Section6 isActive={currentSection === 5} />
      </motion.div>
    </div>
  );
}