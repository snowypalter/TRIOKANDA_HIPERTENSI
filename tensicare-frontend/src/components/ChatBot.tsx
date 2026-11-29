import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  AlertCircle,
  BookMarked,
  Info,
  RefreshCw,
  Send,
  UserCheck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { askChatbot, getBackendHealth, BackendHealthResult } from '../utils/api';
import { ChatMessage } from '../types';
import ServiceStatus from './ui/ServiceStatus';
import { ChatbotMedicalIllustration } from './brand/MedicalIllustrations';
import { ChatbotMascotAvatar } from './brand/InclusiveCharacters';

interface ChatBotProps {
  respondentCode: string;
  onMessagesUpdate?: (messages: ChatMessage[], log: string) => void;
  disabled?: boolean;
  className?: string;
}

const SUGGESTED_QUESTIONS = [
  'Kapan waktu terbaik minum obat diuretik seperti HCT?',
  'Mengapa obat golongan ACE Inhibitor dapat memicu batuk kering?',
  'Bolehkah menghentikan obat hipertensi saat tekanan darah sudah normal?',
  'Bagaimana aturan makan Diet DASH untuk penderita hipertensi?',
];

export const ChatBot: React.FC<ChatBotProps> = ({
  respondentCode,
  onMessagesUpdate,
  disabled = false,
  className = '',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastFailedMessage, setLastFailedMessage] = useState('');
  const [health, setHealth] = useState<BackendHealthResult>({
    connected: false,
    status: 'offline',
    message: 'Memeriksa ketersediaan layanan backend AI...',
  });
  const [checkingHealth, setCheckingHealth] = useState(true);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const onMessagesUpdateRef = useRef(onMessagesUpdate);

  useEffect(() => {
    onMessagesUpdateRef.current = onMessagesUpdate;
  }, [onMessagesUpdate]);

  const verifyService = useCallback(async () => {
    setCheckingHealth(true);
    const result = await getBackendHealth();
    setHealth(result);
    setCheckingHealth(false);
  }, []);

  useEffect(() => {
    verifyService();
  }, [verifyService]);

  useEffect(() => {
    if (messages.length === 0 && !loading) return;
    const container = messagesContainerRef.current;
    if (!container) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [messages, loading]);

  useEffect(() => {
    if (onMessagesUpdateRef.current) {
      const log = messages
        .map((m) => `[${new Date(m.timestamp).toLocaleTimeString('id-ID')}] ${m.role}: ${m.content}`)
        .join('\n');
      onMessagesUpdateRef.current(messages, log);
    }
  }, [messages]);

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || loading || disabled || !health.connected) return;

    setError('');
    setLastFailedMessage('');

    const userMessage: ChatMessage = {
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const historyForRequest = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await askChatbot(trimmed, historyForRequest);

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.answer,
        sources: response.sources,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat menghubungi layanan Chatbot AI.';
      setError(errorMsg);
      setLastFailedMessage(trimmed);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div
      className={`tc-panel-enter flex flex-col bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] overflow-hidden ${className}`}
      aria-label={`Ruang Tanya-Jawab Chatbot Edukasi untuk responden ${respondentCode}`}
    >
      {/* Header */}
      <div className="px-5 py-4 bg-[#EAF5F0] border-b border-[#DCECE5] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <ChatbotMascotAvatar size={44} className="shadow-2xs" />
            {(checkingHealth || loading || health.connected) && (
              <span
                aria-hidden="true"
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                  loading || checkingHealth ? 'bg-[#2A7B76] tc-status-pulse' : 'bg-[#18794E]'
                }`}
              />
            )}
          </div>
          <div>
            <h3 className="font-bold text-base sm:text-lg text-[#1B4D4A] font-heading">
              Asisten Edukasi TensiCare
            </h3>
            <p className="text-xs text-[#6B7476]">
              Tanya-jawab penggunaan obat antihipertensi berbasis pedoman klinis (RAG)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            key={checkingHealth ? 'checking' : health.connected ? 'online' : 'offline'}
            className={`tc-pill-pop inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
              checkingHealth
                ? 'bg-white text-[#2A7B76] border border-[#DCECE5]'
                : health.connected
                  ? 'bg-[#E7F5EC] text-[#18794E] border border-[#18794E]/20'
                  : 'bg-[#FFF4D6] text-[#A15C07] border border-[#A15C07]/25'
            }`}
          >
            {checkingHealth ? (
              <span className="w-2 h-2 rounded-full bg-[#2A7B76] tc-status-pulse" aria-hidden="true" />
            ) : health.connected ? (
              <Wifi size={14} aria-hidden="true" />
            ) : (
              <WifiOff size={14} aria-hidden="true" />
            )}
            <span>
              {checkingHealth
                ? 'Memeriksa server...'
                : health.connected
                  ? 'Layanan AI Aktif'
                  : 'Backend Tidak Terhubung'}
            </span>
          </span>
        </div>
      </div>

      {/* Checking Skeleton Loader */}
      {checkingHealth && (
        <div
          aria-live="polite"
          className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#E4E9E5] tc-skeleton-pulse"
        >
          <div className="rounded-2xl border border-[#DCECE5] bg-white p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EAF5F0] shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-44 rounded-full bg-[#DCECE5]" />
              <div className="h-2.5 w-3/4 rounded-full bg-[#EAF5F0]" />
            </div>
          </div>
        </div>
      )}

      {/* Offline Notice Banner (honest service status, no fake answers) */}
      {!checkingHealth && !health.connected && (
        <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#E4E9E5]">
          <ServiceStatus
            state="offline"
            title="Layanan Chatbot Generative AI Belum Terhubung"
            description={`${health.message} Untuk menjaga keakuratan ilmiah dan integritas data penelitian, asisten tidak menampilkan jawaban medis buatan.`}
            onRetry={verifyService}
            retryLabel="Coba Hubungkan Ulang"
          />
        </div>
      )}

      {/* Messages Viewport */}
      <div
        ref={messagesContainerRef}
        className="flex-1 min-h-[280px] max-h-[430px] overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#FAF8F5]"
        role="log"
        aria-live="polite"
        aria-label="Riwayat percakapan chatbot"
      >
        {messages.length === 0 ? (
          <div className="tc-panel-enter h-full flex flex-col items-center justify-center text-center py-6 px-4">
            <div className="w-56 max-w-full mb-4">
              <ChatbotMedicalIllustration />
            </div>
            <h4 className="text-base font-bold text-[#1B4D4A] font-heading mb-1">
              {health.connected
                ? 'Silakan Ajukan Pertanyaan Seputar Obat & Hipertensi'
                : 'Mode Tanpa Koneksi Server AI'}
            </h4>
            <p className="text-xs sm:text-sm text-[#6B7476] max-w-md leading-relaxed">
              {health.connected
                ? 'Setiap jawaban akan menyertakan rujukan dokumen pedoman yang digunakan oleh sistem RAG.'
                : 'Anda tetap dapat mempelajari seluruh materi edukasi hipertensi dan obat serta melanjutkan ke tahap penelitian berikutnya.'}
            </p>
          </div>
        ) : (
          messages.map((message, idx) => {
            const isUser = message.role === 'user';
            return (
              <div
                key={`${message.timestamp}-${idx}`}
                className={`${
                  isUser ? 'tc-message-enter-user justify-end' : 'tc-message-enter justify-start'
                } flex items-end gap-2.5`}
              >
                {!isUser && <ChatbotMascotAvatar size={32} className="shrink-0" />}

                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#2A7B76] text-white rounded-br-sm shadow-2xs'
                      : 'bg-white text-[#24353B] border border-[#E4E9E5] rounded-bl-sm shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span
                      className={`text-[11px] font-semibold ${
                        isUser ? 'text-[#DCECE5]' : 'text-[#2A7B76]'
                      }`}
                    >
                      {isUser ? 'Anda' : 'Asisten TensiCare'}
                    </span>
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isUser ? 'text-[#DCECE5]' : 'text-[#6B7476]'
                      }`}
                    >
                      {new Date(message.timestamp).toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <p className="whitespace-pre-wrap">{message.content}</p>

                  {/* Authentic RAG Source Citations */}
                  {!isUser && (
                    <div className="mt-3 pt-2.5 border-t border-[#E4E9E5]">
                      {message.sources && message.sources.length > 0 ? (
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2A7B76]">
                            <BookMarked size={13} aria-hidden="true" />
                            <span>Sumber Dokumen Rujukan:</span>
                          </div>
                          {message.sources.map((source, sidx) => (
                            <div
                              key={`${source.source}-${sidx}`}
                              className="rounded-xl bg-[#EAF5F0] border border-[#DCECE5] px-3 py-2 text-xs text-[#24353B]"
                            >
                              <p className="font-semibold text-[#1B4D4A]">{source.title}</p>
                              <p className="text-[11px] text-[#6B7476] mt-0.5">{source.source}</p>
                              {source.relevanceSnippet && (
                                <p className="text-[11px] text-[#6B7476] mt-1 italic">
                                  &ldquo;{source.relevanceSnippet}&rdquo;
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-[#6B7476]">
                          Tidak ada dokumen rujukan yang dilampirkan dari knowledge base.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div
                    className="w-8 h-8 rounded-xl bg-[#1B4D4A] text-white flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <UserCheck size={16} />
                  </div>
                )}
              </div>
            );
          })
        )}

        {loading && (
          <div
            className="tc-message-enter flex items-end gap-2.5 justify-start"
            aria-label="Menunggu jawaban asisten"
          >
            <div className="relative shrink-0">
              <ChatbotMascotAvatar size={32} />
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#2A7B76] ring-2 ring-white tc-status-pulse"
              />
            </div>
            <div className="bg-white border border-[#E4E9E5] rounded-2xl rounded-bl-sm px-4 py-3 shadow-2xs">
              <div className="flex items-center gap-2.5 text-xs text-[#6B7476]">
                <span className="inline-flex gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#2A7B76] tc-typing-dot" />
                  <span className="w-2 h-2 rounded-full bg-[#2A7B76] tc-typing-dot tc-typing-dot-2" />
                  <span className="w-2 h-2 rounded-full bg-[#2A7B76] tc-typing-dot tc-typing-dot-3" />
                </span>
                <span>Menelusuri pedoman hipertensi...</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Error State with Retry */}
      {error && (
        <div
          role="alert"
          className="tc-alert-enter tc-shake px-4 py-3 bg-[#FDECEF] border-t border-[#B4233C]/20 text-[#8B1A2E] text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {lastFailedMessage && health.connected && (
            <button
              type="button"
              onClick={() => sendQuestion(lastFailedMessage)}
              className="tc-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#8B1A2E] border border-[#B4233C]/25 text-xs font-semibold hover:bg-[#FFF5F7]"
            >
              <RefreshCw size={12} />
              <span>Kirim Ulang</span>
            </button>
          )}
        </div>
      )}

      {/* Suggested Questions (only active when backend connected) */}
      <div className="px-4 sm:px-5 pt-3 pb-2 bg-white border-t border-[#E4E9E5]">
        <p className="text-xs font-semibold text-[#6B7476] mb-2">
          Contoh pertanyaan pasien:
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={!health.connected || loading || disabled}
              onClick={() => sendQuestion(q)}
              className="tc-press text-left px-3 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#EAF5F0] border border-[#E4E9E5] hover:border-[#2A7B76]/40 text-xs text-[#24353B] hover:text-[#1B4D4A] disabled:opacity-50 disabled:cursor-not-allowed min-h-[38px]"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Question Input Bar */}
      <div className="p-4 sm:p-5 bg-white">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <label htmlFor={`chatbot-input-${respondentCode}`} className="sr-only">
            Tuliskan pertanyaan seputar hipertensi atau obat antihipertensi
          </label>
          <input
            id={`chatbot-input-${respondentCode}`}
            type="text"
            value={input}
            maxLength={1000}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              health.connected
                ? 'Tulis pertanyaan seputar cara minum obat, efek samping, atau pola makan...'
                : 'Koneksi backend diperlukan untuk mengirim pertanyaan ke Chatbot AI...'
            }
            disabled={!health.connected || loading || disabled}
            className="tc-input flex-1 text-sm disabled:bg-[#FAF8F5] disabled:text-[#6B7476] disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={!health.connected || loading || disabled || !input.trim()}
            className="tc-btn-primary sm:w-auto px-6 whitespace-nowrap shrink-0"
          >
            <Send size={16} aria-hidden="true" />
            <span>{loading ? 'Mengirim...' : 'Kirim'}</span>
          </button>
        </form>

        <div className="mt-3 pt-3 border-t border-[#E4E9E5] flex items-start gap-2 text-xs text-[#6B7476]">
          <Info size={15} className="text-[#2A7B76] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Chatbot ini bukan pengganti tenaga kesehatan. Untuk konsultasi medis, penyesuaian dosis, atau gejala darurat seperti nyeri dada dan sesak napas, segera hubungi dokter atau apoteker Puskesmas.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
