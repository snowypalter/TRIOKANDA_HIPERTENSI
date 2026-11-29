import React, { useCallback, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  HeartPulse,
  Leaf,
  LucideIcon,
  Pill,
} from 'lucide-react';
import { ChatBot } from '../components/ChatBot';
import { ChatMessage } from '../types';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ResearchProgress from '../components/research/ResearchProgress';
import {
  BloodPressureMonitorIllustration,
  HypertensionHeartIllustration,
  MedicationGuideIllustration,
  PatientEducationIllustration,
} from '../components/brand/MedicalIllustrations';

interface Step4Props {
  respondentCode: string;
  onNext: (chatLog: { messages: ChatMessage[]; log: string }) => void;
  onBack: () => void;
}

interface LearningModule {
  id: string;
  title: string;
  description: string;
  summary: string;
  sections: Array<{ title: string; detail: string }>;
  Icon: LucideIcon;
  Illustration: React.FC<{ className?: string }>;
}

const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'modul-1',
    title: '1. Mengenal Hipertensi',
    description: 'Pahami apa itu hipertensi, angka tekanan darah, dan bahayanya',
    summary:
      'Hipertensi ditegakkan bila tekanan darah menetap >= 140/90 mmHg pada pemeriksaan berulang. Karena sering tanpa gejala, kondisi ini dijuluki "The Silent Killer".',
    sections: [
      {
        title: 'Definisi Hipertensi',
        detail: 'Tekanan darah tinggi kronis di dinding pembuluh darah arteri yang membebani jantung dan organ vital.',
      },
      {
        title: 'Tekanan Darah Normal',
        detail: 'Target normal umum berada di bawah 120/80 mmHg, sedangkan 120–139 / 80–89 mmHg termasuk pra-hipertensi.',
      },
      {
        title: 'Siapa yang Berisiko',
        detail: 'Usia >40 tahun maupun dewasa muda dengan riwayat keluarga, garam berlebih, berat badan berlebih, merokok, atau stres kronis.',
      },
      {
        title: 'Gejala yang Perlu Diwaspadai',
        detail: 'Sakit kepala di tengkuk, penglihatan kabur, pusing, hingga nyeri dada—segera periksa bila keluhan muncul.',
      },
    ],
    Icon: HeartPulse,
    Illustration: HypertensionHeartIllustration,
  },
  {
    id: 'modul-2',
    title: '2. Gaya Hidup Sehat',
    description: 'Diet DASH, olahraga, dan gaya hidup untuk mengendalikan hipertensi',
    summary:
      'Modifikasi pola makan DASH dan aktivitas fisik teratur membantu menstabilkan tekanan darah serta meningkatkan efektivitas obat resep.',
    sections: [
      {
        title: 'Diet DASH',
        detail: 'Perbanyak sayuran hijau, buah kaya kalium (pisang, pepaya), dan batasi garam maksimal 1 sendok teh (5 g) per hari.',
      },
      {
        title: 'Panduan Olahraga',
        detail: 'Aktivitas aerobik ringan–sedang (jalan cepat, senam, bersepeda santai) minimal 30 menit sehari, 5 hari per minggu.',
      },
      {
        title: 'Manajemen Berat Badan',
        detail: 'Menjaga indeks massa tubuh sehat dapat menurunkan beban pompa jantung secara signifikan.',
      },
      {
        title: 'Kelola Stres',
        detail: 'Tidur cukup 7–8 jam per malam, latihan napas dalam, dan hindari paparan asap rokok.',
      },
    ],
    Icon: Leaf,
    Illustration: PatientEducationIllustration,
  },
  {
    id: 'modul-3',
    title: '3. Obat Antihipertensi',
    description: 'Jenis obat, cara minum, dan efek samping yang perlu dipahami',
    summary:
      'Obat antihipertensi bekerja menjaga pembuluh darah tetap terkontrol. Konsumsi di jam yang sama setiap hari dan jangan dihentikan mendadak.',
    sections: [
      {
        title: 'Golongan Obat Umum',
        detail: 'Meliputi ACE Inhibitor (Captopril), ARB (Candesartan), CCB (Amlodipine), Diuretik (HCT), dan Beta Blocker (Bisoprolol).',
      },
      {
        title: 'Aturan Aman Minum',
        detail: 'Captopril diminum saat perut kosong; Diuretik (HCT) dianjurkan pagi hari agar tidak mengganggu tidur malam.',
      },
      {
        title: 'Efek Samping',
        detail: 'Misalnya batuk kering ringan akibat Captopril atau bengkak ringan di pergelangan kaki akibat Amlodipine.',
      },
      {
        title: 'Kapan ke Dokter',
        detail: 'Hubungi dokter/apoteker bila efek samping mengganggu atau bila dosis terlewat berkali-kali. Jangan stop obat sendiri.',
      },
    ],
    Icon: Pill,
    Illustration: MedicationGuideIllustration,
  },
  {
    id: 'modul-4',
    title: '4. Memantau Tekanan Darah',
    description: 'Cara mengukur di rumah dan jadwal kontrol rutin',
    summary:
      'Pengukuran tekanan darah mandiri yang akurat membantu dokter mengevaluasi respons pengobatan dari waktu ke waktu.',
    sections: [
      {
        title: 'Cara Mengukur yang Benar',
        detail: 'Duduk tenang minimal 5 menit, punggung bersandar, kaki rata di lantai, dan manset sejajar jantung.',
      },
      {
        title: 'Target Tekanan Darah',
        detail: 'Umumnya < 140/90 mmHg (atau < 130/80 mmHg sesuai arahan klinis dokter pada kondisi tertentu).',
      },
      {
        title: 'Jadwal Kontrol',
        detail: 'Bawa catatan hasil pengukuran harian setiap kali kontrol ke Puskesmas atau dokter keluarga.',
      },
      {
        title: 'Dukungan Keluarga',
        detail: 'Libatkan anggota keluarga untuk mengingatkan jadwal minum obat dan pola makan rendah garam.',
      },
    ],
    Icon: Activity,
    Illustration: BloodPressureMonitorIllustration,
  },
];

