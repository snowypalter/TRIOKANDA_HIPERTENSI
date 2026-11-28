import React, { useState } from 'react';
import { ResearchData, ChatMessage } from '../types';
import { calculateSUSScore, interpretSUSScore } from '../utils/questionnaire';

interface Step6Props {
  researchData: ResearchData;
}

export const Step6_Admin: React.FC<Step6Props> = ({ researchData }) => {
  const [copyStatus, setCopyStatus] = useState('');

  const susScore = calculateSUSScore(researchData.sus.responses);
  const susInterpretation = interpretSUSScore(susScore);

  // Generate CSV data
  const generateCSV = (): string => {
    const lines: string[] = [];

    // Header section
    lines.push('=== DATA PENELITIAN TENSICARE ===');
    lines.push(`Generated: ${new Date().toLocaleString('id-ID')}`);
    lines.push('');

    // 1. Participant Profile
    lines.push('=== PROFIL RESPONDEN ===');
    lines.push(`Kode Responden,${researchData.participant.respondentCode}`);
    lines.push(`Usia,${researchData.participant.age} tahun`);
    lines.push(`Jenis Kelamin,${researchData.participant.gender === 'M' ? 'Laki-laki' : 'Perempuan'}`);
    lines.push(`Pendidikan,${researchData.participant.education}`);
    lines.push(`Pekerjaan,${researchData.participant.occupation}`);
    lines.push(
      `Obat Tekanan Darah,${researchData.participant.bpMedication ? 'Ya' : 'Tidak'}`
    );
    if (researchData.participant.bpMedication) {
      lines.push(`Durasi Obat,${researchData.participant.bpMedicationDuration}`);
    }
    lines.push(`Penyakit Penyerta,${researchData.participant.comorbidity}`);
    lines.push('');

    // 2. Pretest
    lines.push('=== HASIL PRETEST ===');
    lines.push(`Waktu Mulai,${new Date(researchData.preTest.startTime).toLocaleString('id-ID')}`);
    lines.push(`Waktu Selesai,${new Date(researchData.preTest.endTime).toLocaleString('id-ID')}`);
    lines.push('Nomor Pertanyaan,Jawaban (1-5)');
    researchData.preTest.responses.forEach((r) => {
      lines.push(`${r.questionId},${r.answer}`);
    });
    lines.push('');

    // 3. Posttest
    lines.push('=== HASIL POSTTEST ===');
    lines.push(`Waktu Mulai,${new Date(researchData.postTest.startTime).toLocaleString('id-ID')}`);
    lines.push(`Waktu Selesai,${new Date(researchData.postTest.endTime).toLocaleString('id-ID')}`);
    lines.push('Nomor Pertanyaan,Jawaban (1-5)');
    researchData.postTest.responses.forEach((r) => {
      lines.push(`${r.questionId},${r.answer}`);
    });
    lines.push('');

    // 4. SUS
    lines.push('=== SYSTEM USABILITY SCALE (SUS) ===');
    lines.push(`Skor SUS,${susScore.toFixed(2)}`);
    lines.push(`Interpretasi,${susInterpretation}`);
    lines.push(`Waktu Mulai,${new Date(researchData.sus.startTime).toLocaleString('id-ID')}`);
    lines.push(`Waktu Selesai,${new Date(researchData.sus.endTime).toLocaleString('id-ID')}`);
    lines.push('Nomor Pertanyaan,Jawaban (1-5)');
    researchData.sus.responses.forEach((r, idx) => {
      lines.push(`sus-${idx + 1},${r}`);
    });
    lines.push('');

    // 5. Chat Log
    lines.push('=== LOG CHATBOT ===');
    lines.push(`Total Pesan,${researchData.chatLog.messages.length}`);
    lines.push('Waktu,Role,Pesan,Sumber Dokumen');
    researchData.chatLog.messages.forEach((msg) => {
      const sources = msg.sources ? msg.sources.map((s) => s.source).join('; ') : '-';
      const content = msg.content.replace(/,/g, ';').replace(/\n/g, ' ');
      lines.push(`"${new Date(msg.timestamp).toLocaleTimeString('id-ID')}","${msg.role}","${content}","${sources}"`);
    });

    return lines.join('\n');
  };

  const handleDownloadCSV = () => {
    const csv = generateCSV();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `tensicare_${researchData.participant.respondentCode}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    setCopyStatus('✓ File berhasil diunduh!');
    setTimeout(() => setCopyStatus(''), 3000);
  };

  const handleCopyChatLog = () => {
    const log = researchData.chatLog.messages
      .map((m) => `${m.role}: ${m.content}`)
      .join('\n\n');
    navigator.clipboard.writeText(log);
    
    setCopyStatus('✓ Chat log berhasil dicopy!');
    setTimeout(() => setCopyStatus(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">TensiCare</h1>
          <p className="text-gray-600">Admin Dashboard - Lihat Log Chatbot & Export Data</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-100 border-l-4 border-blue-600 rounded-lg p-4">
            <p className="text-xs text-gray-600 font-semibold">KODE RESPONDEN</p>
            <p className="text-2xl font-bold text-blue-600">{researchData.participant.respondentCode}</p>
          </div>

          <div className="bg-green-100 border-l-4 border-green-600 rounded-lg p-4">
            <p className="text-xs text-gray-600 font-semibold">SKOR SUS</p>
            <p className="text-2xl font-bold text-green-600">{susScore.toFixed(1)}</p>
            <p className="text-xs text-gray-600">{susInterpretation}</p>
          </div>

          <div className="bg-purple-100 border-l-4 border-purple-600 rounded-lg p-4">
            <p className="text-xs text-gray-600 font-semibold">TOTAL CHAT</p>
            <p className="text-2xl font-bold text-purple-600">{researchData.chatLog.messages.length}</p>
          </div>

          <div className="bg-orange-100 border-l-4 border-orange-600 rounded-lg p-4">
            <p className="text-xs text-gray-600 font-semibold">PROGRES</p>
            <p className="text-2xl font-bold text-orange-600">100%</p>
            <p className="text-xs text-gray-600">Selesai</p>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📥 Unduh Data</h2>

          <div className="space-y-3">
            <button
              onClick={handleDownloadCSV}
              className="w-full flex items-center justify-between px-6 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition group"
            >
              <span>📊 Unduh Data Lengkap (CSV)</span>
              <span className="text-xs bg-indigo-500 px-2 py-1 rounded">Profil + Pretest + Posttest + SUS + Chat</span>
            </button>

            <button
              onClick={handleCopyChatLog}
              className="w-full flex items-center justify-between px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition"
            >
              <span>💬 Copy Chat Log ke Clipboard</span>
              <span className="text-xs">{researchData.chatLog.messages.length} pesan</span>
            </button>
          </div>

          {copyStatus && (
            <div className="mt-3 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-sm">
              {copyStatus}
            </div>
          )}
        </div>

        {/* Chat Log Viewer */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">💬 Log Chatbot (Preview)</h2>

          <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 max-h-96 overflow-y-auto space-y-4">
            {researchData.chatLog.messages.map((msg, idx) => (
              <div key={idx} className={`p-3 rounded-lg ${
                msg.role === 'user'
                  ? 'bg-indigo-100 border-l-4 border-indigo-600'
                  : 'bg-gray-200 border-l-4 border-gray-600'
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-sm text-gray-700">
                    {msg.role === 'user' ? '👤 Pasien' : '🤖 Asisten'}
                  </span>
                  <span className="text-xs text-gray-600">
                    {new Date(msg.timestamp).toLocaleTimeString('id-ID')}
                  </span>
                </div>

                <p className="text-sm text-gray-800 mb-2">{msg.content}</p>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2 p-2 bg-white rounded border-l-2 border-blue-400">
                    <p className="text-xs font-bold text-gray-700 mb-1">📚 Sumber:</p>
                    {msg.sources.map((src, sidx) => (
                      <p key={sidx} className="text-xs text-gray-600">
                        • {src.title} ({src.source})
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-600 mt-4">
            Total {researchData.chatLog.messages.length} pesan dalam sesi edukasi
          </p>
        </div>

        {/* Summary Section */}
        <div className="mt-6 bg-green-50 border-2 border-green-600 rounded-lg p-6">
          <h3 className="text-lg font-bold text-green-700 mb-3">✅ Penelitian Selesai</h3>
          <p className="text-gray-700 mb-3">
            Terima kasih telah berpartisipasi dalam penelitian TensiCare! Data Anda telah tercatat dengan lengkap.
          </p>
          <p className="text-sm text-gray-600">
            <strong>Waktu Penelitian:</strong> Dari {new Date(researchData.preTest.startTime).toLocaleTimeString('id-ID')} hingga {new Date(researchData.sus.endTime).toLocaleTimeString('id-ID')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Step6_Admin;
