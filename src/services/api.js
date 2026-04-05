// API service for communicating with the Flask backend
// File: src/services/api.js

import axios from 'axios';

// Configure API base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 300000, // 5 minutes timeout for file processing
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error handling interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    if (error.response) {
      // Server responded with error status
      throw new Error(error.response.data.error || 'An error occurred');
    } else if (error.request) {
      // Request made but no response
      throw new Error('No response from server. Make sure the backend is running.');
    } else {
      // Error in request setup
      throw new Error(error.message);
    }
  }
);

/**
 * Check if the backend is running
 * @returns {Promise<Object>} Health check response
 */
export const healthCheck = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

/**
 * Upload a file and highlight important sentences
 * @param {File} file - The document file (PDF or DOCX)
 * @returns {Promise<Object>} Highlighted text and MCQs
 */
export const highlightText = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post('/highlight-text', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log(`Upload progress: ${percentCompleted}%`);
      },
    });

    return response.data;
  } catch (error) {
    console.error('Highlight text error:', error);
    throw error;
  }
};

/**
 * Generate MCQs from a document
 * @param {File} file - The document file (PDF or DOCX)
 * @param {number} numQuestions - Number of MCQs to generate
 * @returns {Promise<Object>} Generated MCQs
 */
export const generateMCQs = async (file, numQuestions) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('num_questions', numQuestions);

    const response = await apiClient.post('/generate-mcqs', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log(`Upload progress: ${percentCompleted}%`);
      },
    });

    return response.data;
  } catch (error) {
    console.error('Generate MCQs error:', error);
    throw error;
  }
};

/**
 * Download a file from a given path
 * @param {string} filePath - Server path to the file
 * @param {string} fileName - Name for the downloaded file
 */
export const downloadFile = async (filePath, fileName) => {
  try {
    const response = await apiClient.get(filePath, {
      responseType: 'blob',
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.parentElement.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Download error:', error);
    throw error;
  }
};

export default apiClient;
