import React from "react";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <div className="h-4 w-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
      {text}
    </div>
  );
}
