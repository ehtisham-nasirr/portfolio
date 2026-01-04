import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ChevronDown, Briefcase } from 'lucide-react';

const Hero: React.FC = () => {
  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 }
    }
  };

  return (
    <section id="about" className="relative h-screen flex items-center justify-center overflow-hidden scroll-mt-20">
      {/* Dynamic Background Gradient Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        {/* Profile Image Background (Very Dull) */}
        <div
          className="absolute inset-0 z-0 opacity-[0.15] grayscale brightness-50 contrast-125"
          style={{
            backgroundImage: 'url("/hero-bg.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(2px) grayscale(100%)'
          }}
        ></div>

        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-neon-green/10 rounded-full blur-[120px] mix-blend-screen"
        ></motion.div>
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-neon-emerald/10 rounded-full blur-[120px] mix-blend-screen"
        ></motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Freelancer Status */}
          <motion.div variants={letterVariants} className="mb-8 flex justify-center">
            <span className="flex items-center space-x-2 py-2 px-4 rounded-full bg-neon-green/5 border border-neon-green/30 backdrop-blur-sm shadow-[0_0_15px_rgba(0,255,65,0.1)]">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-green"></span>
              </span>
              <span className="text-neon-green text-xs font-bold tracking-widest uppercase">
                Available for Freelance
              </span>
            </span>
          </motion.div>

          {/* Name - EHTISHAM NASIR */}
          <div className="mb-6 cursor-default">
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-bold tracking-tighter perspective-1000">
              <motion.span
                className="inline-block text-white mr-4 hover:text-gray-200 transition-colors"
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                whileHover={{ scale: 1.05, textShadow: "0 0 10px rgba(255,255,255,0.5)" }}
              >
                EHTISHAM
              </motion.span>
              <motion.span
                className="inline-block text-neon-green"
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                whileHover={{ scale: 1.1, textShadow: "0 0 30px rgba(0, 255, 65, 0.8)" }}
              >
                NASIR
              </motion.span>
            </h1>
          </div>

          <motion.div variants={letterVariants}>
            <h2 className="mt-4 max-w-3xl mx-auto text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
              <span className="text-neon-green font-semibold">Software Engineer. </span>
              Cybersecurity. Artificial Intelligence. Full Stack.
            </h2>
          </motion.div>

          <motion.div
            variants={letterVariants}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0, 255, 65, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 bg-neon-green text-black font-bold text-sm tracking-widest transition-all clip-path-polygon border-0 w-full sm:w-auto text-center"
              style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)' }}
            >
              VIEW PORTFOLIO
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 255, 65, 0.1)", borderColor: "#00ff41", color: "#00ff41" }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 bg-transparent border border-gray-700 text-white font-bold text-sm tracking-widest transition-all w-full sm:w-auto text-center flex items-center justify-center gap-2"
            >
              <Briefcase size={16} />
              HIRE ME
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown className="w-8 h-8 text-gray-500 hover:text-neon-green transition-colors" />
      </motion.div>
    </section>
  );
};

export default Hero;