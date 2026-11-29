import React, { useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  Bot,
  CheckCircle2,
  ClipboardCopy,
  Download,
  Gauge,
  MessageSquare,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { ResearchData } from '../types';
import { calculateSUSScore, interpretSUSScore } from '../utils/questionnaire';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ResearchProgress from '../components/research/ResearchProgress';
import RevealSection from '../components/motion/RevealSection';

interface Step6Props {
  researchData: ResearchData;
  onBackToHome?: () => void;
}

export const Step6_Admin: React.FC<Step6Props> = ({ researchData, onBackToHome }) => {
  const [copyStatus, setCopyStatus] = useState('');

  const susScore = calculateSUSScore(researchData.sus.responses);
  const susInterpretation = interpretSUSScore(susScore);

  const pretestSum = researchData.preTest.responses.reduce((acc, item) => acc + item.answer, 0);
  const posttestSum = researchData.postTest.responses.reduce((acc, item) => acc + item.answer, 0);
  const scoreDelta = posttestSum - pretestSum;

  // Generate CSV data (exact schema & sections preserved)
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
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tensicare_${researchData.participant.respondentCode}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setCopyStatus('File CSV berhasil diunduh ke perangkat Anda.');
    setTimeout(() => setCopyStatus(''), 3500);
  };

  const handleCopyChatLog = async () => {
    const log =
      researchData.chatLog.messages.length > 0
        ? researchData.chatLog.messages.map((m) => `${m.role}: ${m.content}`).join('\n\n')
        : 'Tidak ada percakapan chatbot dalam sesi ini.';

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(log);
        setCopyStatus('Log chatbot berhasil disalin ke clipboard.');
      } else {
        setCopyStatus('Clipboard browser tidak tersedia; gunakan Unduh Data Lengkap (CSV).');
      }
    } catch {
      setCopyStatus('Izin clipboard ditolak browser. Gunakan Unduh Data Lengkap (CSV).');
    }

    setTimeout(() => setCopyStatus(''), 3500);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="flex justify-center">
            <TensiCareLogo size="md" showTagline />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
            Ringkasan Hasil &amp; Ekspor Data Penelitian
          </h1>
          <p className="text-sm sm:text-base text-[#6B7476]">
            Tahap 6: Ringkasan sesi responden, log interaksi chatbot, dan unduhan berkas CSV lokal
          </p>
        </header>

        <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-8 space-y-7">
          <div className="sticky top-[46px] z-30 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 px-5 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl">
            <ResearchProgress currentStep={6} />
          </div>

          {/* Summary KPI Cards */}
          <RevealSection stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="tc-interactive-card rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
                <span>KODE RESPONDEN</span>
                <UserCheck size={16} className="text-[#2A7B76]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-extrabold text-[#1B4D4A] font-mono tabular-nums">
                {researchData.participant.respondentCode}
              </p>
              <p className="text-xs text-[#6B7476] mt-1">
                {researchData.participant.age} tahun &bull;{' '}
                {researchData.participant.gender === 'M' ? 'Laki-laki' : 'Perempuan'}
              </p>
            </div>

            <div className="tc-interactive-card rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
                <span>PRETEST / POSTTEST</span>
                <TrendingUp size={16} className="text-[#18794E]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-extrabold text-[#1B4D4A] font-mono tabular-nums">
                {pretestSum} <span className="text-sm font-sans font-medium text-[#6B7476]">&rarr;</span>{' '}
                {posttestSum}
              </p>
              <p className="text-xs text-[#18794E] font-semibold mt-1 tabular-nums">
                Selisih total skor: {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta} poin (maks. 40)
              </p>
            </div>

            <div className="tc-interactive-card rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
                <span>SKOR SUS</span>
                <Gauge size={16} className="text-[#2A7B76]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-extrabold text-[#1B4D4A] font-mono tabular-nums">
                {susScore.toFixed(1)}
              </p>
              <p className="text-xs font-semibold text-[#2A7B76] mt-1">
                Kategori: {susInterpretation}
              </p>
            </div>

            <div className="tc-interactive-card rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
                <span>TOTAL CHATBOT</span>
                <MessageSquare size={16} className="text-[#2A7B76]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-extrabold text-[#1B4D4A] font-mono tabular-nums">
                {researchData.chatLog.messages.length}
              </p>
              <p className="text-xs text-[#6B7476] mt-1">Pesan tercatat pada sesi ini</p>
            </div>
          </RevealSection>

          {/* Export Actions */}
          <div className="rounded-2xl border border-[#E4E9E5] bg-[#FAF8F5] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#1B4D4A] font-heading">
                  Unduh &amp; Salin Data Penelitian
                </h2>
                <p className="text-xs sm:text-sm text-[#6B7476]">
                  Data diekspor secara langsung dari sesi browser Anda ke format CSV (Profil, Pretest, Posttest, SUS, dan Log Chatbot).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleDownloadCSV}
                className="tc-btn-primary w-full justify-between px-5 py-3.5 rounded-2xl"
              >
                <span className="inline-flex items-center gap-2">
                  <Download size={18} aria-hidden="true" />
                  <span>Unduh Data Lengkap (CSV)</span>
                </span>
                <span className="text-xs opacity-90 font-normal">Semua 6 Tahap</span>
              </button>

              <button
                type="button"
                onClick={handleCopyChatLog}
                className="tc-btn-secondary w-full justify-between px-5 py-3.5 rounded-2xl"
              >
                <span className="inline-flex items-center gap-2">
                  <ClipboardCopy size={18} aria-hidden="true" />
                  <span>Salin Log Chatbot</span>
                </span>
                <span className="text-xs font-mono text-[#6B7476] tabular-nums">
                  {researchData.chatLog.messages.length} pesan
                </span>
              </button>
            </div>

            {copyStatus && (
              <div
                key={copyStatus}
                role="status"
                className="tc-alert-enter p-3.5 rounded-xl bg-[#E7F5EC] border border-[#18794E]/25 text-[#1B4D4A] text-sm flex items-center gap-2"
              >
                <CheckCircle2 size={17} className="text-[#18794E] shrink-0" aria-hidden="true" />
                <span>{copyStatus}</span>
              </div>
            )}
          </div>

          {/* Chat Log Preview */}
          <div className="rounded-2xl border border-[#E4E9E5] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#1B4D4A] font-heading">
                Pratinjau Log Percakapan Chatbot
              </h2>
              <span className="text-xs font-mono text-[#6B7476] tabular-nums">
                {researchData.chatLog.messages.length} pesan
              </span>
            </div>

            {researchData.chatLog.messages.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] text-center text-sm text-[#6B7476]">
                Belum ada pesan chatbot yang tercatat pada sesi ini (misalnya jika layanan AI backend belum terhubung).
              </div>
            ) : (
              <div className="bg-[#FAF8F5] border border-[#E4E9E5] rounded-2xl p-4 max-h-80 overflow-y-auto space-y-3">
                {researchData.chatLog.messages.map((msg, idx) => (
                  <div
                    key={`${msg.timestamp}-${idx}`}
                    className={`tc-message-enter p-3.5 rounded-2xl border text-sm ${
                      msg.role === 'user'
                        ? 'bg-[#EAF5F0] border-[#DCECE5]'
                        : 'bg-white border-[#E4E9E5]'
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 font-bold text-xs text-[#1B4D4A]">
                        {msg.role === 'user' ? (
                          <UserCheck size={14} aria-hidden="true" />
                        ) : (
                          <Bot size={14} aria-hidden="true" />
                        )}
                        <span>{msg.role === 'user' ? 'Pasien' : 'Asisten TensiCare'}</span>
                      </span>
                      <span className="text-xs font-mono text-[#6B7476] tabular-nums">
                        {new Date(msg.timestamp).toLocaleTimeString('id-ID')}
                      </span>
                    </div>

                    <p className="text-[#24353B] leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </p>

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2.5 p-2.5 bg-[#EAF5F0] rounded-xl border border-[#DCECE5] space-y-1">
                        <p className="text-xs font-bold text-[#1B4D4A] flex items-center gap-1.5">
                          <BookMarked size={13} aria-hidden="true" />
                          <span>Sumber Dokumen:</span>
                        </p>
                        {msg.sources.map((src, sidx) => (
                          <p key={`${src.source}-${sidx}`} className="text-xs text-[#6B7476]">
                            &bull; {src.title} ({src.source})
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Completion Banner */}
          <div className="rounded-2xl bg-[#E7F5EC] border border-[#18794E]/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={22} className="text-[#18794E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#1B4D4A] font-heading">
                  Seluruh Tahap Penelitian Selesai
                </h3>
                <p className="text-xs sm:text-sm text-[#24353B] leading-relaxed">
                  Terima kasih telah berpartisipasi dalam penelitian TensiCare. Sesi berlangsung dari{' '}
                  <span className="font-mono tabular-nums font-medium">
                    {new Date(researchData.preTest.startTime).toLocaleTimeString('id-ID')}
                  </span>{' '}
                  hingga{' '}
                  <span className="font-mono tabular-nums font-medium">
                    {new Date(researchData.sus.endTime).toLocaleTimeString('id-ID')}
                  </span>
                  . Pastikan Anda mengunduh berkas CSV apabila backend belum terhubung.
                </p>
              </div>
            </div>

            {onBackToHome && (
              <button
                type="button"
                onClick={onBackToHome}
                className="tc-btn-secondary px-5 whitespace-nowrap shrink-0"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step6_Admin;
