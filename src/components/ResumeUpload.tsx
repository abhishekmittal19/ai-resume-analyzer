import { useState } from "react";

function ResumeUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);

      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      
      <h1 className="text-4xl font-bold mb-8">
        AI Resume Analyzer
      </h1>

      <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md shadow-lg">
        
        <input
          type="file"
          onChange={handleFileChange}
          className="mb-4"
        />

        <button
          onClick={handleUpload}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all py-3 rounded-xl"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

      </div>

      {result && (
        <div className="mt-10 bg-zinc-900 p-6 rounded-2xl max-w-2xl w-full">
          
          <h2 className="text-2xl font-bold mb-4">
            Analysis Result
          </h2>

          <p className="mb-4">
            <strong>Summary:</strong> {result.summary}
          </p>

          <div className="mb-4">
            <strong>Skills:</strong>
            <ul className="list-disc ml-6">
              {result.skills.map((skill: string, index: number) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Suggestions:</strong>
            <ul className="list-disc ml-6">
              {result.suggestions.map(
                (item: string, index: number) => (
                  <li key={index}>{item}</li>
                )
              )}
            </ul>
          </div>

        </div>
      )}
    </div>
  );
}

export default ResumeUpload;