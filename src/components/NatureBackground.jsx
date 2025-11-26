import { motion } from 'framer-motion';

const NatureBackground = () => {
  // Generate random leaves
  const leaves = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: 20 + Math.random() * 30,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 7,
    rotation: Math.random() * 360,
  }));

  // Generate floating flowers
  const flowers = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 30 + Math.random() * 40,
    delay: Math.random() * 3,
    duration: 4 + Math.random() * 4,
  }));

  // Generate falling petals
  const petals = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: 15 + Math.random() * 20,
    delay: Math.random() * 8,
    duration: 12 + Math.random() * 8,
    rotation: Math.random() * 360,
  }));

  // Generate soft particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 2 + Math.random() * 4,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 3,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating Leaves */}
      {leaves.map((leaf) => (
        <motion.div
          key={`leaf-${leaf.id}`}
          className="absolute"
          style={{
            left: leaf.left,
            top: '-10%',
            width: leaf.size,
            height: leaf.size,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(leaf.id) * 50, Math.cos(leaf.id) * 30, 0],
            rotate: [leaf.rotation, leaf.rotation + 360],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 50 50" className="opacity-40 text-earth-green">
            <path
              d="M25 5 Q35 15, 35 30 Q35 40, 25 45 Q25 25, 25 5"
              fill="currentColor"
            />
            <path
              d="M25 5 Q15 15, 15 30 Q15 40, 25 45"
              fill="currentColor"
              opacity="0.7"
            />
            <line x1="25" y1="5" x2="25" y2="45" stroke="#1B5E20" strokeWidth="1" />
          </svg>
        </motion.div>
      ))}

      {/* Blooming Flowers */}
      {flowers.map((flower) => (
        <motion.div
          key={`flower-${flower.id}`}
          className="absolute"
          style={{
            left: flower.left,
            top: flower.top,
            width: flower.size,
            height: flower.size,
          }}
          animate={{
            scale: [0.7, 1.1, 1, 1.1, 0.7],
            rotate: [0, 5, -5, 5, 0],
          }}
          transition={{
            duration: flower.duration,
            delay: flower.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 100 100" className="opacity-30">
            {/* Flower petals */}
            {[0, 72, 144, 216, 288].map((angle) => (
              <ellipse
                key={angle}
                cx="50"
                cy="30"
                rx="15"
                ry="25"
                fill="#A5D6A7"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}
            {/* Flower center */}
            <circle cx="50" cy="50" r="12" fill="#2E7D32" />
            <circle cx="50" cy="50" r="8" fill="#FFD700" opacity="0.8" />
          </svg>
        </motion.div>
      ))}

      {/* Falling Petals */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          className="absolute"
          style={{
            left: petal.left,
            top: '-5%',
            width: petal.size,
            height: petal.size,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, 30, -20, 30, 0],
            rotate: [petal.rotation, petal.rotation + 720],
            opacity: [0, 0.5, 0.6, 0.5, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 30 30" className="opacity-40">
            <ellipse cx="15" cy="15" rx="8" ry="14" fill="#FFB6C1" />
            <ellipse cx="15" cy="15" rx="6" ry="12" fill="#FFC0CB" opacity="0.7" />
          </svg>
        </motion.div>
      ))}

      {/* Soft Glowing Particles */}
      {particles.map((particle) => (
        <motion.div
          key={`particle-${particle.id}`}
          className="absolute rounded-full bg-earth-light"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            boxShadow: '0 0 8px rgba(165, 214, 167, 0.6)',
          }}
          animate={{
            opacity: [0, 0.6, 0.3, 0.6, 0],
            scale: [0.8, 1.2, 1, 1.2, 0.8],
            y: [0, -20, 0, -15, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Ambient Light Spots */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-earth-light/10 to-transparent blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gradient-to-tl from-green-200/10 to-transparent blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Floating Butterflies (Bonus) */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={`butterfly-${i}`}
          className="absolute"
          style={{
            left: `${20 * i}%`,
            top: `${30 + i * 10}%`,
          }}
          animate={{
            x: [0, 100, 200, 100, 0],
            y: [0, -50, -30, -60, 0],
            rotate: [0, 10, -10, 5, 0],
          }}
          transition={{
            duration: 15 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 2,
          }}
        >
          <svg width="30" height="30" viewBox="0 0 50 50" className="opacity-40">
            {/* Left wing */}
            <ellipse
              cx="20"
              cy="25"
              rx="12"
              ry="18"
              fill="#A5D6A7"
              transform="rotate(-20 20 25)"
            />
            {/* Right wing */}
            <ellipse
              cx="30"
              cy="25"
              rx="12"
              ry="18"
              fill="#A5D6A7"
              transform="rotate(20 30 25)"
            />
            {/* Body */}
            <ellipse cx="25" cy="25" rx="3" ry="12" fill="#2E7D32" />
            {/* Wing patterns */}
            <circle cx="20" cy="25" r="4" fill="#1B5E20" opacity="0.5" />
            <circle cx="30" cy="25" r="4" fill="#1B5E20" opacity="0.5" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default NatureBackground;


