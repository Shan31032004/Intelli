import { useState } from "react";
import axios from "axios";
import { Upload, FileText, X, Loader2 } from "lucide-react";

function Resume() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [ats, setats] = useState("");
  const [showats, setShowats] = useState(false);

  function handleFileChange(e) {
    setFile(e.target.files[0]);
  }

  function removeFile() {
    setFile(null);
  }

  async function uploadFile() {
    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/resume/send",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log(response.data);
      setResumeText(response.data.response);
      setShowPopup(true);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  async function CheckAts() {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/resume/ats",
        {
          resumeText: resumeText,
          action: "ATS_SCORE",
        },
      );

      console.log(response.data.response);

      setats(response.data.response);

      setShowPopup(false);
      setShowats(true);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="pt-24 pb-16 min-h-screen bg-zinc-950 text-white overflow-y-auto">
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100]">
          <div className="bg-zinc-900 border border-zinc-800 px-8 py-6 rounded-2xl flex items-center gap-3">
            <Loader2 className="animate-spin text-cyan-400" size={24} />
            <span className="text-lg font-medium">Processing...</span>
          </div>
        </div>
      )}
      {showats && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">ATS Score</h2>

              <button
                onClick={() => setShowats(false)}
                className="w-10 h-10 rounded-full hover:bg-zinc-800 flex items-center justify-center"
              >
                <X />
              </button>
            </div>

            {/* Score Card */}
            <div className="bg-zinc-800 rounded-2xl p-8 text-center">
              <h3 className="text-zinc-400 mb-3">Your Resume ATS Score</h3>

              <h1 className="text-6xl font-bold text-cyan-400">{ats}%</h1>
            </div>
          </div>
        </div>
      )}

      {/* Resume Actions Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-8 animate-in fade-in zoom-in duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">Resume Uploaded</h2>

                <p className="text-zinc-400 mt-1">
                  What would you like AI to do with your resume?
                </p>
              </div>

              <button
                onClick={() => setShowPopup(false)}
                className="w-10 h-10 rounded-full hover:bg-zinc-800 flex items-center justify-center"
              >
                <X />
              </button>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="bg-zinc-800 hover:bg-cyan-400 hover:text-black transition-all rounded-2xl p-5 text-left">
                <h3 className="font-semibold text-lg mb-1">Analyze Resume</h3>

                <p className="text-sm text-zinc-400 hover:text-black">
                  AI will analyze skills, projects and experience
                </p>
              </button>

              <button
                onClick={CheckAts}
                className="bg-zinc-800 hover:bg-cyan-400 hover:text-black transition-all rounded-2xl p-5 text-left"
              >
                <h3 className="font-semibold text-lg mb-1">ATS Score</h3>

                <p className="text-sm text-zinc-400 hover:text-black">
                  Check resume ATS compatibility score
                </p>
              </button>

              <button className="bg-zinc-800 hover:bg-cyan-400 hover:text-black transition-all rounded-2xl p-5 text-left">
                <h3 className="font-semibold text-lg mb-1">Ask Questions</h3>

                <p className="text-sm text-zinc-400 hover:text-black">
                  Generate interview questions from resume
                </p>
              </button>

              <button className="bg-zinc-800 hover:bg-cyan-400 hover:text-black transition-all rounded-2xl p-5 text-left">
                <h3 className="font-semibold text-lg mb-1">
                  Skill Gap Analysis
                </h3>

                <p className="text-sm text-zinc-400 hover:text-black">
                  Discover missing skills and improvements
                </p>
              </button>

              <button className="bg-zinc-800 hover:bg-cyan-400 hover:text-black transition-all rounded-2xl p-5 text-left md:col-span-2">
                <h3 className="font-semibold text-lg mb-1">Resume Summary</h3>

                <p className="text-sm text-zinc-400 hover:text-black">
                  Get complete AI generated professional summary
                </p>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto px-4">
        {/* Main Card */}
        <div className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">
              Upload Resume
            </h1>

            <p className="text-zinc-400 text-sm md:text-base">
              Upload your resume and let AI analyze your skills, projects and
              interview readiness.
            </p>
          </div>

          {/* Upload Area */}
          <label className="group border-2 border-dashed border-zinc-700 hover:border-cyan-400 transition-all duration-300 rounded-3xl p-10 md:p-14 flex flex-col items-center justify-center cursor-pointer bg-zinc-950/40 hover:bg-zinc-900">
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />

            {/* Upload Icon */}
            <div className="w-24 h-24 rounded-full bg-zinc-800 group-hover:bg-cyan-500/20 transition-all duration-300 flex items-center justify-center mb-6">
              <Upload
                size={40}
                className="text-zinc-300 group-hover:text-cyan-400"
              />
            </div>

            <h2 className="text-2xl font-semibold mb-2">Choose Resume File</h2>

            <p className="text-zinc-400 text-center text-sm">
              Drag & drop or click to upload <br />
              PDF, DOC, DOCX supported
            </p>
          </label>

          {/* File Preview */}
          {file && (
            <div className="mt-6 bg-zinc-800/80 border border-zinc-700 rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 overflow-hidden">
                <div className="w-14 h-14 rounded-2xl bg-zinc-700 flex items-center justify-center shrink-0">
                  <FileText className="text-cyan-400" />
                </div>

                <div className="overflow-hidden">
                  <h3 className="font-medium truncate">{file.name}</h3>

                  <p className="text-sm text-zinc-400">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>

              {/* Remove */}
              <button
                onClick={removeFile}
                className="w-10 h-10 rounded-full hover:bg-zinc-700 flex items-center justify-center transition shrink-0"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Upload Button */}
          <button
            onClick={uploadFile}
            disabled={!file || loading}
            className="w-full mt-6 bg-cyan-400 hover:bg-cyan-300 text-black font-semibold py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Uploading Resume...
              </>
            ) : (
              "Upload Resume"
            )}
          </button>
        </div>
      </div>
    </main>
  );
}

export default Resume;
