import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Github } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const projectVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="projects" className="py-24 relative scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-display font-bold text-white mb-2">Executed <span className="text-neon-green">Projects</span></h2>
          <p className="text-gray-400 font-medium">Mission critical systems architecture and technical implementations.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              variants={projectVariants}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-xl bg-black/80 border border-white/10 hover:border-neon-green/50 transition-all duration-300 shadow-lg hover:shadow-neon-green/10 glass-panel"
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden bg-black flex items-center justify-center">
                {/* No overlay, forced visibility */}
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-500 block opacity-100 grayscale-0"
                  style={{ minHeight: '100%', minWidth: '100%' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800"; // Tech backup
                  }}
                />
                
                {/* Category Tag */}
                <div className="absolute top-4 right-4 z-20">
                  <span className={`px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full backdrop-blur-md shadow-xl border
                    ${project.category === 'Cybersecurity' ? 'bg-neon-green/10 text-neon-green border-neon-green/40' : 
                      project.category === 'MERN' ? 'bg-neon-emerald/10 text-neon-emerald border-neon-emerald/40' : 
                      'bg-white/10 text-white border-white/40'}`}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 relative z-20 bg-transparent border-t border-white/5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-neon-green transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  {/* Disabled Github Icon as requested */}
                  <button 
                    disabled 
                    className="p-2 text-gray-500 hover:text-gray-400 cursor-not-allowed transition-colors"
                    aria-label="GitHub Repository (Locked)"
                    onClick={(e) => e.preventDefault()}
                  >
                    <Github size={22} />
                  </button>
                </div>
                
                <p className="text-gray-400 mb-8 text-sm leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-[10px] font-bold text-neon-green bg-neon-green/5 px-3 py-1 rounded-sm border border-neon-green/20 uppercase tracking-tighter">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;