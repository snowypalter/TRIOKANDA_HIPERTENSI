import React, { useState } from 'react';
import { ResearchParticipant } from '../types';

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
  const [formData, setFormData] = useState<ResearchParticipant>(
    initialData || {
      respondentCode,
      age: 50,
      gender: 'M',
      education: 'SMA',
      occupation: 'Swasta',
      bpMedication: true,
      bpMedicationDuration: '1-6_months',
      comorbidity: 'none',
    }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (formData.age < 18 || formData.age > 120) {
      newErrors.age = 'Usia harus antara 18-120 tahun';
    }

    if (!formData.gender) newErrors.gender = 'Jenis kelamin harus dipilih';
    if (!formData.education) newErrors.education = 'Pendidikan harus dipilih';
    if (!formData.occupation) newErrors.occupation = 'Pekerjaan harus diisi';
    if (!formData.bpMedicationDuration) newErrors.bpMedicationDuration = 'Durasi obat harus dipilih';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">TensiCare</h1>
          <p className="text-gray-600">Langkah 2: Profil Responden</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div key={step} className="flex-1 flex flex-col items-center">
                {step > 1 && <div className="border-t-2 border-gray-300 w-full mb-2 absolute -left-1/2 w-1/2"></div>}
                <div
                  className={`${
                    step < 2
                      ? 'bg-indigo-600 text-white'
                      : step === 2
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                  } rounded-full w-10 h-10 flex items-center justify-center font-bold`}
                >
                  {step}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Respondent Code (Read-only) */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Kode Responden</label>
              <input
                type="text"
                value={respondentCode}
                disabled
                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
              />
            </div>

            {/* 7 Variabel Kovariat Penelitian */}

            {/* 1. Age */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Usia <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="18"
                  max="120"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  className="flex-1"
                />
                <span className="text-lg font-semibold text-indigo-600 w-12">{formData.age}</span>
                <span className="text-sm text-gray-600">tahun</span>
              </div>
              {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
            </div>

            {/* 2. Gender */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Jenis Kelamin <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'M' | 'F' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="M">Laki-laki</option>
                <option value="F">Perempuan</option>
              </select>
              {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
            </div>

            {/* 3. Education */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pendidikan Terakhir <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="SD">SD</option>
                <option value="SMP">SMP</option>
                <option value="SMA">SMA/SMK</option>
                <option value="Diploma">Diploma</option>
                <option value="S1">S1</option>
                <option value="S2">S2</option>
                <option value="S3">S3</option>
              </select>
              {errors.education && <p className="text-red-500 text-sm mt-1">{errors.education}</p>}
            </div>

            {/* 4. Occupation */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pekerjaan <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.occupation}
                onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                placeholder="Contoh: Pensiunan, Swasta, PNS, Ibu Rumah Tangga"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              {errors.occupation && <p className="text-red-500 text-sm mt-1">{errors.occupation}</p>}
            </div>

            {/* 5. BP Medication (Yes/No) */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Apakah Anda sedang minum obat tekanan darah? <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.bpMedication === true}
                    onChange={() => setFormData({ ...formData, bpMedication: true })}
                    className="w-4 h-4 text-indigo-600"
                  />
                  <span className="ml-2 text-gray-700">Ya</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.bpMedication === false}
                    onChange={() => setFormData({ ...formData, bpMedication: false })}
                    className="w-4 h-4 text-indigo-600"
                  />
                  <span className="ml-2 text-gray-700">Tidak</span>
                </label>
              </div>
            </div>

            {/* 6. BP Medication Duration (if yes) */}
            {formData.bpMedication && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Berapa lama Anda minum obat tekanan darah? <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.bpMedicationDuration}
                  onChange={(e) => setFormData({ ...formData, bpMedicationDuration: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="1-6_months">1-6 bulan</option>
                  <option value="6-12_months">6-12 bulan</option>
                  <option value="1-3_years">1-3 tahun</option>
                  <option value="3_plus_years">Lebih dari 3 tahun</option>
                </select>
                {errors.bpMedicationDuration && (
                  <p className="text-red-500 text-sm mt-1">{errors.bpMedicationDuration}</p>
                )}
              </div>
            )}

            {/* 7. Comorbidity */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Penyakit Penyerta <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.comorbidity}
                onChange={(e) => setFormData({ ...formData, comorbidity: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="none">Tidak ada</option>
                <option value="diabetes">Diabetes Mellitus</option>
                <option value="kidney">Penyakit Ginjal</option>
                <option value="heart">Penyakit Jantung</option>
                <option value="other">Lainnya</option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
              >
                Kembali
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
              >
                Lanjut ke Langkah 3
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Step2_RespondentProfile;
