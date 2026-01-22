import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_BASE_URL;

export const uploadResumeAPI = async (file) => {
  const formData = new FormData();
  formData.append("resume", file);

  return axios.post(`${BASE_URL}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};

export const optimizeResumeAPI = async (resumeId, jdText) => {
  return axios.post(`${BASE_URL}/optimize`, { resumeId, jdText });
};

// ✅ UPDATED: Now backend returns pdfUrl
export const generatePDFAPI = async (resumeId) => {
  return axios.post(`${BASE_URL}/generate-pdf`, { resumeId });
};
