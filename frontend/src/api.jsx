import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000';  

// Send an image to Flask and get AI analysis results back
export const analyzeImage = async (imageFile, userId = 1) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('user_id', userId);

  const response = await axios.post(`${API_BASE}/analyze`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

// Get scan history for a user
export const getHistory = async (userId = 1) => {
  const response = await axios.get(`${API_BASE}/history/${userId}`);
  return response.data.scans;
};

// Get results for one specific scan
export const getScanResults = async (scanId) => {
  const response = await axios.get(`${API_BASE}/scan/${scanId}`);
  return response.data.results;
};

export const deleteScan = async (scanId) => {

  const response = await fetch(
    `http://localhost:8000/delete-scan/${scanId}`,
    {
      method: "DELETE",
    }
  );

  return response.json();
};

export const deleteAllScans = async () => {

  const response = await fetch(
    "http://localhost:8000/delete-all-scans",
    {
      method: "DELETE"
    }
  );

  return response.json();
};