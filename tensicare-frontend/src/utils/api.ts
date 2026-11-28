import axios, { AxiosInstance } from 'axios';
import { ChatbotResponse, KnowledgeBaseStats, ApiResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Health check server
 */
export const checkHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Failed to connect to backend server');
  }
};

/**
 * Tanya chatbot dengan RAG
 */
export const askChatbot = async (
  message: string,
  conversationHistory: Array<{ role: string; content: string }> = []
): Promise<ChatbotResponse> => {
  try {
    const response = await apiClient.post<ApiResponse<ChatbotResponse>>('/api/chatbot/ask', {
      message,
      conversationHistory,
    });

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to get response from chatbot');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || error.message);
    }
    throw error;
  }
};

/**
 * Get knowledge base statistics
 */
export const getKnowledgeBaseStats = async (): Promise<KnowledgeBaseStats> => {
  try {
    const response = await apiClient.get<ApiResponse<KnowledgeBaseStats>>(
      '/api/chatbot/knowledge-base/stats'
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to fetch knowledge base stats');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || error.message);
    }
    throw error;
  }
};

/**
 * Get health tips
 */
export const getHealthTips = async (category: 'diet' | 'exercise' | 'medication' | 'lifestyle') => {
  try {
    const response = await apiClient.get<ApiResponse<{ category: string; tips: string }>>(
      `/api/chatbot/tips/${category}`
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to fetch health tips');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || error.message);
    }
    throw error;
  }
};

/**
 * Get all documents in knowledge base
 */
export const getKnowledgeBaseDocuments = async () => {
  try {
    const response = await apiClient.get<
      ApiResponse<{
        count: number;
        documents: Array<{
          id: string;
          title: string;
          source: string;
          pages?: number;
          contentLength: number;
        }>;
      }>
    >('/api/chatbot/knowledge-base/documents');

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to fetch documents');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || error.message);
    }
    throw error;
  }
};

/**
 * Reload knowledge base
 */
export const reloadKnowledgeBase = async () => {
  try {
    const response = await apiClient.post<ApiResponse<KnowledgeBaseStats>>(
      '/api/chatbot/knowledge-base/reload'
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to reload knowledge base');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || error.message);
    }
    throw error;
  }
};

export default apiClient;
