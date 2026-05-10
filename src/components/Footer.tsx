import { Code, Globe, Briefcase, BrainCircuit } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800/50 mt-12 py-8 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-blue-500" />
            <span className="font-semibold text-slate-300">NexusAI</span>
            <span className="text-slate-500 text-sm ml-2">© {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <span className="sr-only">Website</span>
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Briefcase className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
              <Code className="w-5 h-5" />
              <span className="text-sm font-medium">GitHub</span>
            </a>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