export const Step4_Education: React.FC<Step4Props> = ({ respondentCode, onNext, onBack }) => {
  const [activeTab, setActiveTab] = useState<'modul' | 'chatbot'>('modul');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatLog, setChatLog] = useState('');
  const [expandedModul, setExpandedModul] = useState<string | null>('modul-1');
  const [openedModules, setOpenedModules] = useState<Record<string, boolean>>({ 'modul-1': true });

  const handleToggleModul = (id: string) => {
    const next = expandedModul === id ? null : id;
    setExpandedModul(next);
    if (next) {
      setOpenedModules((prev) => ({ ...prev, [next]: true }));
    }
  };

  const handleChatUpdate = useCallback((messages: ChatMessage[], log: string) => {
    setChatMessages(messages);
    setChatLog(log);
  }, []);

  const handleSubmit = () => {
    onNext({
      messages: chatMessages,
      log: chatLog,
    });
  };

  const reviewedCount = Object.values(openedModules).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="flex justify-center">
            <TensiCareLogo size="md" showTagline />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
            Edukasi Hipertensi &amp; Tanya Jawab AI
          </h1>
          <p className="text-sm sm:text-base text-[#6B7476]">
            Tahap 4: Pelajari 4 modul inti dan gunakan asisten edukasi TensiCare (
            <span className="font-mono font-semibold text-[#1B4D4A]">{respondentCode}</span>)
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-8 space-y-6">
          <div className="sticky top-[46px] z-30 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 px-5 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl space-y-3">
            <ResearchProgress currentStep={4} />

            {/* Segmented Tab Switcher */}
            <div
              role="tablist"
              aria-label="Pilihan mode belajar Tahap 4"
              className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'modul'}
                onClick={() => setActiveTab('modul')}
                className={`tc-press min-h-[42px] px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 ${
                  activeTab === 'modul'
                    ? 'bg-[#2A7B76] text-white shadow-sm'
                    : 'text-[#6B7476] hover:text-[#1B4D4A] hover:bg-white'
                }`}
              >
                <BookOpen size={17} aria-hidden="true" className="shrink-0" />
                <span className="truncate">
                  <span className="sm:hidden">Modul</span>
                  <span className="hidden sm:inline">Modul Edukasi</span>{' '}
                  (<span className="font-mono">{reviewedCount}/{LEARNING_MODULES.length}</span>)
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'chatbot'}
                onClick={() => setActiveTab('chatbot')}
                className={`tc-press min-h-[42px] px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 ${
                  activeTab === 'chatbot'
                    ? 'bg-[#2A7B76] text-white shadow-sm'
                    : 'text-[#6B7476] hover:text-[#1B4D4A] hover:bg-white'
                }`}
              >
                <Bot size={17} aria-hidden="true" className="shrink-0" />
                <span className="truncate">
                  <span className="sm:hidden">Chatbot AI</span>
                  <span className="hidden sm:inline">Tanya Chatbot AI</span>{' '}
                  (<span className="font-mono">{chatMessages.length}</span>)
                </span>
              </button>
            </div>
          </div>

          {/* Tab 1: 4 Education Modules with Smooth CSS Grid Accordions */}
          {activeTab === 'modul' && (
            <div key="tab-modul" className="tc-panel-enter space-y-4">
              <div className="p-4 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-[#24353B]">
                  <strong className="text-[#1B4D4A]">Panduan belajar:</strong> Buka dan pahami keempat modul di bawah ini, lalu lanjutkan bertanya pada tab Chatbot AI bila diperlukan.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('chatbot')}
                  className="tc-btn-secondary px-4 py-2 text-xs whitespace-nowrap shrink-0"
                >
                  <Bot size={15} aria-hidden="true" />
                  <span>Buka Chatbot AI</span>
                </button>
              </div>

              {LEARNING_MODULES.map((modul) => {
                const isExpanded = expandedModul === modul.id;
                const isReviewed = Boolean(openedModules[modul.id]);
                const { Icon, Illustration } = modul;

                return (
                  <div
                    key={modul.id}
                    className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                      isExpanded
                        ? 'border-[#2A7B76]/45 bg-white shadow-sm'
                        : 'border-[#E4E9E5] bg-white hover:border-[#2A7B76]/35'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => handleToggleModul(modul.id)}
                      className="tc-press w-full p-4 sm:p-5 bg-[#FAF8F5] hover:bg-[#EAF5F0] flex items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-11 h-11 rounded-2xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center shrink-0">
                          <Icon size={20} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-bold text-base sm:text-lg text-[#1B4D4A] font-heading">
                              {modul.title}
                            </h2>
                            {isReviewed && (
                              <span className="tc-pill-pop inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E7F5EC] text-[#18794E] text-[11px] font-semibold">
                                <CheckCircle2 size={12} aria-hidden="true" />
                                <span>Dibuka</span>
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-[#6B7476] mt-0.5 leading-relaxed">
                            {modul.description}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        className={`text-[#2A7B76] shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div className="tc-accordion-grid" data-open={isExpanded ? 'true' : 'false'}>
                      <div className="tc-accordion-inner">
                        <div className="p-5 sm:p-6 border-t border-[#E4E9E5] bg-white space-y-5">
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                            <div className="md:col-span-7 space-y-3">
                              <p className="text-sm text-[#24353B] leading-relaxed bg-[#EAF5F0] border border-[#DCECE5] rounded-2xl p-4">
                                {modul.summary}
                              </p>
                            </div>
                            <div className="md:col-span-5 max-w-[240px] mx-auto w-full">
                              <Illustration />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {modul.sections.map((section) => (
                              <div
                                key={section.title}
                                className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] flex items-start gap-3"
                              >
                                <CheckCircle2
                                  size={18}
                                  className="text-[#18794E] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <div>
                                  <h3 className="text-sm font-bold text-[#1B4D4A] mb-1">
                                    {section.title}
                                  </h3>
                                  <p className="text-xs sm:text-sm text-[#6B7476] leading-relaxed">
                                    {section.detail}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab 2: Embedded Chatbot */}
          {activeTab === 'chatbot' && (
            <ChatBot
              respondentCode={respondentCode}
              onMessagesUpdate={handleChatUpdate}
            />
          )}

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[#E4E9E5]">
            <button
              type="button"
              onClick={onBack}
              className="tc-btn-secondary flex-1 py-3"
            >
              <ArrowLeft size={17} aria-hidden="true" />
              <span>Kembali ke Pretest</span>
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="tc-btn-primary flex-1 py-3"
            >
              <span>Lanjut ke Langkah 5: Posttest &amp; SUS</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step4_Education;
