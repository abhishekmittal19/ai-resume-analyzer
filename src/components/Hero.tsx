import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="text-center pt-10 pb-6 px-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-blue-400 text-sm font-medium mb-8 border-blue-500/20"
      >
        <Sparkles className="w-4 h-4" />
        <span>Powered by Advanced GPT-4 AI</span>
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
      >
        AI Resume Analyzer & <br className="hidden md:block" />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400">
          Career Mentor
        </span>
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
      >
        Unlock your career potential. Get instant feedback, discover missing skills, and receive a personalized roadmap to land your dream job.
      </motion.p>
    </div>
  );
};

export default Hero;
