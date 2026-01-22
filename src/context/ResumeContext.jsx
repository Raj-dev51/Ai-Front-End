import { createContext, useContext, useState } from "react";
const ResumeContext = createContext(null);

export const ResumeProvider = ({ children }) => {
  const [resumeId, setResumeId] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [optimizedText, setOptimizedText] = useState("");
  const [jdText, setJdText] = useState("");

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const value = {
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
  };

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
};

export const useResumeContext = () => {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResumeContext must be used inside ResumeProvider");
  return ctx;
};
