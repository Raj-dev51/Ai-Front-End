import React, { useState } from "react";

export default function ResumePreviewCard({ resumeText, optimizedText }) {
  const [tab, setTab] = useState("optimized");

  const data = tab === "original" ? resumeText : optimizedText;

  return (
    <div className="card">
      <div className="flex-row">
        <h2 className="text-lg font-semibold">👀 Preview</h2>

        <div className="tabBox">
          <button
            onClick={() => setTab("original")}
            className={`tabBtn ${tab === "original" ? "activeTab" : ""}`}
          >
            Original
          </button>

          <button
            onClick={() => setTab("optimized")}
            className={`tabBtn ${tab === "optimized" ? "activeTab" : ""}`}
          >
            Optimized
          </button>
        </div>
      </div>

      <pre className="previewBox">
        {data || "No Data Available"}
      </pre>
    </div>
  );
}
