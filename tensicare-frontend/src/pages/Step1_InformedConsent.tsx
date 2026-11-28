import React, { useState } from 'react';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!respondentCode.trim()) {
      setError('Kode Responden harus diisi');
      return;
    }

    if (!validateCode(respondentCode)) {
      setError('Format kode tidak valid. Format: RO-001, RO-002, dst.');
      return;
    }

    if (!agreed) {
      setError('Anda harus menyetujui Informed Consent terlebih dahulu');
      return;
    }

    onNext(respondentCode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">TensiCare</h1>
          <p className="text-gray-600">Edukasi Hipertensi dan Pengobatan</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex-1">
              <div className="bg-indigo-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                1
              </div>
              <p className="text-xs text-gray-600 mt-2 text-center">Informed Consent</p>
            </div>
            {[2, 3, 4, 5, 6].map((step) => (
              <div key={step} className="flex-1 flex flex-col items-center">
                <div className="border-t-2 border-gray-300 w-full mb-2 mt-5"></div>
                <div className="bg-gray-300 text-gray-600 rounded-full w-10 h-10 flex items-center justify-center font-bold">
                  {step}
                </div>
                <p className="text-xs text-gray-600 mt-2 text-center">
                  {['Profil', 'Pretest', 'Edukasi', 'Posttest', 'Admin'][step - 2]}
                </p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Informed Consent Text */}
            <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-6 max-h-64 overflow-y-auto">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Persetujuan Kesediaan Menjadi Penelitian</h2>
              <div className="text-sm text-gray-700 space-y-3">
                <p>
                  <strong>Tujuan Penelitian:</strong> Penelitian ini dilakukan untuk mengevaluasi efektivitas platform edukasi hipertensi (TensiCare) dalam meningkatkan pengetahuan dan kesadaran pasien tentang pengobatan antihipertensi.
                </p>
                <p>
                  <strong>Prosedur:</strong> Anda akan diminta untuk:
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Mengisi kuesioner pretest sebelum edukasi</li>
                  <li>Mempelajari 4 modul edukasi hipertensi</li>
                  <li>Menggunakan fitur chatbot untuk tanya-jawab</li>
                  <li>Mengisi kuesioner posttest dan System Usability Scale (SUS)</li>
                </ul>
                <p>
                  <strong>Waktu yang Dibutuhkan:</strong> Kurang lebih 60-90 menit
                </p>
                <p>
                  <strong>Kerahasiaan:</strong> Data Anda akan dijaga kerahasiaannya dan hanya digunakan untuk keperluan penelitian.
                </p>
                <p>
                  <strong>Sukarela:</strong> Partisipasi Anda sepenuhnya sukarela dan Anda dapat membatalkan kapan saja tanpa alasan apapun.
                </p>
              </div>
            </div>

            {/* Respondent Code Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Kode Responden <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={respondentCode}
                onChange={(e) => setRespondentCode(e.target.value.toUpperCase())}
                placeholder="Format: RO-001"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Format: RO diikuti 3 digit angka (contoh: RO-001, RO-002)
              </p>
            </div>

            {/* Agree Checkbox */}
            <div className="mb-6">
              <label className="flex items-start cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                />
                <span className="ml-3 text-sm text-gray-700">
                  Saya telah membaca penjelasan di atas dan menyetujui untuk berpartisipasi dalam penelitian ini secara sukarela.
                </span>
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!agreed || !respondentCode}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition duration-200"
            >
              Lanjut ke Langkah 2
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-600">
          <p>Jika ada pertanyaan, silakan hubungi peneliti: +62-XXX-XXXX-XXXX</p>
        </div>
      </div>
    </div>
  );
};

export default Step1_InformedConsent;
