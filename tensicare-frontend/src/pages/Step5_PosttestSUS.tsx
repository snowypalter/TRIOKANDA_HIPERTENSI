import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Gauge } from 'lucide-react';
import { POSTTEST_QUESTIONS, SUS_QUESTIONS, calculateSUSScore } from '../utils/questionnaire';
import { PostTest, SUSResponse } from '../types';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ResearchProgress from '../components/research/ResearchProgress';

interface Step5Props {
  respondentCode: string;
  onNext: (data: { posttest: PostTest; sus: SUSResponse }) => void;
  onBack: () => void;
}

const LIKERT_OPTIONS = [
  { value: 1, short: 'STP', label: 'Sangat Tidak Setuju' },
  { value: 2, short: 'TDS', label: 'Tidak Setuju' },
  { value: 3, short: 'N', label: 'Netral' },
  { value: 4, short: 'S', label: 'Setuju' },
  { value: 5, short: 'SS', label: 'Sangat Setuju' },
];

export const Step5_PosttestSUS: React.FC<Step5Props> = ({
  respondentCode,
  onNext,
  onBack,
}) => {
  const [phase, setPhase] = useState<'posttest' | 'sus'>('posttest');
  const [phaseDirection, setPhaseDirection] = useState<'forward' | 'backward'>('forward');
  const [posttestResponses, setPosttestResponses] = useState<Record<string, number>>({});
  const [susResponses, setSusResponses] = useState<Record<string, number>>({});
  const [posttestStart] = useState(new Date().toISOString());
  const [susStart, setSusStart] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');

  const posttestAnswered = Object.keys(posttestResponses).length;
  const susAnswered = Object.keys(susResponses).length;
  const posttestTotal = POSTTEST_QUESTIONS.length;
  const susTotal = SUS_QUESTIONS.length;

  const goToQuestion = (nextIdx: number) => {
    if (nextIdx === currentQuestion) return;
    setNavDirection(nextIdx > currentQuestion ? 'forward' : 'backward');
    setCurrentQuestion(nextIdx);
  };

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
      goToQuestion(currentQuestion + 1);
    }
  };

  const handlePosttestPrev = () => {
    if (currentQuestion > 0) {
      goToQuestion(currentQuestion - 1);
    }
  };

  const handlePosttestSubmit = () => {
    if (posttestAnswered === posttestTotal) {
      setSusStart(new Date().toISOString());
      setPhaseDirection('forward');
      setNavDirection('forward');
      setPhase('sus');
      setCurrentQuestion(0);
    }
  };

  const handleSusNext = () => {
    if (currentQuestion < susTotal - 1) {
      goToQuestion(currentQuestion + 1);
    }
  };

  const handleSusPrev = () => {
    if (currentQuestion > 0) {
      goToQuestion(currentQuestion - 1);
    }
  };

  const handleSusSubmit = () => {
    if (susAnswered === susTotal && susStart) {
      const susScores = SUS_QUESTIONS.map((q) => susResponses[q.id]);
      // Validate 10 SUS items using official scorer before proceeding
      calculateSUSScore(susScores);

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
    const progress = Math.round((posttestAnswered / posttestTotal) * 100);

    return (
      <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6">
        <div
          key="phase-posttest"
          className={`${phaseDirection === 'backward' ? 'tc-step-back' : 'tc-step-enter'} max-w-3xl mx-auto space-y-6`}
        >
          <header className="text-center space-y-2">
            <div className="flex justify-center">
              <TensiCareLogo size="md" showTagline />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
              Kuesioner Posttest Pengetahuan
            </h1>
            <p className="text-sm sm:text-base text-[#6B7476]">
              Tahap 5A: Evaluasi pemahaman setelah mempelajari materi edukasi (
              <span className="font-mono font-semibold text-[#1B4D4A]">{respondentCode}</span>)
            </p>
          </header>

          <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-8 space-y-6">
            <div className="sticky top-[46px] z-30 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 px-5 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl space-y-3">
              <ResearchProgress currentStep={5} />

              {/* Progress */}
              <div className="space-y-2.5 pt-2 border-t border-[#E4E9E5]/80">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                  <span className="text-[#1B4D4A] tabular-nums">
                    Posttest <span className="font-mono">{currentQuestion + 1}/{posttestTotal}</span>
                  </span>
                  <span className="text-[#2A7B76] font-mono tabular-nums">{progress}% dijawab</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Progres pengisian posttest"
                  className="w-full bg-[#DCECE5]/70 rounded-full h-2 overflow-hidden"
                >
                  <div
                    className="bg-[#2A7B76] h-full w-full rounded-full tc-progress-fill"
                    style={{ transform: `scaleX(${posttestAnswered / posttestTotal})` }}
                  />
                </div>

                <div className="flex items-center gap-1.5 pt-0.5 overflow-x-auto sm:flex-wrap" role="tablist" aria-label="Navigasi nomor pertanyaan posttest">
                  {POSTTEST_QUESTIONS.map((q, idx) => {
                    const isDone = posttestResponses[q.id] !== undefined;
                    const isActive = idx === currentQuestion;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => goToQuestion(idx)}
                        aria-label={`Posttest pertanyaan ${idx + 1}${isDone ? ' (sudah dijawab)' : ''}`}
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

            {/* Active Question */}
            <div
              key={`post-${currentQuestion}`}
              className={`${navDirection === 'backward' ? 'tc-step-back' : 'tc-step-enter'} space-y-5`}
            >
              <div className="p-5 sm:p-6 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#2A7B76] mb-2">
                  <ClipboardCheck size={15} aria-hidden="true" />
                  <span>Aspek {currentQ.category === 'knowledge' ? 'Pengetahuan' : 'Kesadaran'}</span>
                </div>
                <p className="text-lg sm:text-xl font-bold text-[#1B4D4A] font-heading leading-snug">
                  {currentQ.question}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#24353B]">
                  Pilih tingkat persetujuan Anda (skala 1–5):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                  {LIKERT_OPTIONS.map((opt) => {
                    const selected = posttestResponses[currentQ.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handlePosttestAnswer(currentQ.id, opt.value)}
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
                <p className="text-xs text-[#6B7476]">
                  Keterangan: 1 = Sangat Tidak Setuju (STP), 2 = Tidak Setuju (TDS), 3 = Netral (N), 4 = Setuju (S), 5 = Sangat Setuju (SS).
                </p>
              </div>
            </div>

            {/* Summary */}
            <div
              className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-2 text-sm transition-colors duration-200 ${
                posttestAnswered === posttestTotal
                  ? 'bg-[#E7F5EC] border-[#18794E]/25'
                  : 'bg-[#FAF8F5] border-[#E4E9E5]'
              }`}
            >
              <div className="flex items-center gap-2 text-[#24353B]">
                <CheckCircle2 size={17} className="text-[#18794E]" aria-hidden="true" />
                <span>
                  Terjawab <strong className="font-mono tabular-nums">{posttestAnswered}</strong> dari{' '}
                  <strong className="font-mono tabular-nums">{posttestTotal}</strong> pertanyaan
                </span>
              </div>
              {posttestAnswered === posttestTotal && (
                <span className="tc-pill-pop text-xs font-bold text-[#18794E]">
                  Siap lanjut ke kuesioner SUS
                </span>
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
                <span>Kembali ke Edukasi</span>
              </button>

              <div className="flex flex-1 gap-3 justify-end">
                <button
                  type="button"
                  onClick={handlePosttestPrev}
                  disabled={currentQuestion === 0}
                  className="tc-btn-secondary flex-1 sm:flex-initial px-5 disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>

                {currentQuestion < posttestTotal - 1 ? (
                  <button
                    type="button"
                    onClick={handlePosttestNext}
                    className="tc-btn-primary flex-1 sm:flex-initial px-6"
                  >
                    <span>Berikutnya</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePosttestSubmit}
                    disabled={posttestAnswered !== posttestTotal}
                    className="tc-btn-primary flex-1 sm:flex-initial px-6"
                  >
                    <span>Lanjut ke Kuesioner SUS</span>
                    <ArrowRight size={16} aria-hidden="true" />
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
  const susProgress = Math.round((susAnswered / susTotal) * 100);

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6">
      <div
        key="phase-sus"
        className={`${phaseDirection === 'backward' ? 'tc-step-back' : 'tc-step-enter'} max-w-3xl mx-auto space-y-6`}
      >
        <header className="text-center space-y-2">
          <div className="flex justify-center">
            <TensiCareLogo size="md" showTagline />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4D4A] font-heading">
            System Usability Scale (SUS)
          </h1>
          <p className="text-sm sm:text-base text-[#6B7476]">
            Tahap 5B: Penilaian kemudahan penggunaan platform TensiCare (
            <span className="font-mono font-semibold text-[#1B4D4A]">{respondentCode}</span>)
          </p>
        </header>

        <div className="bg-white rounded-3xl border border-[#E4E9E5] shadow-[0_14px_34px_rgb(27_77_74/7%)] p-5 sm:p-8 space-y-6">
          <div className="sticky top-[46px] z-30 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 px-5 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5] rounded-t-3xl space-y-3">
            <ResearchProgress currentStep={5} />

            {/* Progress */}
            <div className="space-y-2.5 pt-2 border-t border-[#E4E9E5]/80">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                <span className="text-[#1B4D4A] tabular-nums">
                  Item SUS <span className="font-mono">{currentQuestion + 1}/{susTotal}</span>
                </span>
                <span className="text-[#18794E] font-mono tabular-nums">{susProgress}% dijawab</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={susProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progres pengisian SUS"
                className="w-full bg-[#DCECE5]/70 rounded-full h-2 overflow-hidden"
              >
                <div
                  className="bg-[#18794E] h-full w-full rounded-full tc-progress-fill"
                  style={{ transform: `scaleX(${susAnswered / susTotal})` }}
                />
              </div>

              <div className="flex items-center gap-1.5 pt-0.5 overflow-x-auto sm:flex-wrap" role="tablist" aria-label="Navigasi nomor pertanyaan SUS">
                {SUS_QUESTIONS.map((q, idx) => {
                  const isDone = susResponses[q.id] !== undefined;
                  const isActive = idx === currentQuestion;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goToQuestion(idx)}
                      aria-label={`SUS item ${idx + 1}${isDone ? ' (sudah dijawab)' : ''}`}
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

          {/* Info */}
          <div className="p-4 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] flex items-start gap-3 text-xs sm:text-sm text-[#24353B]">
            <Gauge size={18} className="text-[#2A7B76] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>System Usability Scale (SUS):</strong> Penilaian standar kemudahan penggunaan TensiCare dari skala 1 (Sangat Tidak Setuju) hingga 5 (Sangat Setuju).
            </p>
          </div>

          {/* Active SUS Question */}
          <div
            key={`sus-${currentQuestion}`}
            className={`${navDirection === 'backward' ? 'tc-step-back' : 'tc-step-enter'} space-y-5`}
          >
            <div className="p-5 sm:p-6 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5]">
              <p className="text-lg sm:text-xl font-bold text-[#1B4D4A] font-heading leading-snug">
                {susQ.question}
              </p>
              <p className="text-xs text-[#6B7476] mt-2">
                {susQ.isPositive ? 'Pernyataan Positif' : 'Pernyataan Negatif'} (Item{' '}
                <span className="font-mono">{currentQuestion + 1}/{susTotal}</span>)
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#24353B]">
                Tingkat Persetujuan Anda (skala 1–5):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {LIKERT_OPTIONS.map((opt) => {
                  const selected = susResponses[susQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSusAnswer(susQ.id, opt.value)}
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
              <p className="text-xs text-[#6B7476]">
                Keterangan: 1 = Sangat Tidak Setuju (STP), 2 = Tidak Setuju (TDS), 3 = Netral (N), 4 = Setuju (S), 5 = Sangat Setuju (SS).
              </p>
            </div>
          </div>

          {/* Summary */}
          <div
            className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-2 text-sm transition-colors duration-200 ${
              susAnswered === susTotal
                ? 'bg-[#E7F5EC] border-[#18794E]/25'
                : 'bg-[#FAF8F5] border-[#E4E9E5]'
            }`}
          >
            <div className="flex items-center gap-2 text-[#24353B]">
              <CheckCircle2 size={17} className="text-[#18794E]" aria-hidden="true" />
              <span>
                Terjawab <strong className="font-mono tabular-nums">{susAnswered}</strong> dari{' '}
                <strong className="font-mono tabular-nums">{susTotal}</strong> item SUS
              </span>
            </div>
            {susAnswered === susTotal && (
              <span className="tc-pill-pop text-xs font-bold text-[#18794E]">
                Semua item SUS lengkap
              </span>
            )}
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setPhaseDirection('backward');
                setNavDirection('forward');
                setPhase('posttest');
                setCurrentQuestion(posttestTotal - 1);
              }}
              className="tc-btn-secondary px-5"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Kembali ke Posttest</span>
            </button>

            <div className="flex flex-1 gap-3 justify-end">
              <button
                type="button"
                onClick={handleSusPrev}
                disabled={currentQuestion === 0}
                className="tc-btn-secondary flex-1 sm:flex-initial px-5 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              {currentQuestion < susTotal - 1 ? (
                <button
                  type="button"
                  onClick={handleSusNext}
                  className="tc-btn-primary flex-1 sm:flex-initial px-6"
                >
                  <span>Berikutnya</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSusSubmit}
                  disabled={susAnswered !== susTotal}
                  className="tc-btn-primary flex-1 sm:flex-initial px-6"
                >
                  <span>Selesai &amp; Ekspor Hasil</span>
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

export default Step5_PosttestSUS;
