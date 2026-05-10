import { motion } from 'framer-motion';
import {
  Target,
  CheckCircle2,
  AlertCircle,
  BookOpen,
} from 'lucide-react';

const ResultsDashboard = ({ data }: any) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-6 md:col-span-1 flex flex-col items-center justify-center text-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />

        <h3 className="text-slate-400 font-medium mb-4">
          Resume Score
        </h3>

        <div className="relative w-32 h-32 flex items-center justify-center mb-4">
          <svg
            className="w-full h-full transform -rotate-90"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#1e293b"
              strokeWidth="8"
            />

            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="8"
              strokeDasharray="283"
              strokeDashoffset={
                283 - (283 * (data?.resume_score || 0)) / 100
              }
              strokeLinecap="round"
            />

            <defs>
              <linearGradient
                id="gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-white">
              {data?.resume_score}
            </span>

            <span className="text-xs text-slate-400">
              /100
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-300">
          AI-powered resume analysis completed successfully.
        </p>
      </motion.div>

      {/* Skills Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-2xl p-6 md:col-span-2 flex flex-col justify-between"
      >

        {/* Skills */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4 text-white">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            Detected Skills
          </h3>

          <div className="flex flex-wrap gap-2">
            {data?.skills?.map(
              (skill: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-sm text-green-300"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>

        {/* Missing Skills */}
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4 text-white">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            Missing Skills
          </h3>

          <div className="flex flex-wrap gap-2">
            {data?.missing_skills?.map(
              (skill: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-sm text-amber-300"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>
      </motion.div>

      {/* Career Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-2xl p-6 md:col-span-3"
      >
        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-white">
          <Target className="w-6 h-6 text-blue-400" />
          Career Suggestions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Career Suggestions */}
          {data?.career_suggestions?.map(
            (item: string, index: number) => (
              <div
                key={index}
                className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/50"
              >
                <BookOpen className="w-8 h-8 text-purple-400 mb-3" />

                <h4 className="font-semibold text-white mb-2">
                  Suggestion
                </h4>

                <p className="text-sm text-slate-400">
                  {item}
                </p>
              </div>
            )
          )}

          {/* Recommended Projects */}
          {data?.projects?.map(
            (project: string, index: number) => (
              <div
                key={index}
                className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/50"
              >
                <BookOpen className="w-8 h-8 text-blue-400 mb-3" />

                <h4 className="font-semibold text-white mb-2">
                  Recommended Project
                </h4>

                <p className="text-sm text-slate-400">
                  {project}
                </p>
              </div>
            )
          )}

        </div>
      </motion.div>

      {/* Resume Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-6 md:col-span-3"
      >
        <h3 className="text-xl font-semibold mb-6 text-white">
          Resume Improvement Tips
        </h3>

        <ul className="space-y-4">
          {data?.resume_tips?.map(
            (tip: string, index: number) => (
              <li
                key={index}
                className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 text-slate-300"
              >
                • {tip}
              </li>
            )
          )}
        </ul>
      </motion.div>

    </div>
  );
};

export default ResultsDashboard;