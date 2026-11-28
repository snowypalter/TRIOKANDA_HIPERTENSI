import React, { useState, useEffect } from 'react';
import { PRETEST_QUESTIONS } from '../utils/questionnaire';
import { PreTest } from '../types';

interface Step3Props {
  respondentCode: string;
  onNext: (pretest: PreTest) => void;
  onBack: () => void;
}

export const Step3_Pretest: React.FC<Step3Props> = ({ respondentCode, onNext, onBack }) => {
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [startTime] = useState(new Date().toISOString());
  const [answered, setAnswered] = useState(0);

  const totalQuestions = PRETEST_QUESTIONS.length;

  const handleAnswer = (questionId: string, value: number) => {
    setResponses((prev) => {
      const updated = { ...prev, [questionId]: value };
      const newAnswered = Object.keys(updated).length;
      setAnswered(newAnswered);
      return updated;
    });
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    if (answered === totalQuestions) {
      const pretest: PreTest = {
        respondentCode,
        responses: PRETEST_QUESTIONS.map((q) => ({
          questionId: q.id,
          answer: responses[q.id],
          timestamp: new Date().toISOString(),
        })),
        startTime,
        endTime: new Date().toISOString(),
      };
      onNext(pretest);
    }
  };

  const currentQ = PRETEST_QUESTIONS[currentQuestion];
  const isAnswered = responses[currentQ.id] !== undefined;
  const progress = ((answered / totalQuestions) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">TensiCare</h1>
          <p className="text-gray-600">Langkah 3: Kuesioner Pretest</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">
                Pertanyaan {currentQuestion + 1} dari {totalQuestions}
              </span>
              <span className="text-sm font-semibold text-indigo-600">{progress}% selesai</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <div className="mb-6 p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-600">
              <p className="text-lg font-semibold text-gray-800">{currentQ.question}</p>
              <p className="text-xs text-gray-600 mt-2">Kategori: {currentQ.category}</p>
            </div>

            {/* Likert Scale */}
            <div className="space-y-3">
              <p className="text-sm text-gray-600 font-semibold mb-4">
                Pilih tingkat persetujuan Anda:
              </p>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleAnswer(currentQ.id, value)}
                    className={`py-3 px-2 rounded-lg font-bold transition-all ${
                      responses[currentQ.id] === value
                        ? 'bg-indigo-600 text-white scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="text-lg">{value}</div>
                    <div className="text-xs mt-1">
                      {value === 1 && 'STP'}
                      {value === 2 && 'TDS'}
                      {value === 3 && 'N'}
                      {value === 4 && 'S'}
                      {value === 5 && 'SS'}
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4">
                STP=Sangat Tidak Setuju, TDS=Tidak Disetujui, N=Netral, S=Setuju, SS=Sangat Setuju
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Dijawab:</strong> {answered} dari {totalQuestions} pertanyaan
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={onBack}
              type="button"
              className="flex-1 px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
            >
              Kembali ke Profil
            </button>

            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={currentQuestion === 0}
                className="px-6 py-3 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-800 font-bold rounded-lg transition"
              >
                ← Sebelumnya
              </button>

              {currentQuestion < totalQuestions - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
                >
                  Berikutnya →
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={answered !== totalQuestions}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold rounded-lg transition"
                >
                  Selesai Pretest
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3_Pretest;
