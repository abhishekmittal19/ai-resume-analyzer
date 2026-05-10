import { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface UploadCardProps {
  onUpload: (file: File) => void;
  isAnalyzing: boolean;
}

const UploadCard: React.FC<UploadCardProps> = ({ onUpload, isAnalyzing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        className={`relative glass-card rounded-3xl p-8 md:p-12 text-center border-2 border-dashed transition-all duration-300 ${dragActive ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 hover:border-slate-500'
          }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          onChange={handleChange}
          accept=".pdf,.doc,.docx, .txt"
          disabled={isAnalyzing}
        />

        <div className="flex flex-col items-center justify-center space-y-4">
          {isAnalyzing ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="p-4 bg-blue-500/20 rounded-full"
            >
              <Loader2 className="w-10 h-10 text-blue-400" />
            </motion.div>
          ) : file ? (
            <div className="p-4 bg-green-500/20 rounded-full">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
          ) : (
            <div className="p-4 bg-slate-800/50 rounded-full">
              <UploadCloud className="w-10 h-10 text-blue-400" />
            </div>
          )}

          <div className="space-y-2">
            {isAnalyzing ? (
              <>
                <h3 className="text-2xl font-bold text-white animate-pulse">
                  AI is analyzing your resume...
                </h3>

                <p className="text-sm text-slate-400 mt-2">
                  Parsing skills, checking ATS score, and generating career insights.
                </p>

                <div className="w-full bg-slate-800 rounded-full h-2 mt-6 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full w-full animate-pulse" />
                </div>
              </>
            ) : file ? (
              <>
                <h3 className="text-xl font-semibold text-white">{file.name}</h3>
                <p className="text-sm text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-white">Upload your resume</h3>
                <p className="text-sm text-slate-400">Drag & drop or click to browse</p>
              </>
            )}
          </div>

          {!file && !isAnalyzing && (
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-4">
              <FileText className="w-4 h-4" />
              <span>Supports PDF, DOCX (Max 5MB)</span>
            </div>
          )}
        </div>
      </motion.div>

      {file && !isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex justify-center"
        >
          <button
            onClick={() => {
              if (file) {
                onUpload(file);
              }
            }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-full font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Analyze Resume
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default UploadCard;
