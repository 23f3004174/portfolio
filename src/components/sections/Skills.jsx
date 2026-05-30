import { motion } from 'framer-motion';
import {
  FaPython,
  FaDatabase,
  FaReact,
  FaGitAlt,
} from 'react-icons/fa';
import { SiPandas, SiNumpy, SiPlotly, SiFlask } from 'react-icons/si';
import { Brain, BarChart3 } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages & Databases',
      skills: [
        { name: 'Python', icon: FaPython, color: 'from-blue-500 to-cyan-500' },
        { name: 'SQL', icon: FaDatabase, color: 'from-green-500 to-emerald-500' },
        { name: 'Git/GitHub', icon: FaGitAlt, color: 'from-gray-700 to-slate-500' },
      ],
    },
    {
      title: 'Machine Learning & Data',
      skills: [
        { name: 'Scikit-learn', icon: BarChart3, color: 'from-orange-500 to-red-500' },
        { name: 'Pandas', icon: SiPandas, color: 'from-purple-500 to-pink-500' },
        { name: 'NumPy', icon: SiNumpy, color: 'from-blue-600 to-cyan-600' },
        { name: 'ML Algorithms', icon: Brain, color: 'from-violet-500 to-purple-500' },
      ],
    },
    {
      title: 'Data Visualization & Web',
      skills: [
        { name: 'Plotly', icon: SiPlotly, color: 'from-cyan-600 to-blue-600' },
        { name: 'Flask', icon: SiFlask, color: 'from-gray-500 to-slate-600' },
        { name: 'React', icon: FaReact, color: 'from-cyan-400 to-blue-500' },
      ],
    },
    {
      title: 'Specializations',
      skills: [
        { name: 'NLP', icon: Brain, color: 'from-pink-500 to-rose-500' },
        { name: 'Forecasting', icon: Brain, color: 'from-green-500 to-cyan-500' },
        { name: 'Business Analytics', icon: Brain, color: 'from-amber-500 to-orange-500' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <SectionWrapper
      id="skills"
      title="Skills & Expertise"
      subtitle="WHAT I KNOW"
    >
      <div className="space-y-12">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1, duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
              {category.title}
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4"
            >
              {category.skills.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -8, scale: 1.05 }}
                    className="group"
                  >
                    <div className="glass rounded-xl p-4 sm:p-6 text-center h-full hover:bg-white/15 dark:hover:bg-slate-800/50 transition-all duration-300 cursor-default">
                      <div className={`bg-gradient-to-br ${skill.color} rounded-lg p-3 sm:p-4 w-fit mx-auto mb-3 group-hover:shadow-lg transition-all duration-300`}>
                        <IconComponent
                          size={32}
                          className="text-white"
                          role="img"
                          aria-label={skill.name}
                        />
                      </div>
                      <h4 className="font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {skill.name}
                      </h4>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Proficiency Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
        className="mt-12 glass rounded-2xl p-6 sm:p-8"
      >
        <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
          Proficiency Overview
        </h3>
        <div className="space-y-4">
          {[
            { label: 'Python & ML', value: 90 },
            { label: 'Data Analysis & Visualization', value: 85 },
            { label: 'NLP & Advanced ML', value: 80 },
            { label: 'Web Development', value: 75 },
            { label: 'SQL & Databases', value: 80 },
          ].map((proficiency, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {proficiency.label}
                </span>
                <span className="text-sm font-semibold gradient-text">
                  {proficiency.value}%
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${proficiency.value}%` }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  viewport={{ once: true, margin: '-100px' }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
