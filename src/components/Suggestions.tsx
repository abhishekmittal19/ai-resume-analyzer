
import { motion } from 'framer-motion';
import { MessageSquare, LayoutTemplate, Briefcase, TrendingUp } from 'lucide-react';

const Suggestions = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const suggestions = [
    {
      icon: <MessageSquare className="w-6 h-6 text-pink-400" />,
      title: "Format & Structure",
      desc: "Your current layout is a bit dense. Consider increasing line spacing and using standard bullet points to improve readability for ATS systems.",
      color: "from-pink-500/20 to-rose-500/5",
      border: "hover:border-pink-500/50"
    },
    {
      icon: <LayoutTemplate className="w-6 h-6 text-blue-400" />,
      title: "Summary Section",
      desc: "Your summary is missing. Add a 2-3 sentence professional summary highlighting your 5 years of frontend experience and key achievements.",
      color: "from-blue-500/20 to-cyan-500/5",
      border: "hover:border-blue-500/50"
    },
    {
      icon: <Briefcase className="w-6 h-6 text-purple-400" />,
      title: "Project Links",
      desc: "Include links to live demos or GitHub repositories for the projects listed to provide tangible proof of your skills.",
      color: "from-purple-500/20 to-indigo-500/5",
      border: "hover:border-purple-500/50"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-green-400" />,
      title: "Impact Metrics",
      desc: "Great job including numbers in your latest role. Try to apply this to previous roles as well to show consistent value delivery.",
      color: "from-green-500/20 to-emerald-500/5",
      border: "hover:border-green-500/50"
    }
  ];

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {suggestions.map((suggestion, index) => (
        <motion.div 
          key={index}
          variants={item}
          className={`glass-card p-6 rounded-2xl border border-slate-700 transition-all duration-300 ${suggestion.border} cursor-pointer group relative overflow-hidden`}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${suggestion.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-2 bg-slate-800 rounded-lg group-hover:scale-110 transition-transform duration-300">
                {suggestion.icon}
              </div>
              <h4 className="text-lg font-medium text-slate-100">{suggestion.title}</h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {suggestion.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Suggestions;
