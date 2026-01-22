import React, { useMemo } from "react";

export default function JobDescriptionCard({ jdText, setJdText }) {
  const count = useMemo(() => jdText.trim().length, [jdText]);

  return (
    <div className="rounded-2xl border border-white/20 bg-white/70 backdrop-blur-xl shadow-xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">🧾 Job Description</h2>
          <p className="text-sm text-gray-600 mt-1">
            Paste JD to match skills + keywords automatically.
          </p>
        </div>

        <div className="text-xs px-2 py-1 rounded-lg bg-gray-100 text-gray-700 border border-black/10">
          {count} chars
        </div>
      </div>

      <textarea
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        placeholder="Paste job description here..."
        className="mt-4 w-full min-h-[220px] rounded-xl border border-black/10 bg-white p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}



















// import React from "react";

// export default function JobDescriptionCard({ jdText, setJdText }) {
//   return (
//     <div className="bg-white p-4 rounded-xl shadow">
//       <h2 className="text-lg font-semibold">🧾 Job Description</h2>
//       <p className="text-sm text-gray-500">Paste JD to match keywords + rewrite bullets</p>

//       <textarea
//         value={jdText}
//         onChange={(e) => setJdText(e.target.value)}
//         placeholder="Paste Job Description here..."
//         className="w-full mt-3 border rounded-lg p-3 min-h-[180px]"
//       />
//     </div>
//   );
// }
