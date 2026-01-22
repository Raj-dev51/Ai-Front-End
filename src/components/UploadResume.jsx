import React, { useState } from "react";
import Button from "../components/Button";

export default function UploadResumeCard({ onUpload, loading }) {
  const [file, setFile] = useState(null);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-lg font-semibold">📄 Upload Resume</h2>
      <p className="text-sm text-gray-500">Supported: PDF / DOCX (max 10MB)</p>

      <input
        type="file"
        accept=".pdf,.docx"
        className="mt-3 w-full"
        onChange={(e) => setFile(e.target.files[0])}
      />

        {file && (
        <p className="text-xs muted mt-2">
          Selected: <b>{file.name}</b>
        </p>
      )}

      <div className="mt-3">
        <Button variant="dark" disabled={!file || loading} onClick={() => onUpload(file)}>
          {loading ? "Uploading..." : "Upload Resume"}
        </Button>
      </div>
    </div>
  );
}
