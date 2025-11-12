import React, { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim'; // Carrega a versão leve

export default function ParticleBackground() {
  // Função para carregar o motor do particles
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  // Esta é a configuração da "mágica"
  const options = {
    background: {
      color: {
        value: '#020617', // Um azul quase preto, muito high-tech
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: 'repulse', // Afasta as partículas do mouse
        },
        resize: true,
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: '#ffffff', // Partículas brancas
      },
      links: {
        color: '#ffffff', // Linhas brancas
        distance: 150,
        enable: true,
        opacity: 0.2, // Linhas bem sutis
        width: 1,
      },
      collisions: {
        enable: true,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'bounce', // Faz "quicar" nas bordas
        },
        random: false,
        speed: 0.5, // Movimento lento e hipnotizante
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80, // Quantidade de partículas
      },
      opacity: {
        value: 0.3, // Partículas sutis
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={options}
      // Garante que fique no fundo e não receba cliques
      className="absolute inset-0 z-0" 
    />
  );
}