import React, { useState } from 'react';

interface AdminLandingProps {
  onBack?: () => void;
}

interface RespondentRow {
  code: string;
  age: number;
  gender: 'L' | 'P';
  education: string;
  occupation: string;
  bpMedication: string;
  preScore: number;
  postScore: number;
  gain: number;
  status: 'Selesai' | 'Aktif';
}

interface BpLogRow {
  id: string;
  date: string;
  code: string;
  systolic: number;
  diastolic: number;
  pulse: number;
  category: 'Normal' | 'Pra-hipertensi' | 'Tinggi';
  note: string;
}

interface ChatLogRow {
  id: string;
  timestamp: string;
  code: string;
  question: string;
  responseSnippet: string;
  sourceDoc: string;
}

const INITIAL_RESPONDENTS: RespondentRow[] = [
  { code: 'RO-001', age: 58, gender: 'P', education: 'SMA', occupation: 'Ibu Rumah Tangga', bpMedication: 'Amlodipine 5mg', preScore: 50, postScore: 90, gain: 40, status: 'Selesai' },
  { code: 'RO-002', age: 62, gender: 'L', education: 'S1', occupation: 'Pensiunan PNS', bpMedication: 'Candesartan 8mg', preScore: 40, postScore: 85, gain: 45, status: 'Selesai' },
  { code: 'RO-003', age: 51, gender: 'L', education: 'SMA', occupation: 'Wiraswasta', bpMedication: 'Captopril 25mg', preScore: 60, postScore: 95, gain: 35, status: 'Selesai' },
  { code: 'RO-004', age: 65, gender: 'P', education: 'SMP', occupation: 'Pedagang', bpMedication: 'Bisoprolol 2.5mg', preScore: 30, postScore: 80, gain: 50, status: 'Selesai' },
  { code: 'RO-005', age: 47, gender: 'L', education: 'D3', occupation: 'Karyawan Swasta', bpMedication: 'HCT 12.5mg', preScore: 55, postScore: 90, gain: 35, status: 'Selesai' },
  { code: 'RO-006', age: 54, gender: 'P', education: 'S1', occupation: 'Guru', bpMedication: 'Amlodipine 10mg', preScore: 65, postScore: 100, gain: 35, status: 'Selesai' },
];

const INITIAL_BP_LOGS: BpLogRow[] = [
  { id: 'BP-101', date: '2026-11-28 07:15', code: 'RO-001', systolic: 118, diastolic: 78, pulse: 72, category: 'Normal', note: 'Pagi sebelum minum obat' },
  { id: 'BP-102', date: '2026-11-28 08:30', code: 'RO-002', systolic: 132, diastolic: 84, pulse: 76, category: 'Pra-hipertensi', note: 'Setelah sarapan pagi' },
  { id: 'BP-103', date: '2026-11-27 19:45', code: 'RO-003', systolic: 145, diastolic: 92, pulse: 82, category: 'Tinggi', note: 'Merasa tegang dan lelah' },
  { id: 'BP-104', date: '2026-11-27 06:40', code: 'RO-004', systolic: 122, diastolic: 80, pulse: 68, category: 'Pra-hipertensi', note: 'Istirahat 10 menit' },
  { id: 'BP-105', date: '2026-11-26 07:10', code: 'RO-005', systolic: 116, diastolic: 76, pulse: 70, category: 'Normal', note: 'Kondisi rileks santai' },
  { id: 'BP-106', date: '2026-11-26 21:00', code: 'RO-006', systolic: 138, diastolic: 86, pulse: 74, category: 'Pra-hipertensi', note: 'Malam hari sebelum tidur' },
];

const INITIAL_CHAT_LOGS: ChatLogRow[] = [
  { id: 'LOG-01', timestamp: '2026-11-28 09:12', code: 'RO-001', question: 'Kapan waktu terbaik minum Amlodipine?', responseSnippet: 'Amlodipin dianjurkan pada jam yang sama setiap hari, umumnya malam hari untuk mencegah lonjakan tensi pagi.', sourceDoc: 'Pedoman_Pelayanan_Kefarmasian_pada_Hipertensi.md' },
  { id: 'LOG-02', timestamp: '2026-11-28 10:45', code: 'RO-002', question: 'Mengapa tenggorokan saya gatal batuk setelah minum Captopril?', responseSnippet: 'Batuk kering adalah efek samping khas golongan ACE Inhibitor akibat akumulasi bradikinin. Dokter dapat mengganti ke ARB.', sourceDoc: 'Konsensus_InaSH_2023_A5.md' },
  { id: 'LOG-03', timestamp: '2026-11-27 14:20', code: 'RO-003', question: 'Tensi saya sudah 118/78, bolehkah saya stop obat?', responseSnippet: 'Sangat dilarang menghentikan obat sendiri. Tensi normal tercapai karena obat bekerja; stop mendadak memicu rebound.', sourceDoc: '00_MODUL_EDUKASI_PASIEN.md' },
  { id: 'LOG-04', timestamp: '2026-11-27 16:05', code: 'RO-004', question: 'Berapa batasan garam harian yang aman?', responseSnippet: 'Maksimal 1 sendok teh (5 gram garam atau 2000 mg natrium) per hari sesuai pedoman diet DASH Kemenkes RI.', sourceDoc: 'FRONTEND_MODUL_JSON.md' },
];

