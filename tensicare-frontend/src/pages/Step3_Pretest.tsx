import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { PRETEST_QUESTIONS } from '../utils/questionnaire';
import { PreTest } from '../types';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ResearchProgress from '../components/research/ResearchProgress';

interface Step3Props {
  respondentCode: string;
  onNext: (pretest: PreTest) => void;
  onBack: () => void;
}

const LIKERT_OPTIONS = [
  { value: 1, short: 'STP', label: 'Sangat Tidak Setuju' },
  { value: 2, short: 'TDS', label: 'Tidak Setuju' },
  { value: 3, short: 'N', label: 'Netral' },
  { value: 4, short: 'S', label: 'Setuju' },
  { value: 5, short: 'SS', label: 'Sangat Setuju' },
];

export const Step3_Pretest: React.FC<Step3Props> = ({ respondentCode, onNext, onBack }) => {
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');
  const [startTime] = useState(new Date().toISOString());

  const totalQuestions = PRETEST_QUESTIONS.length;
  const answered = Object.keys(responses).length;

  const goToQuestion = (nextIdx: number) => {
    if (nextIdx === currentQuestion) return;
    setNavDirection(nextIdx > currentQuestion ? 'forward' : 'backward');
    setCurrentQuestion(nextIdx);
  };

  const handleAnswer = (questionId: string, value: number) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      goToQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      goToQuestion(currentQuestion - 1);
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
  const progress = Math.round((answered / totalQuestions) * 100);
  const categoryLabel = currentQ.category === 'knowledge' ? 'Pengetahuan' : 'Kesadaran';

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="flex justify-center">
            <TensiCareLogo size="md" showTagline />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
            Kuesioner Pretest Pengetahuan
          </h1>
          <p className="text-sm sm:text-base text-[#6B7476]">
            Tahap 3: Pengukuran pemahaman awal sebelum mempelajari modul edukasi (
            <span className="font-mono font-semibold text-[#1B4D4A]">{respondentCode}</span>)
          </p>
        </header>

        {/* Form Card */}
        <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-8 space-y-6">
          <div className="sticky top-[46px] z-30 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 px-5 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl space-y-3">
            <ResearchProgress currentStep={3} />

            {/* Progress Bar + Question Index */}
            <div className="space-y-2.5 pt-2 border-t border-[#E4E9E5]/80">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                <span className="text-[#1B4D4A] tabular-nums">
                  Pertanyaan <span className="font-mono">{currentQuestion + 1}/{totalQuestions}</span>
                </span>
                <span className="text-[#2A7B76] font-mono tabular-nums">{progress}% dijawab</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progres pengisian pretest"
                className="w-full bg-[#DCECE5]/70 rounded-full h-2 overflow-hidden"
              >
                <div
                  className="bg-[#2A7B76] h-full w-full rounded-full tc-progress-fill"
                  style={{ transform: `scaleX(${answered / totalQuestions})` }}
                />
              </div>

              {/* Quick question selector */}
              <div className="flex items-center gap-1.5 pt-0.5 overflow-x-auto sm:flex-wrap" role="tablist" aria-label="Navigasi nomor pertanyaan pretest">
                {PRETEST_QUESTIONS.map((q, idx) => {
                  const isDone = responses[q.id] !== undefined;
                  const isActive = idx === currentQuestion;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goToQuestion(idx)}
                      aria-label={`Pertanyaan ${idx + 1}${isDone ? ' (sudah dijawab)' : ''}`}
                      className={`tc-press min-w-[38px] h-8 px-2.5 rounded-xl text-xs font-bold font-mono tabular-nums border shrink-0 ${
                        isActive
                          ? 'bg-[#2A7B76] text-white border-[#2A7B76] shadow-2xs'
                          : isDone
                            ? 'bg-[#E7F5EC] text-[#18794E] border-[#18794E]/25'
                            : 'bg-[#FAF8F5] text-[#6B7476] border-[#E4E9E5] hover:bg-[#EAF5F0]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Question with Directional Slide */}
          <div
            key={currentQuestion}
            className={`${navDirection === 'backward' ? 'tc-step-back' : 'tc-step-enter'} space-y-5`}
          >
            <div className="p-5 sm:p-6 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2A7B76] mb-2">
                <ClipboardCheck size={15} aria-hidden="true" />
                <span>Aspek {categoryLabel}</span>
              </div>
              <p className="text-lg sm:text-xl font-bold text-[#1B4D4A] font-heading leading-snug">
                {currentQ.question}
              </p>
            </div>

            {/* Likert Scale */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#24353B]">
                Pilih tingkat persetujuan Anda (skala 1–5):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {LIKERT_OPTIONS.map((opt) => {
                  const selected = responses[currentQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleAnswer(currentQ.id, opt.value)}
                      className={`tc-press min-h-[60px] p-3 rounded-2xl border text-left sm:text-center flex sm:flex-col items-center justify-between sm:justify-center gap-2 ${
                        selected
                          ? 'tc-choice-selected bg-[#2A7B76] border-[#2A7B76] text-white shadow-sm'
                          : 'bg-[#FAF8F5] border-[#E4E9E5] text-[#24353B] hover:bg-[#EAF5F0] hover:border-[#2A7B76]/45'
                      }`}
                    >
                      <span className="text-lg font-extrabold font-mono tabular-nums">{opt.value}</span>
                      <span className="text-xs font-semibold leading-tight">
                        <span className="sm:hidden">{opt.label} ({opt.short})</span>
                        <span className="hidden sm:inline">{opt.short}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#6B7476] leading-relaxed">
                Keterangan: 1 = Sangat Tidak Setuju (STP), 2 = Tidak Setuju (TDS), 3 = Netral (N), 4 = Setuju (S), 5 = Sangat Setuju (SS).
              </p>
            </div>
          </div>

          {/* Answered Summary */}
          <div
            className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-2 text-sm transition-colors duration-200 ${
              answered === totalQuestions
                ? 'bg-[#E7F5EC] border-[#18794E]/25'
                : 'bg-[#FAF8F5] border-[#E4E9E5]'
            }`}
          >
            <div className="flex items-center gap-2 text-[#24353B]">
              <CheckCircle2 size={17} className="text-[#18794E]" aria-hidden="true" />
              <span>
                Terjawab <strong className="font-mono tabular-nums">{answered}</strong> dari{' '}
                <strong className="font-mono tabular-nums">{totalQuestions}</strong> pertanyaan
              </span>
            </div>
            {answered === totalQuestions ? (
              <span className="tc-pill-pop text-xs font-bold text-[#18794E]">
                Semua pertanyaan telah dijawab
              </span>
            ) : (
              <span className="text-xs text-[#6B7476]">Lengkapi seluruh nomor untuk melanjutkan</span>
            )}
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onBack}
              className="tc-btn-secondary px-5"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Kembali ke Profil</span>
            </button>

            <div className="flex flex-1 gap-3 justify-end">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentQuestion === 0}
                className="tc-btn-secondary flex-1 sm:flex-initial px-5 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              {currentQuestion < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="tc-btn-primary flex-1 sm:flex-initial px-6"
                >
                  <span>Berikutnya</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={answered !== totalQuestions}
                  className="tc-btn-primary flex-1 sm:flex-initial px-6"
                >
                  <span>Selesai Pretest</span>
                  <ArrowRight size={16} aria-hidden="true" />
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
