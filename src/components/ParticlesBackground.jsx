import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

function ParticlesBackground() {
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },

        background: {
          color: {
            value: "transparent",
          },
        },

        particles: {
          number: {
            value: 60,
          },

          color: {
            value: "#38bdf8",
          },

          links: {
            enable: true,
            color: "#38bdf8",
            distance: 150,
            opacity: 0.3,
          },

          move: {
            enable: true,
            speed: 2,
          },

          size: {
            value: 3,
          },

          opacity: {
            value: 0.5,
          },
        },
      }}
    />
  );
}

export default ParticlesBackground;                                              