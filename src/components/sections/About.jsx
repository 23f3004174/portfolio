import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';

export default function About() {
  const highlights = [
    'Pursuing BS in Data Science & Applications from IIT Madras',
    'Focused on Machine Learning and Natural Language Processing',
    'Strong foundation in analytical thinking and problem-solving',
    'Interested in building real-world data-driven solutions',
    'Experienced with data visualization and business analytics',
    'Improving skills in data preprocessing and ML techniques',
  ];

  const interests = [
    'Artificial Intelligence',
    'Machine Learning',
    'Natural Language Processing',
    'Forecasting & Analytics',
    'Business Intelligence',
    'Data Visualization',
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="WHO I AM"
    >
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Content */}
        <motion.div
          variants={itemVariants}
          className="space-y-6"
        >
          <div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
              Passionate Learner in Data Science
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              I'm a Data Science and Machine Learning student at IIT Madras, focused on understanding how data and AI can solve real problems. I'm interested in exploring different areas of ML, from predictive analytics to NLP, and enjoy building projects that apply these concepts.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Through coursework and personal projects, I've developed analytical skills and gained hands-on experience with ML techniques, data visualization, and Python development. I'm constantly learning, working on practical problems, and exploring new approaches in data science and analytics.
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-3 pt-4">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-3"
              >
                <CheckCircle size={20} className="text-cyan-500 flex-shrink-0 mt-1" />
                <span className="text-slate-700 dark:text-slate-300">{highlight}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          variants={itemVariants}
          className="space-y-8"
        >
          {/* Interests */}
          <div className="glass rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
              Interests & Focus Areas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 4 }}
                  className="px-4 py-3 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-500/10 hover:from-cyan-500/20 hover:to-purple-500/20 transition-all cursor-default"
                >
                  <p className="font-medium text-slate-800 dark:text-slate-200">
                    {interest}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Projects', value: '5+' },
              { label: 'Tech Stack', value: '15+' },
              { label: 'Coursework', value: 'Strong' },
              { label: 'Always', value: 'Learning' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="glass rounded-lg p-4 text-center hover:bg-white/15 dark:hover:bg-slate-800/50 transition-all"
              >
                <p className="text-2xl sm:text-3xl font-bold gradient-text">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
