import React, { useMemo, useState } from "react";
import { uploadResumeAPI, optimizeResumeAPI, generatePDFAPI } from "../services/api";

import UploadResumeCard from "../components/UploadResume";
import JobDescriptionCard from "../components/JobDes";
import Button from "../components/Button";
import Loader from "../components/Loader";

import { useResumeContext } from "../context/ResumeContext";

// ✅ Premium Preview (Tabs + Copy)
function PremiumPreview({ resumeText, optimizedText }) {
  const [tab, setTab] = useState("optimized");

  const activeText = tab === "original" ? resumeText : optimizedText;

  const handleCopy = async () => {
    if (!optimizedText) return;
    await navigator.clipboard.writeText(optimizedText);
    alert("✅ Optimized resume copied!");
  };

  return (
    <div className="rounded-2xl border border-white/20 bg-white/70 backdrop-blur-xl shadow-xl">
      <div className="p-5 border-b border-black/5 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">👀 Preview</h2>
          <p className="text-sm text-gray-600 mt-1">
            Check resume before generating PDF.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-white shadow-sm border border-black/10 overflow-hidden">
          <button
            onClick={() => setTab("original")}
            className={`px-3 py-2 text-sm font-medium ${
              tab === "original"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Original
          </button>

          <button
            onClick={() => setTab("optimized")}
            className={`px-3 py-2 text-sm font-medium ${
              tab === "optimized"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Optimized
          </button>
        </div>
      </div>

      <div className="p-5">
        {!resumeText && (
          <div className="text-sm text-gray-600 bg-white rounded-xl border border-black/10 p-4">
            Upload a resume to see preview here ✅
          </div>
        )}

        {resumeText && !activeText && tab === "optimized" && (
          <div className="text-sm text-gray-600 bg-white rounded-xl border border-black/10 p-4">
            Click <b>Optimize Resume</b> to generate optimized content ✅
          </div>
        )}

        {activeText && (
          <>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                {tab === "original"
                  ? "Extracted Resume Text"
                  : "Optimized Resume Output"}
              </p>

              {tab === "optimized" && optimizedText && (
                <button
                  onClick={handleCopy}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800"
                >
                  📋 Copy
                </button>
              )}
            </div>

            <pre className="text-xs whitespace-pre-wrap max-h-[520px] overflow-auto rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100 p-4 shadow-inner">
              {activeText}
            </pre>
          </>
        )}
      </div>
    </div>
  );
}

// ✅ Alert component for status
function StatusAlert({ status, type }) {
  if (!status) return null;

  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-900",
    success: "border-green-200 bg-green-50 text-green-900",
    error: "border-red-200 bg-red-50 text-red-900"
  };

  return (
    <div
      className={`rounded-xl border px-4 py-3 text-sm ${
        styles[type || "info"]
      }`}
    >
      {status}
    </div>
  );
}

export default function Home() {
  // ✅ Context API state (Global)
  const {
    resumeId,
    setResumeId,
    resumeText,
    setResumeText,
    optimizedText,
    setOptimizedText,
    jdText,
    setJdText,
    loading,
    setLoading,
    status,
    setStatus
  } = useResumeContext();

  // ✅ Local state only for alert type (UI only)
  const [statusType, setStatusType] = useState("info");

  const stepStatus = useMemo(() => {
    return {
      upload: !!resumeId,
      jd: jdText.trim().length > 20,
      optimize: !!optimizedText
    };
  }, [resumeId, jdText, optimizedText]);

  // ✅ Upload Resume
  const handleUpload = async (file) => {
    try {
      setLoading(true);
      setStatusType("info");
      setStatus("Uploading resume...");

      const res = await uploadResumeAPI(file);

      setResumeId(res.data.resumeId);
      setResumeText(res.data.resumeText);
      setOptimizedText("");

      setStatusType("success");
      setStatus("✅ Resume uploaded & stored in MongoDB!");
    } catch (err) {
      setStatusType("error");
      setStatus("❌ Upload failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  // ✅ Optimize Resume
  const handleOptimize = async () => {
    if (!resumeId) return alert("Please upload resume first!");
    if (!jdText.trim()) return alert("Please paste Job Description first!");

    try {
      setLoading(true);
      setStatusType("info");
      setStatus("Optimizing resume with AI...");

      const res = await optimizeResumeAPI(resumeId, jdText);
      setOptimizedText(res.data.optimizedText);

      setStatusType("success");
      setStatus("✅ Resume optimized successfully!");
    } catch (err) {
      setStatusType("error");
      setStatus("❌ Optimize failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  // ✅ Download PDF
  const handleDownloadPDF = async () => {
    if (!resumeId) return alert("Please upload resume first!");
    if (!optimizedText) return alert("Please optimize resume first!");

    try {
      setLoading(true);
      setStatusType("info");
      setStatus("Generating PDF...");

      const res = await generatePDFAPI(resumeId);

      // ✅ open pdf in new tab
      window.open(res.data.pdfUrl, "_blank");

      setStatusType("success");
      setStatus("✅ PDF generated and opened in new tab!");
    } catch (err) {
      setStatusType("error");
      setStatus("❌ PDF failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-white to-[#ECFEFF]">
      {/* Top Header */}
      <div
        className="border-b border-white/30 bg-white/60 backdrop-blur-xl"
        style={{ backgroundColor: "#c9b2a6" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                AI Resume Architect
              </h1>
              <p className="text-gray-600 mt-1 max-w-2xl">
                Upload resume → Paste JD → Optimize for ATS → Download professional PDF.
              </p>
            </div>

            {/* Steps */}
            <div className="flex gap-2 flex-wrap">
              <div
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  stepStatus.upload
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-white border-gray-200 text-gray-600"
                }`}
              >
                1) Upload
              </div>

              <div
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  stepStatus.jd
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-white border-gray-200 text-gray-600"
                }`}
              >
                2) JD
              </div>

              <div
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  stepStatus.optimize
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-white border-gray-200 text-gray-600"
                }`}
              >
                3) Optimize
              </div>

              <div className="px-3 py-1.5 rounded-full text-xs font-semibold border bg-white border-gray-200 text-gray-600">
                4) PDF
              </div>
            </div>
          </div>

          {/* Status row */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex-1">
              <StatusAlert status={status} type={statusType} />
            </div>

            {loading && (
              <div className="hidden sm:flex">
                <Loader text="Working..." />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div
        className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-5 gap-6"
        style={{ backgroundColor: "#a895ac" }}
      >
        {/* Left panel */}
        <div className="lg:col-span-3 space-y-6">
          {/* Upload + JD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UploadResumeCard onUpload={handleUpload} loading={loading} />
            <JobDescriptionCard jdText={jdText} setJdText={setJdText} />
          </div>

          {/* Actions */}
          <div className="rounded-2xl border border-white/20 bg-white/70 backdrop-blur-xl shadow-xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Actions</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Optimize resume and export the final PDF.
                </p>
              </div>

              <div className="text-xs px-2 py-1 rounded-lg bg-gray-100 text-gray-700 border border-black/10">
                ATS Mode
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                variant="blue"
                onClick={handleOptimize}
                disabled={loading || !resumeId || !jdText.trim()}
              >
                Optimize Resume
              </Button>

              <Button
                variant="green"
                onClick={handleDownloadPDF}
                disabled={loading || !optimizedText}
              >
                Download PDF
              </Button>
            </div>

            <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-900">
                💡 Tips for best results
              </p>
              <ul className="text-sm text-blue-800 mt-2 list-disc pl-5 space-y-1">
                <li>Paste JD with responsibilities, skills, tools, and keywords.</li>
                <li>Use clear PDF (not scanned image PDF).</li>
                <li>After optimization, check preview before downloading PDF.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="lg:col-span-2">
          <div className="sticky top-6">
            <PremiumPreview resumeText={resumeText} optimizedText={optimizedText} />
          </div>
        </div>
      </div>
    </div>
  );
}
