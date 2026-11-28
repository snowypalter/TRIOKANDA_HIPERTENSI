import React, { useState } from 'react';
import { POSTTEST_QUESTIONS, SUS_QUESTIONS, calculateSUSScore } from '../utils/questionnaire';
import { PostTest, SUSResponse } from '../types';

interface Step5Props {
  respondentCode: string;
  onNext: (data: { posttest: PostTest; sus: SUSResponse }) => void;
  onBack: () => void;
}

export const Step5_PosttestSUS: React.FC<Step5Props> = ({
  respondentCode,
  onNext,
  onBack,
}) => {
  const [phase, setPhase] = useState<'posttest' | 'sus'>('posttest');
  const [posttestResponses, setPosttestResponses] = useState<Record<string, number>>({});
  const [susResponses, setSusResponses] = useState<Record<string, number>>({});
  const [posttestStart] = useState(new Date().toISOString());
  const [susStart, setSusStart] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const posttestAnswered = Object.keys(posttestResponses).length;
  const susAnswered = Object.keys(susResponses).length;
  const posttestTotal = POSTTEST_QUESTIONS.length;
  const susTotal = SUS_QUESTIONS.length;

  const handlePosttestAnswer = (questionId: string, value: number) => {
    setPosttestResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSusAnswer = (questionId: string, value: number) => {
    setSusResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handlePosttestNext = () => {
    if (currentQuestion < posttestTotal - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePosttestPrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handlePosttestSubmit = () => {
    if (posttestAnswered === posttestTotal) {
      setSusStart(new Date().toISOString());
      setPhase('sus');
      setCurrentQuestion(0);
    }
  };

  const handleSusNext = () => {
    if (currentQuestion < susTotal - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSusPrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSusSubmit = () => {
    if (susAnswered === susTotal && susStart) {
      const susScores = SUS_QUESTIONS.map((q) => susResponses[q.id]);
      const score = calculateSUSScore(susScores);

      const posttest: PostTest = {
        respondentCode,
        responses: POSTTEST_QUESTIONS.map((q) => ({
          questionId: q.id,
          answer: posttestResponses[q.id],
          timestamp: new Date().toISOString(),
        })),
        startTime: posttestStart,
        endTime: new Date().toISOString(),
      };

      const sus: SUSResponse = {
        respondentCode,
        responses: susScores,
        startTime: susStart,
        endTime: new Date().toISOString(),
      };

      onNext({ posttest, sus });
    }
  };

  if (phase === 'posttest') {
    const currentQ = POSTTEST_QUESTIONS[currentQuestion];
    const isAnswered = posttestResponses[currentQ.id] !== undefined;
    const progress = ((posttestAnswered / posttestTotal) * 100).toFixed(0);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">TensiCare</h1>
            <p className="text-gray-600">Langkah 5: Kuesioner Posttest</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700">
                  Pertanyaan {currentQuestion + 1} dari {posttestTotal}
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
              </div>

              <div className="space-y-3">
                <p className="text-sm text-gray-600 font-semibold mb-4">
                  Pilih tingkat persetujuan Anda:
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      onClick={() => handlePosttestAnswer(currentQ.id, value)}
                      className={`py-3 px-2 rounded-lg font-bold transition-all ${
                        posttestResponses[currentQ.id] === value
                          ? 'bg-indigo-600 text-white scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <div className="text-lg">{value}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Dijawab:</strong> {posttestAnswered} dari {posttestTotal} pertanyaan
              </p>
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              <button
                onClick={onBack}
                type="button"
                className="flex-1 px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
              >
                Kembali
              </button>

              <div className="flex gap-2">
                <button
                  onClick={handlePosttestPrev}
                  disabled={currentQuestion === 0}
                  className="px-6 py-3 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-800 font-bold rounded-lg transition"
                >
                  ← Sebelumnya
                </button>

                {currentQuestion < posttestTotal - 1 ? (
                  <button
                    onClick={handlePosttestNext}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
                  >
                    Berikutnya →
                  </button>
                ) : (
                  <button
                    onClick={handlePosttestSubmit}
                    disabled={posttestAnswered !== posttestTotal}
                    className="px-6 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-bold rounded-lg transition"
                  >
                    Lanjut ke SUS
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SUS Phase
  const susQ = SUS_QUESTIONS[currentQuestion];
  const susProgress = ((susAnswered / susTotal) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">TensiCare</h1>
          <p className="text-gray-600">Langkah 5: System Usability Scale (SUS)</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">
                Pertanyaan {currentQuestion + 1} dari {susTotal}
              </span>
              <span className="text-sm font-semibold text-indigo-600">{susProgress}% selesai</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${susProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Info */}
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-600 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>System Usability Scale (SUS):</strong> Penilaian kemudahan penggunaan sistem TensiCare.
              Berikan rating dari 1 (Sangat Tidak Setuju) hingga 5 (Sangat Setuju).
            </p>
          </div>

          {/* Question */}
          <div className="mb-8">
            <div className="mb-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-600">
              <p className="text-lg font-semibold text-gray-800">{susQ.question}</p>
              <p className="text-xs text-gray-600 mt-2">
                {susQ.isPositive ? '✓ Pertanyaan Positif' : '✗ Pertanyaan Negatif'}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-gray-600 font-semibold mb-4">Tingkat Persetujuan:</p>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleSusAnswer(susQ.id, value)}
                    className={`py-3 px-2 rounded-lg font-bold transition-all ${
                      susResponses[susQ.id] === value
                        ? 'bg-green-600 text-white scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="text-lg">{value}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Dijawab:</strong> {susAnswered} dari {susTotal} pertanyaan
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <button
              onClick={() => {
                setPhase('posttest');
                setCurrentQuestion(posttestTotal - 1);
              }}
              type="button"
              className="flex-1 px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
            >
              Kembali ke Posttest
            </button>

            <div className="flex gap-2">
              <button
                onClick={handleSusPrev}
                disabled={currentQuestion === 0}
                className="px-6 py-3 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-800 font-bold rounded-lg transition"
              >
                ← Sebelumnya
              </button>

              {currentQuestion < susTotal - 1 ? (
                <button
                  onClick={handleSusNext}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition"
                >
                  Berikutnya →
                </button>
              ) : (
                <button
                  onClick={handleSusSubmit}
                  disabled={susAnswered !== susTotal}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold rounded-lg transition"
                >
                  Selesai & Lanjut Admin
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step5_PosttestSUS;