export const AdminLanding: React.FC<AdminLandingProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'respondents' | 'bp_logs' | 'chat_logs'>('respondents');
  const [searchQuery, setSearchQuery] = useState('');

  // Download CSV helper
  const downloadCSV = (filename: string, headers: string[], rows: (string | number)[][]) => {
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportRespondents = () => {
    const headers = ['Kode Responden', 'Usia', 'Gender', 'Pendidikan', 'Pekerjaan', 'Obat Hipertensi', 'Skor Pre-Test', 'Skor Post-Test', 'Peningkatan (Gain)', 'Status'];
    const rows = INITIAL_RESPONDENTS.map(r => [
      r.code,
      r.age,
      r.gender === 'L' ? 'Laki-laki' : 'Perempuan',
      r.education,
      r.occupation,
      r.bpMedication,
      r.preScore,
      r.postScore,
      `+${r.gain}%`,
      r.status,
    ]);
    downloadCSV('Laporan_Responden_TensiCare', headers, rows);
  };

  const handleExportBp = () => {
    const headers = ['ID Catatan', 'Waktu Pengukuran', 'Kode Responden', 'Sistolik (mmHg)', 'Diastolik (mmHg)', 'Nadi (bpm)', 'Kategori Tensi', 'Catatan Kondisi'];
    const rows = INITIAL_BP_LOGS.map(b => [
      b.id,
      b.date,
      b.code,
      b.systolic,
      b.diastolic,
      b.pulse,
      b.category,
      b.note,
    ]);
    downloadCSV('Laporan_Pemantauan_Tekanan_Darah', headers, rows);
  };

  const handleExportChat = () => {
    const headers = ['ID Log', 'Waktu Interaksi', 'Kode Responden', 'Pertanyaan Pasien', 'Jawaban Chatbot', 'Dokumen Rujukan'];
    const rows = INITIAL_CHAT_LOGS.map(c => [
      c.id,
      c.timestamp,
      c.code,
      c.question,
      c.responseSnippet,
      c.sourceDoc,
    ]);
    downloadCSV('Laporan_Interaksi_Chatbot_AI', headers, rows);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#27272A] font-sans antialiased pb-16">
      
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b border-[#E2E8F0] px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-[#ECFDF5] border border-[#2E5A44]/25 flex items-center justify-center text-[#2E5A44] font-bold text-sm">
              🛡️
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-[#2E5A44] font-heading">Portal Peneliti & Admin</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#DCFCE7] text-[#16A34A] border border-[#16A34A]/20">
                  Supabase Live Sync
                </span>
              </div>
              <p className="text-xs text-[#52525B]">Monitoring data penelitian edukasi obat antihipertensi TensiCare</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {onBack && (
              <button
                onClick={onBack}
                className="px-4 py-2 rounded-xl bg-white hover:bg-neutral-100 border border-[#E2E8F0] text-xs font-semibold text-[#52525B] hover:text-[#27272A] transition"
              >
                &larr; Kembali ke Beranda Pasien
              </button>
            )}
            <button
              onClick={() => {
                if (activeTab === 'respondents') handleExportRespondents();
                else if (activeTab === 'bp_logs') handleExportBp();
                else handleExportChat();
              }}
              className="px-4 py-2 rounded-xl bg-[#2E5A44] hover:bg-[#234534] text-white text-xs font-semibold shadow-xs transition flex items-center space-x-1.5"
            >
              <span>📥 Unduh Laporan (CSV)</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 space-y-8">
        
        {/* =====================================================================
            1. RINGKASAN STATISTIK (KPI CARDS)
        ====================================================================== */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold text-[#52525B] mb-2">
              <span>TOTAL RESPONDEN</span>
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            </div>
            <div className="text-3xl font-extrabold text-[#27272A] font-heading">48</div>
            <div className="text-[11px] text-[#16A34A] font-medium mt-1">
              &uarr; 100% mengisi informed consent
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold text-[#52525B] mb-2">
              <span>RATA-RATA GAIN SKOR</span>
              <span className="text-xs">📈</span>
            </div>
            <div className="text-3xl font-extrabold text-[#2E5A44] font-heading">+38.5%</div>
            <div className="text-[11px] text-[#52525B] font-medium mt-1">
              Pre-test (52.4) &rarr; Post-test (90.9)
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold text-[#52525B] mb-2">
              <span>TENSI TERKONTROL</span>
              <span className="text-xs">❤️</span>
            </div>
            <div className="text-3xl font-extrabold text-[#16A34A] font-heading">68.2%</div>
            <div className="text-[11px] text-[#52525B] font-medium mt-1">
              Normal &amp; Terkendali (&lt;130/80)
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold text-[#52525B] mb-2">
              <span>SESI CHATBOT AI</span>
              <span className="text-xs">🤖</span>
            </div>
            <div className="text-3xl font-extrabold text-[#27272A] font-heading">142</div>
            <div className="text-[11px] text-[#52525B] font-medium mt-1">
              Tanya-jawab materi obat tervalidasi
            </div>
          </div>

        </section>

        {/* =====================================================================
            2. TABEL MANAJEMEN & DATA (TABULASI)
        ====================================================================== */}
        <section className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
          
          {/* Tabs Navigation & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[#E2E8F0] gap-4">
            
            <div className="inline-flex p-1 rounded-full bg-[#F7F7F4] border border-[#E2E8F0] text-xs font-semibold">
              <button
                onClick={() => setActiveTab('respondents')}
                className={`px-4 py-2 rounded-full transition ${
                  activeTab === 'respondents'
                    ? 'bg-[#2E5A44] text-white shadow-xs'
                    : 'text-[#52525B] hover:text-[#27272A]'
                }`}
              >
                1. Responden &amp; Skor Kuis ({INITIAL_RESPONDENTS.length})
              </button>
              <button
                onClick={() => setActiveTab('bp_logs')}
                className={`px-4 py-2 rounded-full transition ${
                  activeTab === 'bp_logs'
                    ? 'bg-[#2E5A44] text-white shadow-xs'
                    : 'text-[#52525B] hover:text-[#27272A]'
                }`}
              >
                2. Pemantauan Tensi ({INITIAL_BP_LOGS.length})
              </button>
              <button
                onClick={() => setActiveTab('chat_logs')}
                className={`px-4 py-2 rounded-full transition ${
                  activeTab === 'chat_logs'
                    ? 'bg-[#2E5A44] text-white shadow-xs'
                    : 'text-[#52525B] hover:text-[#27272A]'
                }`}
              >
                3. Log Chatbot AI ({INITIAL_CHAT_LOGS.length})
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kode atau data..."
                className="bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3.5 py-1.5 text-xs text-[#27272A] outline-none focus:border-[#2E5A44] w-48 sm:w-60"
              />
            </div>

          </div>

          {/* TAB 1: DATA RESPONDEN & SKOR KUIS */}
          {activeTab === 'respondents' && (
            <div>
              <div className="flex items-center justify-between mb-3 text-xs text-[#52525B]">
                <span>Menampilkan 7 kovariat ANCOVA dan skor pre-test vs post-test edukasi</span>
                <button onClick={handleExportRespondents} className="font-semibold text-[#2E5A44] hover:underline">
                  Unduh File CSV &rarr;
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F7F7F4] border-b border-[#E2E8F0] text-[#52525B]">
                      <th className="py-3 px-3 font-bold">Kode</th>
                      <th className="py-3 px-3 font-bold">Usia</th>
                      <th className="py-3 px-3 font-bold">Gender</th>
                      <th className="py-3 px-3 font-bold">Pendidikan</th>
                      <th className="py-3 px-3 font-bold">Pekerjaan</th>
                      <th className="py-3 px-3 font-bold">Obat Hipertensi</th>
                      <th className="py-3 px-3 font-bold">Pre-Test</th>
                      <th className="py-3 px-3 font-bold">Post-Test</th>
                      <th className="py-3 px-3 font-bold">Peningkatan</th>
                      <th className="py-3 px-3 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {INITIAL_RESPONDENTS.filter(r => r.code.toLowerCase().includes(searchQuery.toLowerCase())).map((row) => (
                      <tr key={row.code} className="hover:bg-neutral-50">
                        <td className="py-3 px-3 font-mono font-bold text-[#2E5A44]">{row.code}</td>
                        <td className="py-3 px-3">{row.age} th</td>
                        <td className="py-3 px-3">{row.gender}</td>
                        <td className="py-3 px-3">{row.education}</td>
                        <td className="py-3 px-3 text-[#52525B]">{row.occupation}</td>
                        <td className="py-3 px-3 font-medium text-[#27272A]">{row.bpMedication}</td>
                        <td className="py-3 px-3 font-mono font-bold text-[#52525B]">{row.preScore}</td>
                        <td className="py-3 px-3 font-mono font-bold text-[#16A34A]">{row.postScore}</td>
                        <td className="py-3 px-3 font-bold text-[#2E5A44]">+{row.gain}%</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DCFCE7] text-[#16A34A]">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: RIWAYAT PEMANTAUAN TEKANAN DARAH */}
          {activeTab === 'bp_logs' && (
            <div>
              <div className="flex items-center justify-between mb-3 text-xs text-[#52525B]">
                <span>Rekam jejak pengukuran mandiri pasien secara berkala</span>
                <button onClick={handleExportBp} className="font-semibold text-[#2E5A44] hover:underline">
                  Unduh File CSV &rarr;
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F7F7F4] border-b border-[#E2E8F0] text-[#52525B]">
                      <th className="py-3 px-3 font-bold">ID</th>
                      <th className="py-3 px-3 font-bold">Waktu</th>
                      <th className="py-3 px-3 font-bold">Responden</th>
                      <th className="py-3 px-3 font-bold">Sistolik</th>
                      <th className="py-3 px-3 font-bold">Diastolik</th>
                      <th className="py-3 px-3 font-bold">Nadi</th>
                      <th className="py-3 px-3 font-bold">Kategori Status</th>
                      <th className="py-3 px-3 font-bold">Catatan Kondisi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {INITIAL_BP_LOGS.filter(b => b.code.toLowerCase().includes(searchQuery.toLowerCase())).map((row) => (
                      <tr key={row.id} className="hover:bg-neutral-50">
                        <td className="py-3 px-3 font-mono text-[#52525B]">{row.id}</td>
                        <td className="py-3 px-3 font-mono text-[#52525B]">{row.date}</td>
                        <td className="py-3 px-3 font-mono font-bold text-[#2E5A44]">{row.code}</td>
                        <td className="py-3 px-3 font-mono font-bold text-[#27272A]">{row.systolic} mmHg</td>
                        <td className="py-3 px-3 font-mono font-bold text-[#27272A]">{row.diastolic} mmHg</td>
                        <td className="py-3 px-3 font-mono text-[#52525B]">{row.pulse} bpm</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              row.category === 'Normal'
                                ? 'bg-[#DCFCE7] text-[#16A34A]'
                                : row.category === 'Pra-hipertensi'
                                ? 'bg-[#FEF3C7] text-[#D97706]'
                                : 'bg-[#FFE4E6] text-[#E11D48]'
                            }`}
                          >
                            {row.category}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-[#52525B] italic">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: LOG CHATBOT AI */}
          {activeTab === 'chat_logs' && (
            <div>
              <div className="flex items-center justify-between mb-3 text-xs text-[#52525B]">
                <span>Rekaman pertanyaan edukasi yang diajukan responden ke RAG chatbot</span>
                <button onClick={handleExportChat} className="font-semibold text-[#2E5A44] hover:underline">
                  Unduh File CSV &rarr;
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F7F7F4] border-b border-[#E2E8F0] text-[#52525B]">
                      <th className="py-3 px-3 font-bold">ID</th>
                      <th className="py-3 px-3 font-bold">Waktu</th>
                      <th className="py-3 px-3 font-bold">Responden</th>
                      <th className="py-3 px-3 font-bold">Pertanyaan Pasien</th>
                      <th className="py-3 px-3 font-bold">Respons AI</th>
                      <th className="py-3 px-3 font-bold">Sumber Rujukan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {INITIAL_CHAT_LOGS.filter(c => c.question.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.toLowerCase().includes(searchQuery.toLowerCase())).map((row) => (
                      <tr key={row.id} className="hover:bg-neutral-50">
                        <td className="py-3 px-3 font-mono text-[#52525B]">{row.id}</td>
                        <td className="py-3 px-3 font-mono text-[#52525B]">{row.timestamp}</td>
                        <td className="py-3 px-3 font-mono font-bold text-[#2E5A44]">{row.code}</td>
                        <td className="py-3 px-3 font-semibold text-[#27272A] max-w-xs">{row.question}</td>
                        <td className="py-3 px-3 text-[#52525B] max-w-sm line-clamp-2">{row.responseSnippet}</td>
                        <td className="py-3 px-3 font-mono text-[10px] text-[#2E5A44]">{row.sourceDoc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </section>

      </main>

    </div>
  );
};

export default AdminLanding;
