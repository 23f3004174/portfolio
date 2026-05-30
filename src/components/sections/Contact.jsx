import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, FileText, ArrowRight } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import Button from '../common/Button';

export default function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'aditri.mandal2402@gmail.com',
      href: 'mailto:aditri.mandal2402@gmail.com',
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@aditri-mandal',
      href: 'https://github.com/23f3004174',
      color: 'from-gray-700 to-slate-500',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Aditri Mandal',
      href: 'https://www.linkedin.com/in/aditri-m-074703361/',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: FileText,
      label: 'Resume',
      value: 'Download CV',
      href: 'https://drive.google.com/file/d/1rwsT3GM8U2kR6lmCIon4Y-h3UWtB7Qe-/view?usp=sharing',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <SectionWrapper
      id="contact"
      title="Let's Connect"
      subtitle="GET IN TOUCH"
    >
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left Section */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Let's build something amazing together
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              I'm always open to exploring new opportunities, collaborating on exciting projects, and connecting with like-minded individuals in the data science and ML community.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Whether you have a question, want to collaborate, or just say hello, feel free to reach out. I'll do my best to get back to you as soon as possible!
            </p>
          </div>

          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="pt-4"
          >
            
          </motion.div>
        </motion.div>

        {/* Right Section - Contact Methods */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 gap-4"
        >
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <motion.a
                key={index}
                href={method.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="glass rounded-2xl p-4 sm:p-6 h-full hover:bg-white/15 dark:hover:bg-slate-800/50 transition-all duration-300">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center mb-3 group-hover:shadow-lg transition-all`}>
                    <IconComponent size={20} className="text-white sm:w-6 sm:h-6" />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    {method.label}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white line-clamp-2">
                    {method.value}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>

      {/* CTA Banner */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.4, duration: 0.8 }}
  viewport={{ once: true, margin: '-100px' }}
  className="mt-12 glass rounded-2xl p-8 sm:p-12 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 text-center"
>
  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
    Let's Connect
  </h3>

  <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
    Interested in data science, machine learning, analytics, research, or collaboration opportunities? 
    Feel free to reach out. I'm always happy to connect with fellow learners, recruiters, researchers, 
    and professionals working on impactful projects.
  </p>

  <div className="flex flex-col sm:flex-row justify-center gap-4">
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href="https://mail.google.com/mail/?view=cm&fs=1&to=aditri.mandal2402@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
    >
      <Mail size={20} />
      Send Email
    </motion.a>

    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href="https://www.linkedin.com/in/aditri-m-074703361/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
    >
      <Linkedin size={20} />
      Connect on LinkedIn
    </motion.a>
  </div>
</motion.div>

    </SectionWrapper>
  );
}
