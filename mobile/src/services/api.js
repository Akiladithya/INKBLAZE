import axios from 'axios';

// Configure API base URL
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';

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
      throw new Error('No response from server. Make sure the backend is running on ' + API_BASE_URL);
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
 * @param {Object} file - The document file object with uri, name, and type
 * @param {Function} onProgress - Progress callback function
 * @returns {Promise<Object>} Highlighted text and MCQs
 */
export const highlightText = async (file, onProgress) => {
  try {
    const formData = new FormData();
    
    // Handle Expo file object
    const fileObject = {
      uri: file.uri,
      type: file.mimeType || 'application/octet-stream',
      name: file.name || `file.${file.uri.split('.').pop()}`,
    };
    
    formData.append('file', fileObject);

    const response = await apiClient.post('/highlight-text', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress && onProgress(percentCompleted);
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
 * @param {Object} file - The document file object with uri, name, and type
 * @param {number} numQuestions - Number of MCQs to generate
 * @param {Function} onProgress - Progress callback function
 * @returns {Promise<Object>} Generated MCQs
 */
export const generateMCQs = async (file, numQuestions, onProgress) => {
  try {
    const formData = new FormData();
    
    // Handle Expo file object
    const fileObject = {
      uri: file.uri,
      type: file.mimeType || 'application/octet-stream',
      name: file.name || `file.${file.uri.split('.').pop()}`,
    };
    
    formData.append('file', fileObject);
    formData.append('num_questions', String(numQuestions));

    const response = await apiClient.post('/generate-mcqs', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress && onProgress(percentCompleted);
      },
    });

    return response.data;
  } catch (error) {
    console.error('Generate MCQs error:', error);
    throw error;
  }
};

export default apiClient;
