import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail, FileText } from 'lucide-react';
import Button from '../common/Button';
import FloatingParticles from '../common/FloatingParticles';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-purple-50 dark:from-slate-900 dark:via-slate-950 dark:to-purple-950 -z-10" />
      
      {/* Floating background gradient */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow dark:opacity-10 -z-10" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow dark:opacity-10 -z-10" />

      <FloatingParticles />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Text Content */}
          <div className="space-y-6 sm:space-y-8">
            <motion.div variants={itemVariants} className="space-y-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block"
              >
                <div className="px-4 py-2 rounded-full glass bg-gradient-to-r from-cyan-500/10 to-purple-500/10">
                  <span className="text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent">
                    Welcome to my portfolio
                  </span>
                </div>
              </motion.div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
                <span className="block text-slate-900 dark:text-white">
                  Hi, I'm
                </span>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="block gradient-text text-4xl sm:text-5xl lg:text-7xl font-bold"
                >
                  Aditri Mandal
                </motion.span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-300">
                Data Science & Machine Learning Student
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                Interested in AI, data analytics, and ML. Currently pursuing BS in Data Science from IIT Madras, building projects in forecasting, dashboards, and data-driven analysis.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 sm:gap-4 pt-4">
              <Button variant="primary" size="lg">
                <a href="#projects" className="flex items-center gap-2">
                  View Projects
                  <ChevronDown size={20} />
                </a>
              </Button>
              <Button variant="secondary" size="lg">
                <a href="#contact" className="flex items-center gap-2">
                  <FileText size={20} />
                  Resume
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4 pt-6">
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/23f3004174"
                className="p-3 rounded-full glass hover:bg-cyan-500/20 transition-all"
                aria-label="GitHub"
              >
                <Github size={20} className="text-slate-700 dark:text-slate-300" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/aditri-m-074703361/"
                className="p-3 rounded-full glass hover:bg-blue-500/20 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="text-slate-700 dark:text-slate-300" />
              </motion.a>
              <motion.a
              >
               
              </motion.a>
            </motion.div>
          </div>

          {/* Image Placeholder */}
          <motion.div
            variants={itemVariants}
            className="hidden md:flex justify-center"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="relative w-64 h-64 lg:w-80 lg:h-80"
            >
              {/* Floating cards effect */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500 opacity-20 blur-xl"
              />
              <div className="absolute inset-0 rounded-3xl glass overflow-hidden flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center rounded-3xl">
                  <div className="text-6xl font-bold gradient-text">AM</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ChevronDown size={32} className="text-slate-400 dark:text-slate-600" />
      </motion.div>
    </section>
  );
}
