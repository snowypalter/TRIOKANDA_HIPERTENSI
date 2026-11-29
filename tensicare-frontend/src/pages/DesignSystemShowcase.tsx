import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Palette,
} from 'lucide-react';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ThemeToggle from '../components/ui/ThemeToggle';
import {
  BloodPressureMonitorIllustration,
  ChatbotMedicalIllustration,
  HypertensionHeartIllustration,
  MedicationGuideIllustration,
  PatientEducationIllustration,
  VascularFlowIllustration,
} from '../components/brand/MedicalIllustrations';
import {
  ChatbotMascotAvatar,
  MiddleAgedPatientIllustration,
  SeniorCoupleIllustration,
  YoungAdultPairIllustration,
} from '../components/brand/InclusiveCharacters';
import RevealSection from '../components/motion/RevealSection';

interface DesignSystemShowcaseProps {
  onBackToApp?: () => void;
}

export const DesignSystemShowcase: React.FC<DesignSystemShowcaseProps> = ({ onBackToApp }) => {
  const [copiedColor, setCopiedColor] = useState('');
  const [testSys, setTestSys] = useState(118);
  const [testDia, setTestDia] = useState(76);
  const [demoProgress, setDemoProgress] = useState(75);

  const colors = [
    { name: 'Muted Teal', hex: '#2A7B76', role: 'Brand & Aksi Utama', text: '#FFFFFF', border: false },
    { name: 'Deep Forest', hex: '#1B4D4A', role: 'Heading & Kontras Tinggi', text: '#FFFFFF', border: false },
    { name: 'Warm Ivory', hex: '#FAF8F5', role: 'Latar Utama Halaman', text: '#24353B', border: true },
    { name: 'Pure White', hex: '#FFFFFF', role: 'Permukaan Kartu', text: '#24353B', border: true },
    { name: 'Soft Sage', hex: '#DCECE5', role: 'Aksen Permukaan', text: '#1B4D4A', border: true },
    { name: 'Light Mint', hex: '#EAF5F0', role: 'Panel Edukasi', text: '#1B4D4A', border: true },
    { name: 'Dark Text', hex: '#24353B', role: 'Teks Utama & Body', text: '#FFFFFF', border: false },
    { name: 'Neutral Gray', hex: '#6B7476', role: 'Teks Sekunder', text: '#FFFFFF', border: false },
  ];

  const bpIndicators = [
    {
      label: 'Normal (<120/80 mmHg)',
      text: '#18794E',
      bg: '#E7F5EC',
      range: 'Sistolik < 120 dan Diastolik < 80 mmHg',
      Icon: CheckCircle2,
    },
    {
      label: 'Pra-hipertensi (Waspada)',
      text: '#A15C07',
      bg: '#FFF4D6',
      range: 'Sistolik 120–139 atau Diastolik 80–89 mmHg',
      Icon: AlertTriangle,
    },
    {
      label: 'Hipertensi / Peringatan',
      text: '#B4233C',
      bg: '#FDECEF',
      range: 'Sistolik >= 140 atau Diastolik >= 90 mmHg',
      Icon: AlertCircle,
    },
  ];

  const copyToClipboard = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(''), 1500);
  };

  const getDynamicStatus = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) {
      return { label: 'Normal (<120/80 mmHg)', text: '#18794E', bg: '#E7F5EC', Icon: CheckCircle2 };
    }
    if ((sys >= 120 && sys <= 139) || (dia >= 80 && dia <= 89)) {
      return { label: 'Pra-hipertensi (Waspada)', text: '#A15C07', bg: '#FFF4D6', Icon: AlertTriangle };
    }
    return { label: 'Tinggi / Perlu Konsultasi Medis', text: '#B4233C', bg: '#FDECEF', Icon: AlertCircle };
  };

  const dynamicStatus = getDynamicStatus(testSys, testDia);
  const DynamicIcon = dynamicStatus.Icon;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#24353B] py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <header className="tc-hero-enter flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E4E9E5] gap-4">
          <div className="space-y-2">
            <TensiCareLogo size="md" subtitle="Design System & UI Kit · Pahami. Peduli. Kendalikan." />
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2A7B76]">
              <Palette size={15} aria-hidden="true" />
              <span>Friendly Medical × Editorial Visual Identity</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
              Sistem Desain TensiCare
            </h1>
            <p className="text-sm text-[#6B7476] max-w-2xl">
              Panduan palet warna teal &amp; forest green, tipografi Plus Jakarta Sans / DM Sans / DM Mono, ilustrasi inklusif lintas usia, dan motion system aksesibel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <ThemeToggle />
            {onBackToApp && (
              <button
                type="button"
                onClick={onBackToApp}
                className="tc-btn-primary px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Kembali ke Website Utama</span>
              </button>
            )}
          </div>
        </header>

        {/* 1. Palet Warna */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#1B4D4A] font-heading">
            1. Palet Warna TensiCare
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7476]">
            Klik kartu warna untuk menyalin kode hex.
          </p>

          <RevealSection stagger className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {colors.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => copyToClipboard(c.hex)}
                className="tc-interactive-card rounded-2xl p-4 shadow-2xs text-left flex flex-col justify-between h-32"
                style={{
                  backgroundColor: c.hex,
                  border: c.border ? '1px solid #E4E9E5' : 'none',
                  color: c.text,
                }}
              >
                <div>
                  <span className="font-bold text-sm block">{c.name}</span>
                  <span className="text-xs opacity-85">{c.role}</span>
                </div>
                <div className="flex items-center justify-between font-mono text-xs w-full">
                  <span>{c.hex}</span>
                  <span className="inline-flex items-center gap-1 font-sans font-bold">
                    {copiedColor === c.hex ? (
                      <span className="tc-pill-pop inline-flex items-center gap-1">
                        <Check size={13} />
                        <span>Tersalin</span>
                      </span>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Salin</span>
                      </>
                    )}
                  </span>
                </div>
              </button>
            ))}
          </RevealSection>
        </section>

        {/* 2. Indikator Status Klinis */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#1B4D4A] font-heading">
            2. Indikator Status Tekanan Darah (Warna + Ikon + Teks)
          </h2>
          <RevealSection stagger className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {bpIndicators.map(({ label, text, bg, range, Icon }) => (
              <div
                key={label}
                className="tc-interactive-card p-5 rounded-2xl border shadow-2xs space-y-2"
                style={{ backgroundColor: bg, borderColor: `${text}33` }}
              >
                <div className="flex items-center gap-2 font-bold text-sm" style={{ color: text }}>
                  <Icon size={18} aria-hidden="true" />
                  <span>{label}</span>
                </div>
                <p className="text-xs text-[#24353B] leading-relaxed">{range}</p>
              </div>
            ))}
          </RevealSection>

          {/* Interactive Simulator */}
          <div className="p-6 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs space-y-5">
            <h3 className="font-bold text-base text-[#1B4D4A] font-heading">
              Simulator Contoh Klasifikasi Angka Referensi
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5 tabular-nums">
                  <span>Sistolik: <span className="font-mono">{testSys}</span> mmHg</span>
                  <span className="text-[#6B7476] font-mono">Normal: &lt;120</span>
                </div>
                <input
                  type="range"
                  min="90"
                  max="200"
                  value={testSys}
                  aria-label="Simulasi tekanan sistolik"
                  onChange={(e) => setTestSys(Number(e.target.value))}
                  className="w-full accent-[#2A7B76] cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5 tabular-nums">
                  <span>Diastolik: <span className="font-mono">{testDia}</span> mmHg</span>
                  <span className="text-[#6B7476] font-mono">Normal: &lt;80</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="130"
                  value={testDia}
                  aria-label="Simulasi tekanan diastolik"
                  onChange={(e) => setTestDia(Number(e.target.value))}
                  className="w-full accent-[#2A7B76] cursor-pointer"
                />
              </div>
            </div>

            <div
              key={dynamicStatus.label}
              className="tc-pill-pop p-4 rounded-xl border flex flex-wrap items-center justify-center gap-2 font-bold text-sm font-mono tabular-nums"
              style={{
                backgroundColor: dynamicStatus.bg,
                color: dynamicStatus.text,
                borderColor: `${dynamicStatus.text}44`,
              }}
            >
              <DynamicIcon size={18} aria-hidden="true" />
              <span>
                Contoh Referensi: {testSys}/{testDia} mmHg &bull; {dynamicStatus.label}
              </span>
            </div>
          </div>
        </section>

        {/* 3. Custom SVG Medical & Inclusive Character Illustrations */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#1B4D4A] font-heading">
            3. Koleksi Ilustrasi Medis &amp; Karakter Inklusif Lintas Usia
          </h2>
          <RevealSection stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: 'Jantung Anatomis & Pembuluh', Component: HypertensionHeartIllustration },
              { name: 'Pembuluh Darah', Component: VascularFlowIllustration },
              { name: 'Penggunaan Obat', Component: MedicationGuideIllustration },
              { name: 'Pengukuran Tekanan Darah', Component: BloodPressureMonitorIllustration },
              { name: 'Edukasi Pasien', Component: PatientEducationIllustration },
              { name: 'Chatbot AI & Maskot', Component: ChatbotMedicalIllustration },
              { name: 'Dewasa Muda', Component: YoungAdultPairIllustration },
              { name: 'Pasien Usia Produktif', Component: MiddleAgedPatientIllustration },
              { name: 'Pasangan Lansia', Component: SeniorCoupleIllustration },
            ].map(({ name, Component }) => (
              <div
                key={name}
                className="tc-interactive-card rounded-2xl bg-white border border-[#E4E9E5] p-4 shadow-2xs space-y-3"
              >
                <Component />
                <p className="text-sm font-bold text-[#1B4D4A] text-center">{name}</p>
              </div>
            ))}
          </RevealSection>
        </section>

        {/* 4. Tipografi, Motion & Tombol */}
        <RevealSection className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs space-y-4">
            <h2 className="text-xl font-bold text-[#1B4D4A] font-heading">
              4. Tipografi (Plus Jakarta Sans, DM Sans &amp; DM Mono)
            </h2>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-mono text-[#6B7476]">Heading H1 · Plus Jakarta Sans</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
                  Pahami. Peduli. Kendalikan.
                </p>
              </div>
              <div>
                <span className="text-xs font-mono text-[#6B7476]">Body Text · DM Sans</span>
                <p className="text-sm text-[#6B7476] leading-relaxed">
                  Kepatuhan minum obat antihipertensi pada jam yang konsisten menjaga tekanan darah tetap stabil dan melindungi organ vital.
                </p>
              </div>
              <div>
                <span className="text-xs font-mono text-[#6B7476]">Data Readout · DM Mono</span>
                <p className="text-xl font-bold font-mono text-[#2A7B76] tabular-nums">
                  120 / 80 mmHg &bull; RO-001 &bull; SUS 85.0
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs space-y-5">
            <h2 className="text-xl font-bold text-[#1B4D4A] font-heading">
              5. Varian Tombol, Indikator &amp; Motion System
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="tc-btn-primary">
                Primary Action
              </button>
              <button type="button" className="tc-btn-secondary">
                Secondary Action
              </button>
              <button type="button" disabled className="tc-btn-primary">
                Disabled State
              </button>
            </div>

            {/* Interactive GPU Progress & Typing Preview */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#1B4D4A]">Progres GPU (scaleX): <span className="font-mono">{demoProgress}%</span></span>
                <div className="flex gap-1.5">
                  {[25, 50, 75, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setDemoProgress(val)}
                      className={`tc-press px-2.5 py-1 rounded-lg font-mono text-[11px] border ${
                        demoProgress === val
                          ? 'bg-[#2A7B76] text-white border-[#2A7B76]'
                          : 'bg-white text-[#6B7476] border-[#E4E9E5]'
                      }`}
                    >
                      {val}%
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#DCECE5]/70 overflow-hidden">
                <div
                  className="h-full w-full rounded-full bg-[#2A7B76] tc-progress-fill"
                  style={{ transform: `scaleX(${demoProgress / 100})` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E4E9E5]">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <ChatbotMascotAvatar size={48} />
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#18794E] ring-2 ring-white tc-status-pulse" />
                </div>
                <div className="text-xs text-[#6B7476] space-y-1">
                  <p className="font-bold text-[#1B4D4A]">GPU Motion &amp; Reduced Motion</p>
                  <p>Micro 140–200ms &bull; Panel/Step 220ms &bull; Reveal 380ms</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#EAF5F0] border border-[#DCECE5] text-xs text-[#1B4D4A]">
                <span className="inline-flex gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#2A7B76] tc-typing-dot" />
                  <span className="w-2 h-2 rounded-full bg-[#2A7B76] tc-typing-dot tc-typing-dot-2" />
                  <span className="w-2 h-2 rounded-full bg-[#2A7B76] tc-typing-dot tc-typing-dot-3" />
                </span>
                <span className="font-medium">Typing</span>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </div>
  );
};

export default DesignSystemShowcase;
