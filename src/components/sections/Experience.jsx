import { motion } from 'framer-motion';
import { Award, Briefcase, Code, Lightbulb } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      title: 'Machine Learning & Analytics Projects',
      category: 'Projects',
      icon: Code,
      description:
        'Developed multiple end-to-end ML projects including dashboards, forecasting models, and NLP systems with focus on real-world applications and practical problem-solving.',
      tags: ['Python', 'ML', 'Analytics', 'Data Science'],
    },
    {
      id: 2,
      title: 'Business Intelligence Dashboard Development',
      category: 'Technical Focus',
      icon: Award,
      description:
        'Designed and built interactive dashboards for KPI tracking, sales forecasting, and business insights using modern visualization and ML techniques.',
      tags: ['Dashboards', 'Streamlit', 'Plotly', 'Analytics'],
    },
    {
      id: 3,
      title: 'NLP & Predictive Analytics',
      category: 'Specialization',
      icon: Lightbulb,
      description:
        'Focused on natural language processing and predictive modeling, exploring text classification, sentiment analysis, and building forecasting systems.',
      tags: ['NLP', 'Forecasting', 'Classification', 'Python'],
    },
    {
      id: 4,
      title: 'Data Science & Applications Student',
      category: 'Education',
      icon: Briefcase,
      description:
        'Pursuing BS in Data Science & Applications from IIT Madras, with strong foundation in ML, statistical analysis, and data-driven problem solving.',
      tags: ['IIT Madras', 'Education', 'Data Science'],
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <SectionWrapper
      id="experience"
      title="Experience & Achievements"
      subtitle="MY JOURNEY"
    >
      <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
        {experiences.map((exp, index) => {
          const IconComponent = exp.icon;
          return (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <div className="glass rounded-2xl p-6 sm:p-8 h-full hover:bg-white/15 dark:hover:bg-slate-800/50 transition-all duration-300">
                {/* Icon */}
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/30 to-purple-500/30 flex items-center justify-center group-hover:from-cyan-500/50 group-hover:to-purple-500/50 transition-all">
                    <IconComponent
                      size={24}
                      className="text-cyan-600 dark:text-cyan-400"
                    />
                  </div>
                </div>

                {/* Category Badge */}
                <div className="inline-block mb-3">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-700 dark:text-cyan-300">
                    {exp.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {exp.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10 dark:border-slate-800">
                  {exp.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 rounded-lg bg-white/5 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
