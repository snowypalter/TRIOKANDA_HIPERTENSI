import React, { useState } from 'react';

interface DesignSystemShowcaseProps {
  onBackToApp?: () => void;
}

export const DesignSystemShowcase: React.FC<DesignSystemShowcaseProps> = ({ onBackToApp }) => {
  const [copiedColor, setCopiedColor] = useState('');
  const [testSys, setTestSys] = useState(120);
  const [testDia, setTestDia] = useState(80);

  const colors = [
    { name: 'Warm Alabaster', hex: '#F7F7F4', role: 'Background Utama', text: '#27272A', border: true },
    { name: 'Pure White', hex: '#FFFFFF', role: 'Card / Surface', text: '#27272A', border: true },
    { name: 'Deep Sage Green', hex: '#2E5A44', role: 'Primary Brand & Button', text: '#FFFFFF', border: false },
    { name: 'Forest Night', hex: '#234534', role: 'Primary Hover State', text: '#FFFFFF', border: false },
    { name: 'Pale Sage', hex: '#ECFDF5', role: 'Secondary / Accent Pill', text: '#2E5A44', border: true },
    { name: 'Charcoal Text', hex: '#27272A', role: 'Teks Utama (Heading & Body)', text: '#FFFFFF', border: false },
    { name: 'Slate Muted', hex: '#52525B', role: 'Teks Sekunder (Caption)', text: '#FFFFFF', border: false },
    { name: 'Slate Border', hex: '#E2E8F0', role: 'Border Halus Kartu', text: '#27272A', border: true },
  ];

  const bpIndicators = [
    { label: 'Normal (<120/80)', text: '#16A34A', bg: '#DCFCE7', range: 'Sistolik < 120 dan Diastolik < 80 mmHg' },
    { label: 'Pra-hipertensi', text: '#D97706', bg: '#FEF3C7', range: 'Sistolik 120-139 atau Diastolik 80-89 mmHg' },
    { label: 'Hipertensi / Peringatan', text: '#E11D48', bg: '#FFE4E6', range: 'Sistolik ≥ 140 atau Diastolik ≥ 90 mmHg' },
  ];

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(''), 1500);
  };

  const getDynamicStatus = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) {
      return { label: 'Normal (<120/80)', text: '#16A34A', bg: '#DCFCE7' };
    }
    if ((sys >= 120 && sys <= 139) || (dia >= 80 && dia <= 89)) {
      return { label: 'Pra-hipertensi', text: '#D97706', bg: '#FEF3C7' };
    }
    return { label: 'Tinggi / Peringatan', text: '#E11D48', bg: '#FFE4E6' };
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#27272A] font-sans antialiased p-6 sm:p-10 max-w-7xl mx-auto space-y-12">
      
      {/* Header Showcase */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E2E8F0] gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-bold mb-2">
            <span>🎨 UI/UX DESIGN SYSTEM &amp; WIREFRAME PLAYGROUND</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#27272A] font-heading">
            TensiCare UI Kit &amp; Design System
          </h1>
          <p className="text-sm text-[#52525B] mt-1">
            Gunakan panduan komponen ini untuk merancang, memodifikasi, dan mempercantik antarmuka web TensiCare.
          </p>
        </div>

        {onBackToApp && (
          <button
            onClick={onBackToApp}
            className="px-5 py-2.5 rounded-full bg-[#2E5A44] hover:bg-[#234534] text-white text-xs font-semibold shadow-xs transition"
          >
            &larr; Kembali ke Website Utama
          </button>
        )}
      </div>

      {/* 1. PALET WARNA (COLOR SWATCHES) */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#27272A] font-heading flex items-center space-x-2">
          <span>1. Palet Warna (Color Palette)</span>
        </h2>
        <p className="text-xs text-[#52525B]">Klik pada kartu warna untuk menyalin kode hex secara instan.</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {colors.map((c) => (
            <div
              key={c.hex}
              onClick={() => copyToClipboard(c.hex)}
              className="rounded-2xl p-4 shadow-sm cursor-pointer hover:scale-105 transition transform relative flex flex-col justify-between h-32"
              style={{
                backgroundColor: c.hex,
                border: c.border ? '1px solid #E2E8F0' : 'none',
                color: c.text,
              }}
            >
              <div>
                <span className="font-bold text-xs block">{c.name}</span>
                <span className="text-[10px] opacity-80">{c.role}</span>
              </div>
              <div className="flex items-center justify-between font-mono text-xs">
                <span>{c.hex}</span>
                <span className="text-[10px] uppercase font-bold">{copiedColor === c.hex ? '✓ Tersalin!' : 'Copy'}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. INDIKATOR STATUS KLINIS */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#27272A] font-heading">
          2. Indikator Status Tekanan Darah (Klinis)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {bpIndicators.map((bp) => (
            <div
              key={bp.label}
              className="p-5 rounded-2xl border shadow-2xs space-y-2"
              style={{ backgroundColor: bp.bg, borderColor: `${bp.text}33` }}
            >
              <div className="font-extrabold text-sm" style={{ color: bp.text }}>
                {bp.label}
              </div>
              <div className="text-xs text-[#52525B] leading-relaxed">{bp.range}</div>
            </div>
          ))}
        </div>

        {/* Dynamic Simulator */}
        <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-[#27272A]">Simulasi Interaktif Status Tekanan Darah:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Sistolik: {testSys} mmHg</span>
                <span className="text-[#52525B]">Normal: &lt;120</span>
              </div>
              <input
                type="range"
                min="90"
                max="200"
                value={testSys}
                onChange={(e) => setTestSys(Number(e.target.value))}
                className="w-full accent-[#2E5A44]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Diastolik: {testDia} mmHg</span>
                <span className="text-[#52525B]">Normal: &lt;80</span>
              </div>
              <input
                type="range"
                min="50"
                max="130"
                value={testDia}
                onChange={(e) => setTestDia(Number(e.target.value))}
                className="w-full accent-[#2E5A44]"
              />
            </div>
          </div>

          <div
            className="p-4 rounded-xl border text-center font-bold text-sm transition-all"
            style={{
              backgroundColor: getDynamicStatus(testSys, testDia).bg,
              color: getDynamicStatus(testSys, testDia).text,
              borderColor: `${getDynamicStatus(testSys, testDia).text}44`,
            }}
          >
            Hasil Pengukuran: {testSys}/{testDia} mmHg &bull; Status: {getDynamicStatus(testSys, testDia).label}
          </div>
        </div>
      </section>

      {/* 3. TIPOGRAFI (TYPOGRAPHY SPECIFICATION) */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#27272A] font-heading">
          3. Hierarki Tipografi (Plus Jakarta Sans &amp; DM Sans)
        </h2>
        <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-6">
          <div className="border-b border-[#E2E8F0] pb-4">
            <span className="text-[10px] font-mono text-[#52525B] uppercase block">Display H1 (Plus Jakarta Sans 64px / 800)</span>
            <div className="text-4xl sm:text-5xl font-extrabold text-[#27272A] font-heading">
              Kenali Hipertensi, Pahami Obatnya.
            </div>
          </div>
          <div className="border-b border-[#E2E8F0] pb-4">
            <span className="text-[10px] font-mono text-[#52525B] uppercase block">Heading H2 (Plus Jakarta Sans 36px / 700)</span>
            <div className="text-2xl sm:text-3xl font-bold text-[#27272A] font-heading">
              Ensiklopedia 6 Golongan Obat Antihipertensi
            </div>
          </div>
          <div className="border-b border-[#E2E8F0] pb-4">
            <span className="text-[10px] font-mono text-[#52525B] uppercase block">Section Title H3 (Plus Jakarta Sans 20px / 700)</span>
            <div className="text-lg sm:text-xl font-bold text-[#27272A] font-heading">
              Panduan Kepatuhan &amp; Pola Makan Sehat (Diet DASH)
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#52525B] uppercase block">Body Base (DM Sans 14px / 400 - Leading 1.6)</span>
            <p className="text-sm text-[#52525B] leading-relaxed max-w-3xl">
              Hipertensi adalah kondisi kronis yang terkontrol oleh obat. Menjaga jam minum obat yang konsisten dan membatasi asupan natrium kurang dari 2000 mg per hari sangat penting untuk mencegah komplikasi kardiovaskular.
            </p>
          </div>
        </div>
      </section>

      {/* 4. BUTTONS & INTERACTIVE PILLS */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#27272A] font-heading">
          4. Varian Tombol &amp; Pill Aksen
        </h2>
        <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <button className="px-6 py-3 rounded-full bg-[#2E5A44] hover:bg-[#234534] text-white text-xs font-semibold shadow-xs transition">
              Primary Button (#2E5A44)
            </button>
            <button className="px-6 py-3 rounded-full bg-white hover:bg-neutral-50 border border-[#E2E8F0] text-[#2E5A44] text-xs font-semibold shadow-2xs transition">
              Secondary Button
            </button>
            <button className="px-5 py-2.5 rounded-full bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#2E5A44] text-xs font-bold border border-[#2E5A44]/20 transition">
              Accent Pill Button
            </button>
            <button className="px-4 py-2 rounded-xl text-xs font-medium text-[#52525B] hover:text-[#27272A] hover:bg-neutral-100 transition">
              Ghost / Link Action
            </button>
            <button className="px-6 py-3 rounded-full bg-neutral-300 text-neutral-500 text-xs font-semibold cursor-not-allowed">
              Disabled State
            </button>
          </div>
        </div>
      </section>

      {/* 5. BENTO SURFACE & CARD ELEVATION */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#27272A] font-heading">
          5. Varian Surface &amp; Elevasi Bento Card
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition">
            <span className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#2E5A44] flex items-center justify-center font-bold text-xs mb-3">
              01
            </span>
            <h4 className="font-bold text-sm text-[#27272A] mb-1 font-heading">Standard Bento Surface</h4>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Menggunakan latar `#FFFFFF`, border halus `#E2E8F0`, sudut `rounded-2xl`, dan shadow lembut.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#ECFDF5] border border-[#2E5A44]/20 shadow-2xs">
            <span className="w-8 h-8 rounded-xl bg-white text-[#2E5A44] flex items-center justify-center font-bold text-xs mb-3 shadow-2xs">
              02
            </span>
            <h4 className="font-bold text-sm text-[#2E5A44] mb-1 font-heading">Highlighted Bento Accent</h4>
            <p className="text-xs text-[#27272A] leading-relaxed">
              Menggunakan latar `#ECFDF5` untuk menyorot informasi kunci atau tips penting pasien.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F7F4] border border-[#E2E8F0] shadow-inner">
            <span className="w-8 h-8 rounded-xl bg-white text-[#52525B] flex items-center justify-center font-bold text-xs mb-3 border border-[#E2E8F0]">
              03
            </span>
            <h4 className="font-bold text-sm text-[#27272A] mb-1 font-heading">Nested Sub-surface</h4>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Menggunakan latar `#F7F7F4` di dalam kartu putih untuk membuat hierarki kedalaman (depth).
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default DesignSystemShowcase;
