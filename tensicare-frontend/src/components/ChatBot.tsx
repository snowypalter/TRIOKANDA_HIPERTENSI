import React, { useState, useRef, useEffect } from 'react';
import { askChatbot } from '../utils/api';
import { ChatMessage } from '../types';

interface ChatBotProps {
  respondentCode: string;
  onMessagesUpdate?: (messages: ChatMessage[], log: string) => void;
  disabled?: boolean;
}

export const ChatBot: React.FC<ChatBotProps> = ({
  respondentCode,
  onMessagesUpdate,
  disabled = false,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Halo! Saya adalah asisten kesehatan TensiCare. Saya siap membantu menjawab pertanyaan Anda tentang hipertensi dan pengobatannya. Apa yang ingin Anda ketahui?',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (onMessagesUpdate) {
      const log = messages.map((m) => `${m.role}: ${m.content}`).join('\n');
      onMessagesUpdate(messages, log);
    }
  }, [messages, onMessagesUpdate]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) return;

    setError('');

    // Add user message
    const userMessage: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Convert messages to conversation history format
      const conversationHistory = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      // Ask chatbot
      const response = await askChatbot(input, conversationHistory);

      // Add assistant response with sources
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.answer,
        sources: response.sources,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Terjadi kesalahan saat menghubungi chatbot';
      setError(errorMsg);

      // Add error message
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: `Maaf, terjadi kesalahan: ${errorMsg}. Silakan coba lagi.`,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-gray-300">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4 rounded-t-lg">
        <h3 className="font-bold text-lg">🤖 Chatbot Tanya-Jawab</h3>
        <p className="text-sm opacity-90">Tanyakan seputar hipertensi dan pengobatannya</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, idx) => (
          <div key={idx} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
              }`}
            >
              <p className="text-sm">{message.content}</p>

              {/* Sources */}
              {message.sources && message.sources.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-300">
                  <p className="text-xs font-semibold opacity-75 mb-2">📚 Sumber Dokumen:</p>
                  {message.sources.map((source, sidx) => (
                    <div key={sidx} className="text-xs opacity-75 mb-1">
                      <p className="font-semibold">{source.title}</p>
                      <p className="italic">({source.source})</p>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs opacity-75 mt-2">{new Date(message.timestamp).toLocaleTimeString('id-ID')}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg rounded-bl-none">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error */}
      {error && (
        <div className="px-4 py-2 bg-red-100 border-t border-red-300 text-red-700 text-sm">{error}</div>
      )}

      {/* Input */}
      <div className="border-t border-gray-300 p-4 bg-gray-50 rounded-b-lg">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanyakan tentang hipertensi..."
            disabled={loading || disabled}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-200 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={loading || disabled || !input.trim()}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold rounded-lg transition disabled:cursor-not-allowed"
          >
            Kirim
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBot;
