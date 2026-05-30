import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import ProjectCard from '../common/ProjectCard';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'AI-Powered Retail KPI Dashboard',
      description:
        'Built a production-grade business analytics dashboard for automated KPI tracking, sales forecasting, anomaly detection, and executive insight generation using Machine Learning and interactive visualizations.',
      image: '📊',
      tags: ['Python', 'Streamlit', 'Plotly', 'Scikit-learn', 'Pandas'],
      features: [
        'KPI Monitoring',
        'Forecasting',
        'Anomaly Detection',
        'Executive Insights',
        'Interactive Visualizations',
      ],
      featured: false,
    },
    {
      id: 2,
      title: 'Advanced Quiz Platform',
      description:
        'Built an advanced multi-user quiz management platform with a Flask backend and Vue.js frontend. Implemented Redis caching, Celery background jobs, REST APIs, analytics dashboards, quiz administration, and performance tracking.',
      image: '🎯',
      tags: ['Flask', 'Vue.js', 'Python', 'Redis', 'Celery', 'SQLite', 'REST APIs', 'Bootstrap'],
      features: [
        'Vue.js Frontend',
        'Flask REST APIs',
        'Redis Caching',
        'Celery Background Tasks',
        'Analytics Dashboard',
        'Quiz Management',
        'Performance Tracking',
      ],
      featured: false,
    },
    {
  id: 3,
  title: 'UIDAI Aadhaar Data Analysis & Pattern Discovery',
  description:
    'Analyzed Aadhaar enrolment and update activity data across Delhi using unsupervised learning techniques. Performed clustering, anomaly detection, demographic analysis, and geographic pattern discovery on government datasets to identify regional trends and enrollment behavior across age groups.',

  image: '🪪',

  tags: [
    'Python',
    'Pandas',
    'Clustering',
    'Unsupervised Learning',
    'Data Analysis',
    'Anomaly Detection',
    'EDA'
  ],

  features: [
    'Clustering Analysis',
    'Anomaly Detection',
    'Demographic Insights',
    'Geographic Analysis'
  ],

  featured: false,
},
    
    {
      id: 4,
      title: 'NLP Text Classification System',
      description:
        'Developed an NLP-based text classification pipeline for analyzing and categorizing textual data using Machine Learning techniques, feature engineering, and preprocessing workflows in Python.',
      image: '🔤',
      tags: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'NLTK'],
      features: [
        'Text Preprocessing',
        'Feature Engineering',
        'Classification Models',
        'Model Evaluation',
      ],
      featured: false,
    },
    {
      id: 5,
      title: 'Sales Forecasting & Business Analytics',
      description:
        'Designed a predictive analytics system for identifying sales trends, forecasting future performance, and generating business insights using statistical analysis and Machine Learning models.',
      image: '📈',
      tags: ['Python', 'Pandas', 'Plotly', 'Forecasting', 'Statistical Analysis'],
      features: [
        'Time Series Analysis',
        'Trend Prediction',
        'Business Insights',
        'Interactive Reports',
      ],
      featured: false,
      
    },
    {
  id: 6,
  title: 'Time Series Forecasting & Predictive Analytics',
  description:
    'Developed a time series forecasting system for analyzing historical trends, generating future predictions, and supporting data-driven decision making using statistical and machine learning forecasting techniques.',
  image: '⏳',
  tags: [
    'Python',
    'Time Series',
    'Forecasting',
    'Pandas',
    'Machine Learning',
    'Analytics'
  ],
  features: [
    'Time Series Modeling',
    'Trend Analysis',
    'Future Forecasting',
    'Predictive Insights'
  ],
  featured: false,
},

  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };
  

  return (
    <SectionWrapper
      id="projects"
      title="Featured Projects"
      subtitle="MY WORK"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
        className="mt-12 text-center"
      >
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Want to see more of my work?
        </p>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="https://github.com/23f3004174"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
        >
          View All Projects on GitHub
          <Github size={20} />
        </motion.a>
      </motion.div>
    </SectionWrapper>
  );
}
