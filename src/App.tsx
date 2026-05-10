import { useState } from 'react';
import { motion } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadCard from './components/UploadCard';
import ResultsDashboard from './components/ResultsDashboard';
import Suggestions from './components/Suggestions';
import Footer from './components/Footer';

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [error, setError] = useState("");

  // Upload Handler
  const handleUpload = async (file: File) => {

    try {
      setError("");
      setIsAnalyzing(true);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://ai-resume-analyzer-vpkj.onrender.com/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      // Handle API error
      if (data.analysis?.includes("AI Error")) {
        setError(data.analysis);
        return;
      }

      setAnalysisResult(data);
      setShowResults(true);

    } catch (error) {

      console.error(error);

      setError(
        "Something went wrong while analyzing the resume."
      );

    } finally {

      setIsAnalyzing(false);

    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">

      <Navbar />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col items-center">

        {/* Empty State */}
        {!showResults && !isAnalyzing && (
          <div className="mb-6 text-center text-slate-500">
            Upload your resume to get AI-powered career insights.
          </div>
        )}

        {/* Upload Section */}
        {!showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-4xl"
          >

            <Hero />

            <div className="mt-12">
              <UploadCard
                onUpload={handleUpload}
                isAnalyzing={isAnalyzing}
              />
            </div>

            {/* Error Card */}
            {error && (
              <div className="mt-6 bg-red-500/10 border border-red-500/20 text-red-300 p-4 rounded-xl">
                {error}
              </div>
            )}

          </motion.div>
        )}

        {/* Results Section */}
        {showResults && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >

            <div className="mb-8 flex justify-between items-end flex-wrap gap-4">

              <div>
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                  Analysis Complete
                </h2>

                <p className="text-slate-400 mt-2">
                  Here are your personalized AI career insights.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowResults(false);
                  setAnalysisResult(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors text-sm"
              >
                Analyze Another Resume
              </button>

            </div>

            {/* Dashboard */}
            <ResultsDashboard data={analysisResult} />

            {/* Suggestions */}
            <div className="mt-12">

              <h3 className="text-2xl font-semibold mb-6">
                AI Career Mentor Suggestions
              </h3>

              <Suggestions />

            </div>

          </motion.div>
        )}

      </main>

      <Footer />

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px]" />

        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px]" />

      </div>

    </div>
  );
}

export default App;