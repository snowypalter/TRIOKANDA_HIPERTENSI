import React from 'react';
import { Check } from 'lucide-react';

export type ResearchStepNumber = 1 | 2 | 3 | 4 | 5 | 6;

interface ResearchProgressProps {
  currentStep: ResearchStepNumber;
  className?: string;
}

const STEPS: Array<{ step: ResearchStepNumber; label: string; shortLabel: string }> = [
  { step: 1, label: 'Persetujuan', shortLabel: 'Consent' },
  { step: 2, label: 'Profil', shortLabel: 'Profil' },
  { step: 3, label: 'Pretest', shortLabel: 'Pretest' },
  { step: 4, label: 'Edukasi & AI', shortLabel: 'Edukasi' },
  { step: 5, label: 'Posttest & SUS', shortLabel: 'Posttest' },
  { step: 6, label: 'Ringkasan', shortLabel: 'Ekspor' },
];

export const ResearchProgress: React.FC<ResearchProgressProps> = ({
  currentStep,
  className = '',
}) => {
  const activeStepInfo = STEPS.find((s) => s.step === currentStep) || STEPS[0];
  const percent = Math.round((currentStep / STEPS.length) * 100);
  const connectorRatio = (currentStep - 1) / (STEPS.length - 1);

  return (
    <nav aria-label="Tahapan penelitian TensiCare" className={`w-full ${className}`}>
      {/* Mobile summary bar with GPU-composited scaleX progress fill */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between text-xs font-semibold text-[#6B7476] mb-2">
          <span className="text-[#1B4D4A]">
            Tahap <span className="font-mono">{currentStep}/{STEPS.length}</span>: {activeStepInfo.label}
          </span>
          <span className="font-mono tabular-nums text-[#2A7B76]">{percent}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progres penelitian tahap ${currentStep} dari ${STEPS.length}`}
          className="h-2.5 w-full rounded-full bg-[#DCECE5]/70 overflow-hidden"
        >
          <div
            className="h-full w-full rounded-full bg-[#2A7B76] tc-progress-fill"
            style={{ transform: `scaleX(${currentStep / STEPS.length})` }}
          />
        </div>
      </div>

      {/* Tablet / Desktop horizontal stepper with smooth connector track */}
      <div className="hidden sm:block relative">
        <div
          aria-hidden="true"
          className="absolute top-5 left-[8.333%] right-[8.333%] h-0.5 bg-[#E4E9E5] rounded-full overflow-hidden"
        >
          <div
            className="h-full w-full bg-[#2A7B76] tc-progress-fill"
            style={{ transform: `scaleX(${connectorRatio})` }}
          />
        </div>

        <ol className="relative grid grid-cols-6 gap-2 items-start">
          {STEPS.map((item) => {
            const isCompleted = item.step < currentStep;
            const isCurrent = item.step === currentStep;

            return (
              <li
                key={item.step}
                aria-current={isCurrent ? 'step' : undefined}
                className="flex flex-col items-center text-center relative"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-mono tabular-nums transition-all duration-200 ${
                    isCompleted
                      ? 'bg-[#18794E] text-white tc-pill-pop'
                      : isCurrent
                        ? 'bg-[#2A7B76] text-white ring-4 ring-[#DCECE5] shadow-xs tc-pill-pop'
                        : 'bg-[#FAF8F5] text-[#6B7476] border border-[#E4E9E5]'
                  }`}
                >
                  {isCompleted ? <Check size={17} strokeWidth={2.6} aria-hidden="true" /> : item.step}
                </div>
                <span
                  className={`mt-2 text-xs font-semibold leading-tight transition-colors duration-200 ${
                    isCurrent
                      ? 'text-[#1B4D4A]'
                      : isCompleted
                        ? 'text-[#18794E]'
                        : 'text-[#6B7476]'
                  }`}
                >
                  {item.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default ResearchProgress;
