import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const analyzeTranscript = async (transcript) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, { transcript });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.error || 'Failed to analyze transcript', { cause: error });
    }
    throw new Error('Network error. Ensure the backend server is running.', { cause: error });
  }
};
