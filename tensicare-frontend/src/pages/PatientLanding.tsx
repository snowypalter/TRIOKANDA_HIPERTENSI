import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  HeartPulse,
  Leaf,
  Menu,
  Pill,
  ShieldCheck,
  X,
} from 'lucide-react';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ThemeToggle from '../components/ui/ThemeToggle';
import {
  BloodPressureMonitorIllustration,
  HypertensionHeartIllustration,
  MedicationGuideIllustration,
  PatientEducationIllustration,
} from '../components/brand/MedicalIllustrations';
import {
  MiddleAgedPatientIllustration,
  SeniorCoupleIllustration,
  YoungAdultPairIllustration,
} from '../components/brand/InclusiveCharacters';
import RevealSection from '../components/motion/RevealSection';

interface PatientLandingProps {
  onStartResearch?: () => void;
  onExploreModules?: () => void;
  onBack?: () => void;
}

const PATIENT_SECTIONS = [
  'patient-overview',
  'patient-ages',
  'patient-features',
  'patient-benefits',
] as const;

const PatientLanding: React.FC<PatientLandingProps> = ({
  onStartResearch,
  onExploreModules,
  onBack,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('patient-overview');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 }
    );

    PATIENT_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#24353B]">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 shrink-0">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="tc-press inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full border border-[#E4E9E5] text-xs font-semibold text-[#6B7476] hover:text-[#1B4D4A] hover:bg-[#EAF5F0] whitespace-nowrap"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Beranda</span>
                </button>
              )}
              <TensiCareLogo size="md" subtitle="Portal Pasien · Pahami. Peduli. Kendalikan." />
            </div>

            <nav aria-label="Navigasi portal pasien" className="hidden md:flex items-center gap-1 text-sm font-medium text-[#6B7476]">
              {[
                { id: 'patient-overview', label: 'Panduan' },
                { id: 'patient-features', label: 'Layanan Edukasi' },
                { id: 'patient-benefits', label: 'Manfaat' },
              ].map((nav) => {
                const isActive = activeSection === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => scrollToSection(nav.id)}
                    className={`tc-press px-3.5 py-2 rounded-full whitespace-nowrap ${
                      isActive
                        ? 'bg-[#EAF5F0] text-[#1B4D4A] font-semibold'
                        : 'hover:text-[#1B4D4A] hover:bg-[#EAF5F0]/70'
                    }`}
                  >
                    {nav.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <ThemeToggle compactOnMobile />
              {onStartResearch && (
                <button
                  type="button"
                  onClick={onStartResearch}
                  className="hidden md:inline-flex tc-btn-primary text-sm px-5 py-2 whitespace-nowrap"
                >
                  <span>Mulai Program Penelitian</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={isMenuOpen}
                className="tc-press md:hidden w-11 h-11 rounded-full border border-[#E4E9E5] flex items-center justify-center text-[#1B4D4A]"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="tc-panel-enter md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto pb-4 pt-2 border-t border-[#E4E9E5] space-y-2">
              <button
                type="button"
                onClick={() => scrollToSection('patient-overview')}
                className="tc-press block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#EAF5F0]"
              >
                Panduan Pasien
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('patient-ages')}
                className="tc-press block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#EAF5F0]"
              >
                Lintas Usia
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('patient-features')}
                className="tc-press block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#EAF5F0]"
              >
                Layanan Edukasi
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('patient-benefits')}
                className="tc-press block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#EAF5F0]"
              >
                Manfaat
              </button>
              {onStartResearch && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onStartResearch();
                  }}
                  className="tc-btn-primary w-full text-sm mt-2"
                >
                  <span>Mulai Program Penelitian</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Sticky Patient Sub-Navigation Bar */}
      <div className="sticky top-16 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E4E9E5]">
        <nav
          aria-label="Sub-navigasi portal pasien"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto"
        >
          {[
            { id: 'patient-overview', step: '01', label: 'Panduan & Klasifikasi' },
            { id: 'patient-ages', step: '02', label: 'Lintas Usia' },
            { id: 'patient-features', step: '03', label: 'Layanan Edukasi' },
            { id: 'patient-benefits', step: '04', label: 'Manfaat Terapi' },
          ].map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'location' : undefined}
                onClick={() => scrollToSection(item.id)}
                className={`tc-press inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition ${
                  isActive
                    ? 'bg-[#2A7B76] border-[#2A7B76] text-white shadow-2xs'
                    : 'bg-white border-[#E4E9E5] text-[#6B7476] hover:text-[#1B4D4A] hover:bg-[#EAF5F0]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? 'text-[#DCECE5]' : 'text-[#2A7B76]'
                  }`}
                >
                  {item.step}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Hero Section */}
      <section id="patient-overview" className="scroll-mt-32 py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="tc-hero-enter lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5F0] border border-[#DCECE5] text-[#1B4D4A] text-xs font-semibold">
              <HeartPulse size={15} className="text-[#2A7B76]" aria-hidden="true" />
              <span>Pendamping Edukasi Pasien Hipertensi</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1B4D4A] font-heading leading-tight">
              Pahami Tekanan Darah &amp; Cara Minum Obat dengan Benar
            </h1>

            <p className="text-base text-[#6B7476] leading-relaxed">
              TensiCare mendampingi pasien dewasa muda, paruh baya, hingga lansia beserta keluarga untuk memahami hipertensi, jadwal aman konsumsi obat, dan pola hidup sehat secara bertahap.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              {onStartResearch && (
                <button
                  type="button"
                  onClick={onStartResearch}
                  className="tc-btn-primary px-6 py-3 text-sm sm:text-base"
                >
                  <span>Mulai Alur Edukasi &amp; Riset</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              )}
              {onExploreModules && (
                <button
                  type="button"
                  onClick={onExploreModules}
                  className="tc-btn-secondary px-6 py-3 text-sm sm:text-base"
                >
                  <BookOpen size={17} aria-hidden="true" />
                  <span>Pelajari Modul Edukasi</span>
                </button>
              )}
            </div>

            {/* Verified Platform Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              {[
                { label: '4 Modul Inti', desc: 'Hipertensi, obat, diet DASH & pantau tensi' },
                { label: 'Asisten RAG AI', desc: 'Tanya jawab dengan rujukan dokumen medis' },
                { label: 'Alur Terstruktur', desc: 'Consent, profil, pretest, edukasi, posttest' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="tc-interactive-card rounded-2xl bg-white border border-[#E4E9E5] p-3.5 shadow-2xs"
                >
                  <p className="text-sm font-bold text-[#1B4D4A]">{item.label}</p>
                  <p className="text-xs text-[#6B7476] mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="tc-hero-enter-delay lg:col-span-6">
            <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E9E5]">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2A7B76]">
                    Referensi Edukasi Klinis
                  </p>
                  <h2 className="text-lg font-bold text-[#1B4D4A] font-heading">
                    Klasifikasi Tekanan Darah Umum
                  </h2>
                </div>
                <Activity size={20} className="text-[#2A7B76]" aria-hidden="true" />
              </div>

              <HypertensionHeartIllustration />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl bg-[#E7F5EC] border border-[#18794E]/25 p-3.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#18794E] mb-1">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>Target Normal Umum</span>
                  </div>
                  <p className="text-[#1B4D4A] font-bold font-mono tabular-nums">
                    &lt; 120 / 80 mmHg
                  </p>
                  <p className="text-[#6B7476] mt-0.5">
                    Tetap jaga pola makan rendah garam dan minum obat sesuai resep dokter.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFF4D6] border border-[#A15C07]/25 p-3.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#A15C07] mb-1">
                    <ShieldCheck size={15} aria-hidden="true" />
                    <span>Ambang Waspada Hipertensi</span>
                  </div>
                  <p className="text-[#4A2B04] font-bold font-mono tabular-nums">
                    &ge; 140 / 90 mmHg
                  </p>
                  <p className="text-[#6B7476] mt-0.5">
                    Periksakan ke Puskesmas/dokter secara berkala untuk evaluasi terapi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusive Multi-Generational Context */}
      <section id="patient-ages" className="scroll-mt-32 py-10 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2A7B76]">
              Hipertensi Lintas Kelompok Usia
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B4D4A] font-heading">
              Edukasi Kesehatan Jantung untuk Semua Usia Dewasa
            </h2>
            <p className="text-sm text-[#6B7476]">
              Baik dewasa muda yang ingin mencegah risiko sejak dini, usia produktif yang bekerja aktif, maupun lansia yang rutin minum obat—semuanya mendapat panduan praktis yang mudah dipahami.
            </p>
          </div>
          <RevealSection stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-4 space-y-3">
              <YoungAdultPairIllustration />
              <p className="text-sm font-bold text-[#1B4D4A]">Dewasa Muda</p>
              <p className="text-xs text-[#6B7476]">Deteksi dini faktor risiko dan pembatasan natrium harian.</p>
            </div>
            <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-4 space-y-3">
              <MiddleAgedPatientIllustration />
              <p className="text-sm font-bold text-[#1B4D4A]">Usia Produktif</p>
              <p className="text-xs text-[#6B7476]">Pengukuran tensi mandiri rutin dan manajemen stres kerja.</p>
            </div>
            <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-4 space-y-3">
              <SeniorCoupleIllustration />
              <p className="text-sm font-bold text-[#1B4D4A]">Lansia &amp; Pendamping</p>
              <p className="text-xs text-[#6B7476]">Kepatuhan jadwal obat harian bersama dukungan keluarga.</p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Patient Features */}
      <section id="patient-features" className="scroll-mt-32 py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1B4D4A] font-heading">
            Materi &amp; Fitur untuk Pasien
          </h2>
          <p className="text-sm sm:text-base text-[#6B7476]">
            Dirancang agar mudah dibaca oleh pasien maupun keluarga pendamping di rumah.
          </p>
        </div>

        <RevealSection stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Belajar Interaktif 4 Modul',
              desc: 'Mengenal hipertensi, pola hidup sehat DASH, aturan minum obat antihipertensi, dan cara memantau tekanan darah.',
              Icon: BookOpen,
              Illustration: PatientEducationIllustration,
            },
            {
              title: 'Panduan Obat Antihipertensi',
              desc: 'Penjelasan mekanisme kerja, waktu minum yang tepat, serta hal yang perlu diwaspadai dari tiap golongan obat.',
              Icon: Pill,
              Illustration: MedicationGuideIllustration,
            },
            {
              title: 'Cara Mengukur Tensi yang Benar',
              desc: 'Langkah persiapan duduk tenang, posisi lengan sejajar jantung, serta pencatatan hasil di rumah.',
              Icon: Activity,
              Illustration: BloodPressureMonitorIllustration,
            },
            {
              title: 'Tanya Jawab Chatbot & Evaluasi',
              desc: 'Saat backend AI terhubung, pasien dapat mengajukan pertanyaan dan melihat rujukan dokumen medisnya.',
              Icon: Bot,
              Illustration: HypertensionHeartIllustration,
            },
          ].map(({ title, desc, Icon, Illustration }) => (
            <article
              key={title}
              className="tc-interactive-card bg-white rounded-3xl border border-[#E4E9E5] p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row gap-5 items-center"
            >
              <div className="w-full sm:w-44 shrink-0">
                <Illustration />
              </div>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#2A7B76]">
                  <Icon size={16} aria-hidden="true" />
                  <span>EDUKASI PASIEN</span>
                </div>
                <h3 className="text-lg font-bold text-[#1B4D4A] font-heading">{title}</h3>
                <p className="text-sm text-[#6B7476] leading-relaxed">{desc}</p>
              </div>
            </article>
          ))}
        </RevealSection>
      </section>

      {/* Benefits Section */}
      <section id="patient-benefits" className="scroll-mt-32 py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-[#1B4D4A] text-white p-6 sm:p-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Mengapa Memahami Pengobatan Hipertensi Itu Penting?
            </h2>
            <p className="text-sm sm:text-base text-[#DCECE5]">
              Pengetahuan yang tepat membantu Anda minum obat secara teratur dan mencegah komplikasi jangka panjang.
            </p>
          </div>

          <RevealSection stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Kepatuhan Jadwal Obat Terjaga',
                desc: 'Memahami alasan obat diminum setiap hari meski tekanan darah sudah terasa membaik.',
                Icon: Pill,
              },
              {
                title: 'Pola Makan & Gaya Hidup Terarah',
                desc: 'Mengerti batasan garam harian, anjuran buah/sayur kaya kalium, serta olahraga aman.',
                Icon: Leaf,
              },
              {
                title: 'Kesiapan Kontrol ke Puskesmas',
                desc: 'Catatan tekanan darah mandiri membantu dokter menilai respons pengobatan Anda.',
                Icon: ClipboardCheck,
              },
              {
                title: 'Pendampingan Berbasis Pedoman',
                desc: 'Materi disusun merujuk pedoman pelayanan kefarmasian dan penatalaksanaan hipertensi.',
                Icon: ShieldCheck,
              },
            ].map(({ title, desc, Icon }) => (
              <div key={title} className="tc-interactive-card flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="w-11 h-11 rounded-2xl bg-[#2A7B76] flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-[#EAF5F0]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-base mb-1 text-white">{title}</h3>
                  <p className="text-sm text-[#DCECE5] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </RevealSection>

          <div className="pt-2 flex flex-wrap gap-3">
            {onStartResearch && (
              <button
                type="button"
                onClick={onStartResearch}
                className="tc-press min-h-[48px] px-6 py-3 rounded-full bg-[#2A7B76] hover:bg-[#348E88] text-white font-bold text-sm inline-flex items-center gap-2"
              >
                <span>Ikuti Program Penelitian (6 Tahap)</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            )}
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="tc-press min-h-[48px] px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm inline-flex items-center gap-2"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Kembali ke Halaman Utama</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <footer className="border-t border-[#E4E9E5] bg-white py-8 px-4 sm:px-6 mt-8">
        <div className="max-w-6xl mx-auto text-center space-y-2">
          <div className="flex justify-center">
            <TensiCareLogo size="sm" showTagline />
          </div>
          <p className="text-xs text-[#6B7476] max-w-2xl mx-auto leading-relaxed">
            Disclaimer Medis: Platform ini ditujukan untuk edukasi pasien hipertensi dan penelitian kesehatan, bukan pengganti pemeriksaan langsung atau resep dokter.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PatientLanding;
