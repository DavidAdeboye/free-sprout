import { useState } from "react";
import { generateResume } from "../utils/api";

export default function ResumeForm() {
  const [mode, setMode] = useState("resume");
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "upload-pdf" && pdfFile) {
        await handlePDFUpload();
      } else {
        const result = await generateResume(resume, job, mode);
        setOutput(result);
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePDFUpload = async () => {
    if (!pdfFile) return;

    const formData = new FormData();
    formData.append('pdf', pdfFile);

    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'}/ai/upload-pdf`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || "Failed to upload PDF");
    }

    const data = await res.json();
    setOutput(data.rawOutput);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setResume(file.name);
    } else {
      setError("Please select a valid PDF file");
    }
  };

  const getPlaceholderText = () => {
    switch (mode) {
      case "resume":
        return "Enter your resume summary...";
      case "coverletter":
        return "Enter your resume summary...";
      case "interview":
        return "Enter your resume and job description...";
      case "summary":
        return "Enter your full resume...";
      case "upload-pdf":
        return "Upload your resume PDF...";
      default:
        return "Enter your resume...";
    }
  };

  const getJobPlaceholderText = () => {
    switch (mode) {
      case "resume":
      case "coverletter":
      case "interview":
        return "Enter job description...";
      case "summary":
        return "Enter job description (optional)...";
      case "upload-pdf":
        return "Enter job description (optional)...";
      default:
        return "Enter job description...";
    }
  };

  const shouldShowJobField = mode !== "summary" && mode !== "upload-pdf";
  const shouldShowFileUpload = mode === "upload-pdf";
  const buttonText = loading
    ? "Processing..."
    : mode === "upload-pdf"
    ? "Upload & Analyze PDF"
    : `Generate ${mode === "resume" ? "Resume" : mode === "coverletter" ? "Cover Letter" : mode === "interview" ? "Questions" : "Summary"}`;

  return (
    <div className="glass-card max-w-2xl w-full p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-black mb-2">AI Career Assistant</h1>
        <p className="text-black/80">Transform your career with AI-powered tools</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Task Type
            </label>
            <select
              className="glass-button w-full px-4 py-3 text-black placeholder-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50"
              value={mode}
              onChange={(e) => {
                setMode(e.target.value);
                setPdfFile(null);
                setResume("");
                setError("");
              }}
            >
              <option value="resume" className="bg-gray-800">🎯 Improve Resume</option>
              <option value="coverletter" className="bg-gray-800">📝 Write Cover Letter</option>
              <option value="interview" className="bg-gray-800">❓ Generate Interview Questions</option>
              <option value="summary" className="bg-gray-800">📋 Summarize Resume</option>
              <option value="upload-pdf" className="bg-gray-800">📄 Upload PDF Resume</option>
            </select>
          </div>

          {shouldShowFileUpload ? (
            <div>
              <label className="block text-sm font-medium text-black mb-2">
                Upload PDF Resume
              </label>
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="glass-button w-full px-4 py-3 text-black placeholder-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-white/20 file:text-black hover:file:bg-white/30"
                required
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-black mb-2">
                Your Resume
              </label>
              <textarea
                className="glass-button w-full h-32 px-4 py-3 text-black placeholder-white/60 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder={getPlaceholderText()}
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                required
              />
            </div>
          )}

          {shouldShowJobField && (
            <div>
              <label className="block text-sm font-medium text-black mb-2">
                Job Description
              </label>
              <textarea
                className="glass-button w-full h-32 px-4 py-3 text-black placeholder-white/60 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder={getJobPlaceholderText()}
                value={job}
                onChange={(e) => setJob(e.target.value)}
                required={mode !== "summary"}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (mode === "upload-pdf" && !pdfFile)}
            className="glass-button w-full py-4 text-black font-semibold text-lg rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {buttonText}
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
          <p className="text-red-200">{error}</p>
        </div>
      )}

      {output && (
        <div className="mt-8">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-black">
                {mode === "resume" ? "Improved Resume" :
                 mode === "coverletter" ? "Cover Letter" :
                 mode === "interview" ? "Interview Questions" :
                 mode === "upload-pdf" ? "PDF Analysis" :
                 "Resume Summary"}
              </h2>
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="glass-button px-4 py-2 text-black text-sm rounded-lg hover:bg-white/30 transition-colors"
              >
                📋 Copy
              </button>
            </div>
            <div className="text-black/90 whitespace-pre-wrap max-h-96 overflow-y-auto">
              {output}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
