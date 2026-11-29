import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import { YoungAdultPairIllustration } from '../components/brand/InclusiveCharacters';
import ResearchProgress from '../components/research/ResearchProgress';

interface Step1Props {
  onNext: (respondentCode: string) => void;
  initialCode?: string;
}

export const Step1_InformedConsent: React.FC<Step1Props> = ({ onNext, initialCode = '' }) => {
  const [respondentCode, setRespondentCode] = useState(initialCode);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  const validateCode = (code: string): boolean => {
    // Format: RO-XXX (3 digits)
    const pattern = /^RO-\d{3}$/;
    return pattern.test(code);
  };

  const normalizedCode = respondentCode.trim().toUpperCase();
  const isCodeValid = validateCode(normalizedCode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!normalizedCode) {
      setError('Kode Responden harus diisi.');
      return;
    }

    if (!isCodeValid) {
      setError('Format kode tidak valid. Gunakan format RO-001, RO-002, dst.');
      return;
    }

    if (!agreed) {
      setError('Anda harus menyetujui Informed Consent terlebih dahulu.');
      return;
    }

    onNext(normalizedCode);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="flex justify-center">
            <TensiCareLogo size="lg" showTagline />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
            Persetujuan Partisipasi Penelitian
          </h1>
          <p className="text-sm sm:text-base text-[#6B7476]">
            Tahap 1: Penjelasan penelitian dan persetujuan sukarela responden (Informed Consent)
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-8 space-y-7">
          <div className="sticky top-[46px] z-30 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 px-5 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl">
            <ResearchProgress currentStep={1} />
          </div>

          {/* Consent Intro + Inclusive Illustration */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-[#EAF5F0] border border-[#DCECE5] rounded-2xl p-5">
            <div className="md:col-span-7 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2A7B76]">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Informasi Penelitian TensiCare</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#1B4D4A] font-heading">
                Persetujuan Kesediaan Menjadi Responden
              </h2>
              <p className="text-xs sm:text-sm text-[#24353B] leading-relaxed">
                Hipertensi dapat dialami orang dewasa dari berbagai kelompok usia. Bacalah ringkasan protokol di bawah ini dengan tenang sebelum mengisi kode responden.
              </p>
            </div>
            <div className="md:col-span-5 max-w-[250px] mx-auto w-full">
              <YoungAdultPairIllustration />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Informed Consent Document Details */}
            <div className="rounded-2xl border border-[#E4E9E5] bg-[#FAF8F5] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1B4D4A]">
                <FileText size={18} className="text-[#2A7B76]" aria-hidden="true" />
                <span>Ringkasan Protokol Penelitian</span>
              </div>

              <div className="text-sm text-[#24353B] space-y-3 leading-relaxed">
                <p>
                  <strong className="text-[#1B4D4A]">Tujuan Penelitian:</strong> Penelitian ini dilakukan untuk mengevaluasi efektivitas platform edukasi hipertensi (TensiCare) dalam meningkatkan pengetahuan dan kesadaran pasien tentang pengobatan antihipertensi.
                </p>

                <div>
                  <p className="font-semibold text-[#1B4D4A] mb-2">Prosedur yang Akan Anda Ikuti:</p>
                  <ul className="space-y-1.5 text-[#6B7476]">
                    {[
                      'Mengisi kuesioner pretest sebelum edukasi',
                      'Mempelajari 4 modul edukasi hipertensi',
                      'Menggunakan fitur chatbot untuk tanya-jawab',
                      'Mengisi kuesioner posttest dan System Usability Scale (SUS)',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-[#18794E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl bg-white border border-[#E4E9E5] p-3.5 flex items-start gap-2.5">
                    <Clock size={17} className="text-[#2A7B76] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs leading-relaxed">
                      <span className="font-bold text-[#1B4D4A] block">Waktu yang Dibutuhkan</span>
                      <span className="text-[#6B7476]">Kurang lebih 60–90 menit</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-[#E4E9E5] p-3.5 flex items-start gap-2.5">
                    <Lock size={17} className="text-[#2A7B76] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs leading-relaxed">
                      <span className="font-bold text-[#1B4D4A] block">Kerahasiaan &amp; Sukarela</span>
                      <span className="text-[#6B7476]">Data anonim untuk riset; Anda bebas berhenti kapan saja.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Respondent Code Input with Live Format Feedback */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="respondent-code-input"
                  className="block text-sm font-bold text-[#1B4D4A]"
                >
                  Kode Responden <span className="text-[#B4233C]">*</span>
                </label>
                {isCodeValid && (
                  <span className="tc-pill-pop inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E7F5EC] text-[#18794E] border border-[#18794E]/25 text-xs font-semibold">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    <span>Format RO-XXX valid</span>
                  </span>
                )}
              </div>
              <input
                id="respondent-code-input"
                type="text"
                value={respondentCode}
                onChange={(e) => {
                  setRespondentCode(e.target.value.toUpperCase());
                  if (error) setError('');
                }}
                placeholder="Contoh: RO-001"
                autoComplete="off"
                aria-invalid={Boolean(error)}
                className={`tc-input font-mono text-base tracking-wide ${
                  isCodeValid ? 'border-[#18794E]/50' : ''
                }`}
                aria-describedby="respondent-code-hint"
              />
              <p id="respondent-code-hint" className="text-xs text-[#6B7476] mt-1.5">
                Masukkan kode responden dengan format <span className="font-mono font-semibold text-[#1B4D4A]">RO-XXX</span> (3 digit angka, contoh: RO-001, RO-002).
              </p>
            </div>

            {/* Agree Checkbox */}
            <label
              htmlFor="informed-consent-agree"
              className={`tc-press flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer min-h-[52px] ${
                agreed
                  ? 'bg-[#EAF5F0] border-[#2A7B76]/50'
                  : 'bg-[#FAF8F5] border-[#E4E9E5] hover:bg-[#EAF5F0]/60'
              }`}
            >
              <input
                id="informed-consent-agree"
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (error) setError('');
                }}
                className="mt-0.5 w-5 h-5 rounded border-[#C9D3C9] text-[#2A7B76] accent-[#2A7B76] shrink-0"
              />
              <span className="text-sm text-[#24353B] leading-relaxed">
                Saya telah membaca penjelasan di atas dan menyetujui untuk berpartisipasi dalam penelitian ini secara sukarela.
              </span>
            </label>

            {/* Error Alert */}
            {error && (
              <div
                key={error}
                role="alert"
                className="tc-alert-enter tc-shake p-3.5 rounded-2xl bg-[#FDECEF] border border-[#B4233C]/25 text-[#8B1A2E] text-sm flex items-center gap-2.5"
              >
                <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!agreed || !respondentCode.trim()}
              className="tc-btn-primary w-full py-3.5 text-sm sm:text-base"
            >
              <span>Lanjut ke Langkah 2: Profil Responden</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <footer className="text-center text-xs sm:text-sm text-[#6B7476] flex items-center justify-center gap-2">
          <Phone size={14} className="text-[#2A7B76]" aria-hidden="true" />
          <span>Butuh penjelasan mengenai penelitian? Hubungi tim peneliti melalui kontak resmi Puskesmas/peneliti.</span>
        </footer>
      </div>
    </div>
  );
};

export default Step1_InformedConsent;
