import React, { useState } from 'react';
import { ChatBot } from '../components/ChatBot';
import { ChatMessage } from '../types';

interface Step4Props {
  respondentCode: string;
  onNext: (chatLog: { messages: ChatMessage[]; log: string }) => void;
  onBack: () => void;
}

export const Step4_Education: React.FC<Step4Props> = ({ respondentCode, onNext, onBack }) => {
  const [activeTab, setActiveTab] = useState<'modul' | 'chatbot'>('modul');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatLog, setChatLog] = useState('');
  const [expandedModul, setExpandedModul] = useState<string | null>('modul-1');

  const modules = [
    {
      id: 'modul-1',
      title: '1. Mengenal Hipertensi',
      icon: '❤️',
      description: 'Pahami apa itu hipertensi, angka tekanan darah, dan bahayanya',
      sections: ['Definisi Hipertensi', 'Tekanan Darah Normal', 'Siapa yang Berisiko', 'Gejala yang Perlu Diwaspadai'],
    },
    {
      id: 'modul-2',
      title: '2. Gaya Hidup Sehat',
      icon: '🥗',
      description: 'Diet, olahraga, dan gaya hidup untuk mengendalikan hipertensi',
      sections: ['Diet DASH', 'Panduan Olahraga', 'Manajemen Berat Badan', 'Kelola Stres'],
    },
    {
      id: 'modul-3',
      title: '3. Obat Antihipertensi',
      icon: '💊',
      description: 'Jenis obat, cara minum, dan efek samping',
      sections: ['5 Jenis Obat', 'Aturan Aman Minum', 'Efek Samping', 'Kapan ke Dokter'],
    },
    {
      id: 'modul-4',
      title: '4. Memantau Tekanan Darah',
      icon: '📊',
      description: 'Cara mengukur dan kontrol rutin',
      sections: ['Cara Mengukur', 'Target Tekanan Darah', 'Jadwal Kontrol', 'Dukungan Keluarga'],
    },
  ];

  const handleChatUpdate = (messages: ChatMessage[], log: string) => {
    setChatMessages(messages);
    setChatLog(log);
  };

  const handleSubmit = () => {
    onNext({
      messages: chatMessages,
      log: chatLog,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">TensiCare</h1>
          <p className="text-gray-600">Langkah 4: Edukasi & Chatbot</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-lg shadow-lg">
          <div className="flex">
            <button
              onClick={() => setActiveTab('modul')}
              className={`flex-1 py-4 px-6 font-bold text-center transition ${
                activeTab === 'modul'
                  ? 'bg-indigo-600 text-white border-b-4 border-indigo-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📚 Modul Edukasi
            </button>
            <button
              onClick={() => setActiveTab('chatbot')}
              className={`flex-1 py-4 px-6 font-bold text-center transition ${
                activeTab === 'chatbot'
                  ? 'bg-indigo-600 text-white border-b-4 border-indigo-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🤖 Tanya Chatbot
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-lg shadow-lg p-6 mb-6">
          {activeTab === 'modul' && (
            <div className="space-y-4">
              <div className="mb-4 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
                <p className="text-sm text-gray-700">
                  <strong>📖 Pelajari 4 modul edukasi lengkap tentang hipertensi.</strong> Klik untuk melihat detail setiap modul.
                </p>
              </div>

              {modules.map((modul) => (
                <div
                  key={modul.id}
                  className="border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition"
                >
                  <button
                    onClick={() =>
                      setExpandedModul(expandedModul === modul.id ? null : modul.id)
                    }
                    className="w-full p-4 bg-gradient-to-r from-indigo-50 to-indigo-100 hover:from-indigo-100 hover:to-indigo-200 transition flex items-start justify-between"
                  >
                    <div className="text-left">
                      <h3 className="font-bold text-gray-800">
                        {modul.icon} {modul.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{modul.description}</p>
                    </div>
                    <span className="text-2xl ml-4">
                      {expandedModul === modul.id ? '▼' : '▶'}
                    </span>
                  </button>

                  {expandedModul === modul.id && (
                    <div className="p-6 bg-gray-50 border-t border-gray-300">
                      <div className="space-y-3">
                        {modul.sections.map((section, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 p-3 bg-white rounded border-l-4 border-indigo-400"
                          >
                            <span className="text-indigo-600 font-bold flex-shrink-0">
                              ✓
                            </span>
                            <span className="text-gray-700">{section}</span>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500 mt-4">
                        Konten lengkap dapat diakses melalui aplikasi web. Pastikan Anda
                        memahami setiap bagian sebelum melanjutkan ke pertanyaan.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'chatbot' && (
            <div className="h-96">
              <ChatBot
                respondentCode={respondentCode}
                onMessagesUpdate={handleChatUpdate}
              />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
          >
            Kembali ke Pretest
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
          >
            Lanjut ke Langkah 5 (Posttest)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step4_Education;
