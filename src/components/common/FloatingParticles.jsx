import { motion } from 'framer-motion';

export default function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 0.5,
    duration: Math.random() * 20 + 20,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-5">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
            opacity: 0,
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            ease: 'linear',
            repeat: Infinity,
            delay: particle.delay,
          }}
          className={`absolute rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 blur-xl`}
          style={{
            width: particle.size,
            height: particle.size,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
