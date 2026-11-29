import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  Lock,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ResearchData } from '../types';
import { calculateSUSScore, interpretSUSScore } from '../utils/questionnaire';
import { BackendHealthResult, getBackendHealth } from '../utils/api';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ServiceStatus from '../components/ui/ServiceStatus';
import ThemeToggle from '../components/ui/ThemeToggle';
import RevealSection from '../components/motion/RevealSection';

interface AdminLandingProps {
  onBack?: () => void;
  latestResearchData?: ResearchData | null;
}

export const AdminLanding: React.FC<AdminLandingProps> = ({
  onBack,
  latestResearchData = null,
}) => {
  const [activeTab, setActiveTab] = useState<'respondents' | 'chat_logs' | 'integration'>('respondents');
  const [searchQuery, setSearchQuery] = useState('');
  const [exportToast, setExportToast] = useState('');
  const [health, setHealth] = useState<BackendHealthResult>({
    connected: false,
    status: 'offline',
    message: 'Memeriksa ketersediaan layanan backend & API peneliti...',
  });
  const [checkingHealth, setCheckingHealth] = useState(true);

  const verifyBackend = useCallback(async () => {
    setCheckingHealth(true);
    const result = await getBackendHealth();
    setHealth(result);
    setCheckingHealth(false);
  }, []);

  useEffect(() => {
    verifyBackend();
  }, [verifyBackend]);

  const localSessionRows = latestResearchData ? [latestResearchData] : [];
  const filteredRows = localSessionRows.filter((item) =>
    item.participant.respondentCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExportLocalSession = () => {
    if (!latestResearchData) return;

    const susScore = calculateSUSScore(latestResearchData.sus.responses);
    const pretestSum = latestResearchData.preTest.responses.reduce((s, r) => s + r.answer, 0);
    const posttestSum = latestResearchData.postTest.responses.reduce((s, r) => s + r.answer, 0);

    const headers = [
      'Kode Responden',
      'Usia',
      'Gender',
      'Pendidikan',
      'Pekerjaan',
      'Obat Hipertensi',
      'Komorbiditas',
      'Total Pretest (maks 40)',
      'Total Posttest (maks 40)',
      'Skor SUS (0-100)',
      'Interpretasi SUS',
      'Total Pesan Chatbot',
      'Sumber Data',
    ];

    const row = [
      latestResearchData.participant.respondentCode,
      latestResearchData.participant.age,
      latestResearchData.participant.gender === 'M' ? 'Laki-laki' : 'Perempuan',
      latestResearchData.participant.education,
      latestResearchData.participant.occupation,
      latestResearchData.participant.bpMedication ? 'Ya' : 'Tidak',
      latestResearchData.participant.comorbidity,
      pretestSum,
      posttestSum,
      susScore.toFixed(1),
      interpretSUSScore(susScore),
      latestResearchData.chatLog.messages.length,
      'Sesi Lokal Browser',
    ];

    const csvContent = [
      headers.join(','),
      row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(','),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tensicare_sesi_lokal_${latestResearchData.participant.respondentCode}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportToast(`Berkas CSV sesi ${latestResearchData.participant.respondentCode} berhasil diunduh.`);
    setTimeout(() => setExportToast(''), 3500);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#24353B] pb-16">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <TensiCareLogo size="md" subtitle="Portal Peneliti · Pahami. Peduli. Kendalikan." />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle compactOnMobile />
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="tc-btn-secondary px-3 sm:px-4 py-2 text-xs whitespace-nowrap"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>
                  <span className="hidden sm:inline">Kembali ke </span>Beranda
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportLocalSession}
              disabled={!latestResearchData}
              className="tc-btn-primary px-3 sm:px-4 py-2 text-xs whitespace-nowrap"
            >
              <Download size={15} aria-hidden="true" />
              <span>
                <span className="hidden sm:inline">Unduh </span>CSV<span className="hidden sm:inline"> Sesi Lokal</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {exportToast && (
          <div
            role="status"
            aria-live="polite"
            className="tc-alert-enter p-3.5 rounded-2xl bg-[#E7F5EC] border border-[#18794E]/25 text-[#1B4D4A] text-sm flex items-center gap-2"
          >
            <CheckCircle2 size={17} className="text-[#18794E] shrink-0" aria-hidden="true" />
            <span>{exportToast}</span>
          </div>
        )}

        {/* Authentic Backend Service Status */}
        <ServiceStatus
          state={checkingHealth ? 'checking' : health.connected ? 'online' : 'offline'}
          title={
            checkingHealth
              ? 'Memeriksa Koneksi Backend Peneliti...'
              : health.connected
                ? 'Backend API Terhubung (Memerlukan Endpoint Admin Terautentikasi)'
                : 'Backend & Autentikasi Peneliti Belum Tersedia'
          }
          description={
            health.connected
              ? 'Endpoint kesehatan aktif, namun pengambilan daftar responden lintas sesi tetap memerlukan autentikasi peneliti di sisi server dan skema RLS Supabase yang terkonfigurasi.'
              : `${health.message} Portal peneliti tidak menampilkan data responden fiktif. Anda tetap dapat mengekspor hasil sesi lokal bila baru saja menyelesaikan Tahap 1–6 pada browser ini.`
          }
          onRetry={verifyBackend}
        />

        {/* KPI Cards (Honest values only) */}
        <RevealSection stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="tc-interactive-card p-5 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
              <span>RESPONDEN SERVER</span>
              <Database size={16} className="text-[#2A7B76]" aria-hidden="true" />
            </div>
            <div className="text-2xl font-extrabold text-[#1B4D4A] font-mono tabular-nums">
              0
            </div>
            <p className="text-xs text-[#6B7476] mt-1">
              {health.connected
                ? 'Menunggu endpoint admin terautentikasi'
                : 'Backend / Supabase belum terhubung'}
            </p>
          </div>

          <div className="tc-interactive-card p-5 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
              <span>SESI LOKAL BROWSER</span>
              <Users size={16} className="text-[#2A7B76]" aria-hidden="true" />
            </div>
            <div className="text-2xl font-extrabold text-[#1B4D4A] font-mono tabular-nums">
              {localSessionRows.length}
            </div>
            <p className="text-xs text-[#6B7476] mt-1">
              {latestResearchData
                ? `Terakhir selesai: ${latestResearchData.participant.respondentCode}`
                : 'Belum ada sesi selesai di browser ini'}
            </p>
          </div>

          <div className="tc-interactive-card p-5 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
              <span>LOG CHATBOT SESI INI</span>
              <MessageSquare size={16} className="text-[#2A7B76]" aria-hidden="true" />
            </div>
            <div className="text-2xl font-extrabold text-[#1B4D4A] font-mono tabular-nums">
              {latestResearchData ? latestResearchData.chatLog.messages.length : 0}
            </div>
            <p className="text-xs text-[#6B7476] mt-1">
              Pesan AI dari alur penelitian aktif
            </p>
          </div>

          <div className="tc-interactive-card p-5 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#6B7476] mb-2">
              <span>KEAMANAN &amp; RLS</span>
              <Lock size={16} className="text-[#2A7B76]" aria-hidden="true" />
            </div>
            <div className="text-lg font-extrabold text-[#1B4D4A] font-heading">
              Server-Only
            </div>
            <p className="text-xs text-[#6B7476] mt-1">
              Akses database dibatasi melalui backend API
            </p>
          </div>
        </RevealSection>

        {/* Data Management Tabs */}
        <section className="tc-panel-enter rounded-3xl bg-white border border-[#E4E9E5] p-5 sm:p-7 shadow-[0_14px_34px_rgb(27_77_74/6%)] space-y-6">
          <div className="sticky top-16 z-30 -mx-5 sm:-mx-7 -mt-5 sm:-mt-7 px-5 sm:px-7 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Tab portal peneliti"
              className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'respondents'}
                onClick={() => setActiveTab('respondents')}
                className={`tc-press min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold ${
                  activeTab === 'respondents'
                    ? 'bg-[#2A7B76] text-white shadow-xs'
                    : 'text-[#6B7476] hover:text-[#1B4D4A]'
                }`}
              >
                Responden Sesi Lokal (<span className="font-mono">{localSessionRows.length}</span>)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'chat_logs'}
                onClick={() => setActiveTab('chat_logs')}
                className={`tc-press min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold ${
                  activeTab === 'chat_logs'
                    ? 'bg-[#2A7B76] text-white shadow-xs'
                    : 'text-[#6B7476] hover:text-[#1B4D4A]'
                }`}
              >
                Log Chatbot AI (<span className="font-mono">{latestResearchData ? latestResearchData.chatLog.messages.length : 0}</span>)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'integration'}
                onClick={() => setActiveTab('integration')}
                className={`tc-press min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold ${
                  activeTab === 'integration'
                    ? 'bg-[#2A7B76] text-white shadow-xs'
                    : 'text-[#6B7476] hover:text-[#1B4D4A]'
                }`}
              >
                Checklist Integrasi Server
              </button>
            </div>

            {activeTab !== 'integration' && (
              <div className="relative w-full md:w-64">
                <Search
                  size={15}
                  className="text-[#6B7476] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kode responden..."
                  aria-label="Cari kode responden"
                  className="tc-input pl-9 py-2 min-h-[42px] text-xs"
                />
              </div>
            )}
          </div>

          {activeTab === 'respondents' && (
            <div key="tab-respondents" className="tc-panel-enter">
              {filteredRows.length === 0 ? (
                <div className="rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-8 text-center space-y-2">
                  <FileSpreadsheet size={28} className="mx-auto text-[#2A7B76]" aria-hidden="true" />
                  <h2 className="text-base font-bold text-[#1B4D4A] font-heading">
                    Belum Ada Data Responden Tersedia
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6B7476] max-w-lg mx-auto leading-relaxed">
                    Data sampel/dummy telah dihapus agar statistik penelitian tetap jujur. Selesaikan alur penelitian Tahap 1–6 pada sesi ini atau hubungkan backend terautentikasi untuk melihat data responden.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse tabular-nums">
                    <thead>
                      <tr className="bg-[#EAF5F0] border-b border-[#E4E9E5] text-[#1B4D4A]">
                        <th className="py-3 px-3 font-bold">Kode</th>
                        <th className="py-3 px-3 font-bold">Usia</th>
                        <th className="py-3 px-3 font-bold">Gender</th>
                        <th className="py-3 px-3 font-bold">Pendidikan</th>
                        <th className="py-3 px-3 font-bold">Pretest</th>
                        <th className="py-3 px-3 font-bold">Posttest</th>
                        <th className="py-3 px-3 font-bold">Skor SUS</th>
                        <th className="py-3 px-3 font-bold">Sumber</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E9E5]">
                      {filteredRows.map((item) => {
                        const pre = item.preTest.responses.reduce((s, r) => s + r.answer, 0);
                        const post = item.postTest.responses.reduce((s, r) => s + r.answer, 0);
                        const susScore = calculateSUSScore(item.sus.responses);
                        return (
                          <tr key={item.participant.respondentCode} className="hover:bg-[#FAF8F5] transition-colors">
                            <td className="py-3 px-3 font-mono font-bold text-[#2A7B76]">
                              {item.participant.respondentCode}
                            </td>
                            <td className="py-3 px-3">{item.participant.age} th</td>
                            <td className="py-3 px-3">
                              {item.participant.gender === 'M' ? 'Laki-laki' : 'Perempuan'}
                            </td>
                            <td className="py-3 px-3">{item.participant.education}</td>
                            <td className="py-3 px-3 font-mono">{pre}/40</td>
                            <td className="py-3 px-3 font-mono font-bold text-[#18794E]">{post}/40</td>
                            <td className="py-3 px-3 font-mono font-bold">
                              {susScore.toFixed(1)} ({interpretSUSScore(susScore)})
                            </td>
                            <td className="py-3 px-3 text-xs text-[#6B7476]">Sesi Lokal Browser</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'chat_logs' && (
            <div key="tab-chatlogs" className="tc-panel-enter">
              {!latestResearchData || latestResearchData.chatLog.messages.length === 0 ? (
                <div className="rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-8 text-center space-y-2">
                  <MessageSquare size={28} className="mx-auto text-[#2A7B76]" aria-hidden="true" />
                  <h2 className="text-base font-bold text-[#1B4D4A] font-heading">
                    Belum Ada Log Percakapan Chatbot AI
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6B7476] max-w-lg mx-auto leading-relaxed">
                    Interaksi chatbot asli hanya tercatat ketika backend RAG dan Gemini API terhubung dan digunakan oleh responden di Tahap 4.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {latestResearchData.chatLog.messages.map((msg, idx) => (
                    <div
                      key={`${msg.timestamp}-${idx}`}
                      className="tc-message-enter p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] text-sm space-y-1"
                    >
                      <div className="flex justify-between text-xs text-[#6B7476] tabular-nums">
                        <span className="font-bold text-[#1B4D4A]">
                          {msg.role === 'user' ? 'Pasien' : 'Asisten TensiCare'} ({latestResearchData.participant.respondentCode})
                        </span>
                        <span className="font-mono">{new Date(msg.timestamp).toLocaleTimeString('id-ID')}</span>
                      </div>
                      <p className="text-[#24353B]">{msg.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'integration' && (
            <div key="tab-integration" className="tc-panel-enter grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#1B4D4A]">
                  <ShieldCheck size={17} className="text-[#2A7B76]" aria-hidden="true" />
                  <span>Prasyarat Backend &amp; API</span>
                </div>
                <ul className="text-xs sm:text-sm text-[#6B7476] space-y-1.5 leading-relaxed list-disc list-inside">
                  <li>Konfigurasi variabel <code className="font-mono">VITE_API_URL</code> ke server backend yang aktif.</li>
                  <li>Sediakan endpoint <code className="font-mono">/health</code>, <code className="font-mono">/api/chatbot/ask</code>, dan endpoint simpan/baca riset terautentikasi.</li>
                  <li>Simpan <code className="font-mono">GEMINI_API_KEY</code> dan <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> hanya di server backend.</li>
                </ul>
              </div>

              <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#1B4D4A]">
                  <Lock size={17} className="text-[#2A7B76]" aria-hidden="true" />
                  <span>Penguatan Keamanan Database (RLS)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#6B7476] leading-relaxed">
                  Pastikan Row Level Security (RLS) aktif pada seluruh 9 tabel penelitian Supabase dan hak akses langsung dari peran <code className="font-mono">anon</code> dicabut agar data responden tidak terbuka di browser publik.
                </p>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminLanding;
