import axios, { AxiosInstance } from 'axios';
import { ChatbotResponse, KnowledgeBaseStats, ApiResponse } from '../types';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface BackendHealthResult {
  connected: boolean;
  status: 'online' | 'offline';
  message: string;
  endpoint?: string;
  knowledgeBase?: {
    initialized?: boolean;
    documentCount?: number;
  };
}

const ensureBackendConfigured = (): string => {
  if (!API_BASE_URL) {
    throw new Error(
      'Server backend TensiCare belum dikonfigurasi (VITE_API_URL belum diisi).'
    );
  }
  return API_BASE_URL;
};

/**
 * Check real backend health without faking standalone/offline status as OK
 */
export const getBackendHealth = async (): Promise<BackendHealthResult> => {
  if (!API_BASE_URL) {
    return {
      connected: false,
      status: 'offline',
      message:
        'Backend API belum terhubung karena variabel lingkungan VITE_API_URL belum dikonfigurasi.',
    };
  }

  try {
    const response = await apiClient.get('/health', { timeout: 5000 });
    const contentType = String(response.headers['content-type'] || '');

    if (!contentType.includes('application/json') || typeof response.data !== 'object' || response.data === null) {
      return {
        connected: false,
        status: 'offline',
        endpoint: API_BASE_URL,
        message: 'Endpoint /health tidak mengembalikan respons JSON yang valid.',
      };
    }

    const data = response.data as Record<string, unknown>;
    const isHealthy = data.status === 'ok' || data.success === true;

    if (!isHealthy) {
      return {
        connected: false,
        status: 'offline',
        endpoint: API_BASE_URL,
        message: 'Server backend merespons namun melaporkan status tidak siap.',
      };
    }

    const kb =
      typeof data.knowledgeBase === 'object' && data.knowledgeBase !== null
        ? (data.knowledgeBase as { initialized?: boolean; documentCount?: number })
        : undefined;

    return {
      connected: true,
      status: 'online',
      endpoint: API_BASE_URL,
      message: 'Terhubung ke server backend TensiCare.',
      knowledgeBase: kb,
    };
  } catch (error) {
    const msg = axios.isAxiosError(error)
      ? error.response?.data?.error || error.message
      : 'Gagal menghubungi server backend';

    return {
      connected: false,
      status: 'offline',
      endpoint: API_BASE_URL,
      message: `Tidak dapat terhubung ke backend (${msg}).`,
    };
  }
};

/**
 * Health check helper that throws when backend is unreachable
 */
export const checkHealth = async () => {
  const result = await getBackendHealth();
  if (!result.connected) {
    throw new Error(result.message);
  }
  return result;
};

/**
 * Tanya chatbot dengan RAG (hanya menggunakan endpoint backend nyata, tanpa fallback hardcoded)
 */
export const askChatbot = async (
  message: string,
  conversationHistory: Array<{ role: string; content: string }> = []
): Promise<ChatbotResponse> => {
  ensureBackendConfigured();

  const trimmed = message.trim();
  if (!trimmed) {
    throw new Error('Pertanyaan tidak boleh kosong.');
  }

  if (trimmed.length > 1000) {
    throw new Error('Pertanyaan terlalu panjang (maksimal 1000 karakter).');
  }

  try {
    const response = await apiClient.post<ApiResponse<ChatbotResponse>>('/api/chatbot/ask', {
      message: trimmed,
      conversationHistory,
    });

    if (response.data?.success && response.data.data?.answer) {
      return {
        answer: response.data.data.answer,
        sources: Array.isArray(response.data.data.sources) ? response.data.data.sources : [],
        metadata: response.data.data.metadata || { documentsUsed: 0 },
      };
    }

    throw new Error(response.data?.error || 'Respons chatbot tidak valid dari server.');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const serverMsg = error.response?.data?.error || error.response?.data?.message;
      throw new Error(
        serverMsg || 'Layanan Chatbot AI tidak dapat dijangkau saat ini. Pastikan backend aktif.'
      );
    }
    throw error instanceof Error
      ? error
      : new Error('Terjadi kesalahan saat menghubungi layanan Chatbot AI.');
  }
};

/**
 * Get knowledge base statistics
 */
export const getKnowledgeBaseStats = async (): Promise<KnowledgeBaseStats> => {
  ensureBackendConfigured();

  try {
    const response = await apiClient.get<ApiResponse<KnowledgeBaseStats>>(
      '/api/chatbot/knowledge-base/stats'
    );

    if (response.data?.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data?.error || 'Gagal memuat statistik knowledge base.');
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
  ensureBackendConfigured();

  try {
    const response = await apiClient.get<ApiResponse<{ category: string; tips: string }>>(
      `/api/chatbot/tips/${category}`
    );

    if (response.data?.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data?.error || 'Gagal memuat tips kesehatan.');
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
  ensureBackendConfigured();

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

    if (response.data?.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data?.error || 'Gagal memuat daftar dokumen.');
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
  ensureBackendConfigured();

  try {
    const response = await apiClient.post<ApiResponse<KnowledgeBaseStats>>(
      '/api/chatbot/knowledge-base/reload'
    );

    if (response.data?.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data?.error || 'Gagal memuat ulang knowledge base.');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || error.message);
    }
    throw error;
  }
};

export const isBackendConfigured = (): boolean => Boolean(API_BASE_URL);

export default apiClient;
