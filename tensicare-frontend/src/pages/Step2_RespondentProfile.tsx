import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, ClipboardList, Pill } from 'lucide-react';
import { ResearchParticipant } from '../types';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import { MiddleAgedPatientIllustration } from '../components/brand/InclusiveCharacters';
import ResearchProgress from '../components/research/ResearchProgress';

interface Step2Props {
  respondentCode: string;
  onNext: (participant: ResearchParticipant) => void;
  onBack: () => void;
  initialData?: ResearchParticipant;
}

export const Step2_RespondentProfile: React.FC<Step2Props> = ({
  respondentCode,
  onNext,
  onBack,
  initialData,
}) => {
  const [formData, setFormData] = useState<ResearchParticipant>(() => ({
    respondentCode,
    age: initialData?.age ?? 50,
    gender: initialData?.gender ?? 'M',
    education: initialData?.education ?? 'SMA',
    occupation: initialData?.occupation ?? 'Swasta',
    bpMedication: initialData?.bpMedication ?? true,
    bpMedicationDuration: initialData?.bpMedicationDuration ?? '1-6_months',
    comorbidity: initialData?.comorbidity ?? 'none',
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!Number.isFinite(formData.age) || formData.age < 18 || formData.age > 120) {
      newErrors.age = 'Usia harus antara 18–120 tahun.';
    }

    if (!formData.gender) newErrors.gender = 'Jenis kelamin harus dipilih.';
    if (!formData.education) newErrors.education = 'Pendidikan terakhir harus dipilih.';
    if (!formData.occupation.trim()) newErrors.occupation = 'Pekerjaan harus diisi.';
    if (formData.bpMedication && !formData.bpMedicationDuration) {
      newErrors.bpMedicationDuration = 'Durasi penggunaan obat harus dipilih.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext({
        ...formData,
        respondentCode,
        occupation: formData.occupation.trim(),
        bpMedicationDuration: formData.bpMedication
          ? formData.bpMedicationDuration || '1-6_months'
          : 'none',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="flex justify-center">
            <TensiCareLogo size="md" showTagline />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
            Profil &amp; Riwayat Pengobatan Responden
          </h1>
          <p className="text-sm sm:text-base text-[#6B7476]">
            Tahap 2: Lengkapi 7 data karakteristik penelitian sebelum mengisi pretest
          </p>
        </header>

        {/* Form Card */}
        <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-8 space-y-7">
          <div className="sticky top-[46px] z-30 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 px-5 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl">
            <ResearchProgress currentStep={2} />
          </div>

          {/* Context Box */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-[#EAF5F0] border border-[#DCECE5] rounded-2xl p-5">
            <div className="md:col-span-7 space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2A7B76]">
                <ClipboardList size={15} aria-hidden="true" />
                <span>Data Kovariat Penelitian</span>
              </div>
              <p className="text-sm text-[#24353B] leading-relaxed">
                Informasi usia, latar belakang, dan riwayat minum obat antihipertensi membantu tim peneliti menganalisis pemahaman responden secara objektif.
              </p>
            </div>
            <div className="md:col-span-5 max-w-[230px] mx-auto w-full">
              <MiddleAgedPatientIllustration />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Respondent Code (Read-only) */}
            <div>
              <label htmlFor="profile-code" className="block text-sm font-bold text-[#1B4D4A] mb-2">
                Kode Responden
              </label>
              <input
                id="profile-code"
                type="text"
                value={respondentCode}
                disabled
                className="tc-input font-mono font-semibold bg-[#FAF8F5] text-[#6B7476] cursor-not-allowed"
              />
            </div>

            {/* 1. Age */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="profile-age" className="text-sm font-bold text-[#1B4D4A]">
                  1. Usia <span className="text-[#B4233C]">*</span>
                </label>
                <div className="flex items-baseline gap-1.5 bg-white px-3.5 py-1.5 rounded-xl border border-[#E4E9E5] shadow-2xs">
                  <span className="text-xl font-extrabold text-[#2A7B76] font-mono tabular-nums">
                    {formData.age}
                  </span>
                  <span className="text-xs text-[#6B7476] font-medium">tahun</span>
                </div>
              </div>
              <input
                id="profile-age"
                type="range"
                min="18"
                max="120"
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: parseInt(e.target.value, 10) || 18 })
                }
                className="w-full h-2.5 accent-[#2A7B76] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#6B7476] font-mono tabular-nums">
                <span>18 tahun</span>
                <span>60 tahun</span>
                <span>120 tahun</span>
              </div>
              {errors.age && (
                <p role="alert" className="tc-alert-enter tc-shake text-xs text-[#B4233C] flex items-center gap-1.5">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.age}</span>
                </p>
              )}
            </div>

            {/* 2 & 3. Gender + Education */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="profile-gender" className="block text-sm font-bold text-[#1B4D4A] mb-2">
                  2. Jenis Kelamin <span className="text-[#B4233C]">*</span>
                </label>
                <select
                  id="profile-gender"
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value as 'M' | 'F' })
                  }
                  className="tc-input"
                >
                  <option value="M">Laki-laki</option>
                  <option value="F">Perempuan</option>
                </select>
                {errors.gender && (
                  <p role="alert" className="tc-alert-enter tc-shake text-xs text-[#B4233C] mt-1.5">{errors.gender}</p>
                )}
              </div>

              <div>
                <label htmlFor="profile-education" className="block text-sm font-bold text-[#1B4D4A] mb-2">
                  3. Pendidikan Terakhir <span className="text-[#B4233C]">*</span>
                </label>
                <select
                  id="profile-education"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="tc-input"
                >
                  <option value="SD">SD</option>
                  <option value="SMP">SMP</option>
                  <option value="SMA">SMA/SMK</option>
                  <option value="Diploma">Diploma</option>
                  <option value="S1">S1</option>
                  <option value="S2">S2</option>
                  <option value="S3">S3</option>
                </select>
                {errors.education && (
                  <p role="alert" className="tc-alert-enter tc-shake text-xs text-[#B4233C] mt-1.5">{errors.education}</p>
                )}
              </div>
            </div>

            {/* 4. Occupation */}
            <div>
              <label htmlFor="profile-occupation" className="block text-sm font-bold text-[#1B4D4A] mb-2">
                4. Pekerjaan <span className="text-[#B4233C]">*</span>
              </label>
              <input
                id="profile-occupation"
                type="text"
                value={formData.occupation}
                onChange={(e) => {
                  setFormData({ ...formData, occupation: e.target.value });
                  if (errors.occupation) {
                    setErrors((prev) => ({ ...prev, occupation: '' }));
                  }
                }}
                placeholder="Contoh: Pensiunan, Swasta, PNS, Ibu Rumah Tangga"
                aria-invalid={Boolean(errors.occupation)}
                className="tc-input"
              />
              {errors.occupation && (
                <p role="alert" className="tc-alert-enter tc-shake text-xs text-[#B4233C] mt-1.5 flex items-center gap-1.5">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.occupation}</span>
                </p>
              )}
            </div>

            {/* 5. BP Medication */}
            <fieldset className="space-y-3">
              <legend className="block text-sm font-bold text-[#1B4D4A]">
                5. Apakah Anda sedang minum obat tekanan darah? <span className="text-[#B4233C]">*</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`tc-press flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer min-h-[52px] ${
                    formData.bpMedication === true
                      ? 'bg-[#EAF5F0] border-[#2A7B76] text-[#1B4D4A] font-semibold'
                      : 'bg-[#FAF8F5] border-[#E4E9E5] text-[#24353B] hover:bg-[#EAF5F0]/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="bpMedication"
                    checked={formData.bpMedication === true}
                    onChange={() =>
                      setFormData({
                        ...formData,
                        bpMedication: true,
                        bpMedicationDuration:
                          formData.bpMedicationDuration && formData.bpMedicationDuration !== 'none'
                            ? formData.bpMedicationDuration
                            : '1-6_months',
                      })
                    }
                    className="w-4 h-4 text-[#2A7B76] accent-[#2A7B76]"
                  />
                  <span>Ya, sedang rutin minum obat</span>
                </label>
                <label
                  className={`tc-press flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer min-h-[52px] ${
                    formData.bpMedication === false
                      ? 'bg-[#EAF5F0] border-[#2A7B76] text-[#1B4D4A] font-semibold'
                      : 'bg-[#FAF8F5] border-[#E4E9E5] text-[#24353B] hover:bg-[#EAF5F0]/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="bpMedication"
                    checked={formData.bpMedication === false}
                    onChange={() =>
                      setFormData({
                        ...formData,
                        bpMedication: false,
                      })
                    }
                    className="w-4 h-4 text-[#2A7B76] accent-[#2A7B76]"
                  />
                  <span>Tidak</span>
                </label>
              </div>
            </fieldset>

            {/* 6. BP Medication Duration (Smooth Grid Accordion) */}
            <div className="tc-accordion-grid" data-open={formData.bpMedication ? 'true' : 'false'}>
              <div className="tc-accordion-inner">
                <div className="p-4 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5]">
                  <label
                    htmlFor="profile-duration"
                    className="flex items-center gap-2 text-sm font-bold text-[#1B4D4A] mb-2"
                  >
                    <Pill size={16} className="text-[#2A7B76]" aria-hidden="true" />
                    <span>
                      6. Berapa lama Anda minum obat tekanan darah? <span className="text-[#B4233C]">*</span>
                    </span>
                  </label>
                  <select
                    id="profile-duration"
                    disabled={!formData.bpMedication}
                    value={formData.bpMedicationDuration === 'none' ? '1-6_months' : formData.bpMedicationDuration}
                    onChange={(e) =>
                      setFormData({ ...formData, bpMedicationDuration: e.target.value })
                    }
                    className="tc-input"
                  >
                    <option value="1-6_months">1–6 bulan</option>
                    <option value="6-12_months">6–12 bulan</option>
                    <option value="1-3_years">1–3 tahun</option>
                    <option value="3_plus_years">Lebih dari 3 tahun</option>
                  </select>
                  {errors.bpMedicationDuration && (
                    <p role="alert" className="tc-alert-enter tc-shake text-xs text-[#B4233C] mt-1.5">
                      {errors.bpMedicationDuration}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 7. Comorbidity */}
            <div>
              <label htmlFor="profile-comorbidity" className="block text-sm font-bold text-[#1B4D4A] mb-2">
                {formData.bpMedication ? '7.' : '6.'} Penyakit Penyerta <span className="text-[#B4233C]">*</span>
              </label>
              <select
                id="profile-comorbidity"
                value={formData.comorbidity}
                onChange={(e) => setFormData({ ...formData, comorbidity: e.target.value })}
                className="tc-input"
              >
                <option value="none">Tidak ada</option>
                <option value="diabetes">Diabetes Mellitus</option>
                <option value="kidney">Penyakit Ginjal</option>
                <option value="heart">Penyakit Jantung</option>
                <option value="other">Lainnya</option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onBack}
                className="tc-btn-secondary flex-1 py-3"
              >
                <ArrowLeft size={17} aria-hidden="true" />
                <span>Kembali ke Consent</span>
              </button>
              <button
                type="submit"
                className="tc-btn-primary flex-1 py-3"
              >
                <span>Lanjut ke Langkah 3: Pretest</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Step2_RespondentProfile;
