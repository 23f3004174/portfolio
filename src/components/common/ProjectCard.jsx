import { motion } from 'framer-motion';
import { Github, ExternalLink, ChevronRight, Star } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-100px' }}
      whileHover={{ y: -8 }}
      className="group h-full relative"
    >
      <div className="glass rounded-2xl overflow-hidden h-full flex flex-col hover:bg-white/15 dark:hover:bg-slate-800/50 transition-all duration-300">
        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold">
            <Star size={14} fill="currentColor" />
            Featured
          </div>
        )}

        {/* Image */}
        <div className="relative h-40 sm:h-48 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 overflow-hidden flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />
          </motion.div>
          <div className="text-6xl z-10">{project.image}</div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 flex-grow flex flex-col">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Features/Highlights */}
          <div className="mb-4 space-y-1 flex-grow">
            {(project.features || project.highlights)?.slice(0, 2).map((feature, idx) => (
              <div
                key={idx}
                className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2"
              >
                <ChevronRight size={14} className="text-cyan-500 flex-shrink-0" />
                <span className="line-clamp-1">{feature}</span>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="mb-4 flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-700 dark:text-cyan-300 font-medium whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="text-xs px-2 py-1 text-slate-600 dark:text-slate-400 font-medium">
                +{project.tags.length - 3}
              </span>
            )}
          </div>

          {/* Links */}
          <div className="flex gap-3 pt-4 border-t border-white/10 dark:border-slate-800">
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              
            >
              
              
            </motion.a>
            <motion.a
              
            >
              
              
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
