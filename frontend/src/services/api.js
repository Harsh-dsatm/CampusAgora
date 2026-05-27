import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const uploadResume = (formData) => API.post('/resume/upload', formData);
export const generateQuestions = (profile) => API.post('/questions/generate', { profile });
export const evaluateAnswer = (data) => API.post('/evaluation/evaluate', data);
export const generateFeedback = (data) => API.post('/feedback/generate', data);
export const sendChatMessage = (message) => API.post('/chat', { message });