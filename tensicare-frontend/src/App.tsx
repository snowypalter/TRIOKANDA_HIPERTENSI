import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  type Transition,
  type Variants,
} from 'framer-motion';
import Landing from './pages/Landing';
import PatientLanding from './pages/PatientLanding';
import AdminLanding from './pages/AdminLanding';
import DesignSystemShowcase from './pages/DesignSystemShowcase';
import Step1_InformedConsent from './pages/Step1_InformedConsent';
import Step2_RespondentProfile from './pages/Step2_RespondentProfile';
import Step3_Pretest from './pages/Step3_Pretest';
import Step4_Education from './pages/Step4_Education';
import Step5_PosttestSUS from './pages/Step5_PosttestSUS';
import Step6_Admin from './pages/Step6_Admin';
import ServiceStatus from './components/ui/ServiceStatus';
import ThemeToggle from './components/ui/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';
import {
  ResearchParticipant,
  PreTest,
  PostTest,
  SUSResponse,
  ChatMessage,
  ResearchData,
} from './types';
import { BackendHealthResult, getBackendHealth } from './utils/api';

type AppView = 'landing' | 'patient' | 'admin' | 'research' | 'design-system';
type Step = 1 | 2 | 3 | 4 | 5 | 6;
type Direction = 'forward' | 'backward';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const scrollToTopAccessible = () => {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
};

function AppContent() {
  const prefersReducedMotion = useReducedMotion();
  const [view, setView] = useState<AppView>('landing');
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [stepDirection, setStepDirection] = useState<Direction>('forward');
  const [checkingBackend, setCheckingBackend] = useState(true);
  const [backendHealth, setBackendHealth] = useState<BackendHealthResult>({
    connected: false,
    status: 'offline',
    message: 'Memeriksa ketersediaan backend...',
  });

  const [participant, setParticipant] = useState<ResearchParticipant | null>(null);
  const [preTest, setPreTest] = useState<PreTest | null>(null);
  const [postTest, setPostTest] = useState<PostTest | null>(null);
  const [sus, setSus] = useState<SUSResponse | null>(null);
  const [chatLog, setChatLog] = useState<{ messages: ChatMessage[]; log: string } | null>(null);

  const verifyBackend = useCallback(async () => {
    setCheckingBackend(true);
    const result = await getBackendHealth();
    setBackendHealth(result);
    setCheckingBackend(false);
  }, []);

  useEffect(() => {
    verifyBackend();
  }, [verifyBackend]);

  const navigateView = (nextView: AppView) => {
    setView(nextView);
  };

  const navigateStep = (nextStep: Step, direction: Direction) => {
    setStepDirection(direction);
    setCurrentStep(nextStep);
  };

  const startFreshResearch = () => {
    setStepDirection('forward');
    setCurrentStep(1);
    setParticipant(null);
    setPreTest(null);
    setPostTest(null);
    setSus(null);
    setChatLog(null);
    navigateView('research');
  };

  const handleStep1Next = (respondentCode: string) => {
    setParticipant((prev) => ({
      respondentCode,
      age: prev?.age ?? 50,
      gender: prev?.gender ?? 'M',
      education: prev?.education ?? 'SMA',
      occupation: prev?.occupation ?? 'Swasta',
      bpMedication: prev?.bpMedication ?? true,
      bpMedicationDuration: prev?.bpMedicationDuration ?? '1-6_months',
      comorbidity: prev?.comorbidity ?? 'none',
    }));
    navigateStep(2, 'forward');
  };

  const handleStep2Next = (data: ResearchParticipant) => {
    setParticipant(data);
    navigateStep(3, 'forward');
  };

  const handleStep2Back = () => {
    navigateStep(1, 'backward');
  };

  const handleStep3Next = (data: PreTest) => {
    setPreTest(data);
    navigateStep(4, 'forward');
  };

  const handleStep3Back = () => {
    navigateStep(2, 'backward');
  };

  const handleStep4Next = (data: { messages: ChatMessage[]; log: string }) => {
    setChatLog(data);
    navigateStep(5, 'forward');
  };

  const handleStep4Back = () => {
    navigateStep(3, 'backward');
  };

  const handleStep5Next = (data: { posttest: PostTest; sus: SUSResponse }) => {
    setPostTest(data.posttest);
    setSus(data.sus);
    navigateStep(6, 'forward');
  };

  const handleStep5Back = () => {
    navigateStep(4, 'backward');
  };

  const completedResearchData: ResearchData | null =
    participant && preTest && postTest && sus && chatLog
      ? {
          participant,
          preTest,
          postTest,
          sus,
          chatLog: {
            respondentCode: participant.respondentCode,
            messages: chatLog.messages,
            startTime: preTest.startTime,
            endTime: sus.endTime,
            totalMessages: chatLog.messages.length,
          },
        }
      : null;

  const viewTransition: Transition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.22, ease: EASE_OUT_EXPO };

  const viewVariants: Variants = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: viewTransition,
      transitionEnd: { transform: 'none' },
    },
    exit: prefersReducedMotion
      ? { opacity: 0, transition: { duration: 0.01 } }
      : { opacity: 0, y: -8, transition: { duration: 0.16, ease: EASE_OUT_EXPO } },
  };

  const stepVariants: Variants = {
    initial: (direction: Direction) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: direction === 'forward' ? 28 : -28 },
    animate: {
      opacity: 1,
      x: 0,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : { duration: 0.24, ease: EASE_OUT_EXPO },
      transitionEnd: { transform: 'none' },
    },
    exit: (direction: Direction) =>
      prefersReducedMotion
        ? { opacity: 0, transition: { duration: 0.01 } }
        : {
            opacity: 0,
            x: direction === 'forward' ? -24 : 24,
            transition: { duration: 0.16, ease: EASE_OUT_EXPO },
          },
  };

  return (
    <AnimatePresence mode="wait" onExitComplete={scrollToTopAccessible}>
      {view === 'landing' && (
        <motion.div
          key="view-landing"
          variants={viewVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Landing
            onLaunchApp={startFreshResearch}
            onPatientClick={() => navigateView('patient')}
            onAdminClick={() => navigateView('admin')}
            onDesignSystemClick={() => navigateView('design-system')}
          />
        </motion.div>
      )}

      {view === 'design-system' && (
        <motion.div
          key="view-design-system"
          variants={viewVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <DesignSystemShowcase onBackToApp={() => navigateView('landing')} />
        </motion.div>
      )}

      {view === 'patient' && (
        <motion.div
          key="view-patient"
          variants={viewVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <PatientLanding
            onStartResearch={startFreshResearch}
            onExploreModules={() => navigateView('landing')}
            onBack={() => navigateView('landing')}
          />
        </motion.div>
      )}

      {view === 'admin' && (
        <motion.div
          key="view-admin"
          variants={viewVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <AdminLanding
            onBack={() => navigateView('landing')}
            latestResearchData={completedResearchData}
          />
        </motion.div>
      )}

      {view === 'research' && (
        <motion.div
          key="view-research"
          variants={viewVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen flex flex-col bg-[#FAF8F5] overflow-x-clip"
        >
          <div className="sticky top-0 z-50 min-h-[46px] bg-[#1B4D4A]/95 backdrop-blur-md border-b border-white/10 shadow-xs text-white text-xs sm:text-sm px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-semibold truncate">
                Alur Penelitian TensiCare &bull; Pahami. Peduli. Kendalikan.
              </span>
              <motion.span
                key={currentStep}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="px-2.5 py-0.5 rounded-full bg-[#2A7B76] text-[#EAF5F0] font-mono text-xs tabular-nums shrink-0"
              >
                Tahap {currentStep}/6
              </motion.span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <ThemeToggle variant="onDark" compactOnMobile />
              <button
                type="button"
                onClick={() => navigateView('landing')}
                className="tc-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>
                  <span className="hidden sm:inline">Ke </span>Halaman Utama
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {!checkingBackend && !backendHealth.connected && (
              <motion.div
                key="research-offline-banner"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-4"
              >
                <ServiceStatus
                  compact
                  state="offline"
                  title="Mode Penelitian Lokal (Backend Belum Terhubung)"
                  description={`${backendHealth.message} Tahap 1–6 tetap dapat diselesaikan dan diekspor ke berkas CSV pada Tahap 6, sementara layanan Chatbot AI tidak aktif.`}
                  onRetry={verifyBackend}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence
            mode="wait"
            custom={stepDirection}
            onExitComplete={scrollToTopAccessible}
          >
            <motion.div
              key={`step-${currentStep}`}
              custom={stepDirection}
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex-1"
            >
              {currentStep === 1 && (
                <Step1_InformedConsent
                  initialCode={participant?.respondentCode || ''}
                  onNext={handleStep1Next}
                />
              )}

              {currentStep === 2 && participant && (
                <Step2_RespondentProfile
                  respondentCode={participant.respondentCode}
                  onNext={handleStep2Next}
                  onBack={handleStep2Back}
                  initialData={participant}
                />
              )}

              {currentStep === 3 && participant && (
                <Step3_Pretest
                  respondentCode={participant.respondentCode}
                  onNext={handleStep3Next}
                  onBack={handleStep3Back}
                />
              )}

              {currentStep === 4 && participant && (
                <Step4_Education
                  respondentCode={participant.respondentCode}
                  onNext={handleStep4Next}
                  onBack={handleStep4Back}
                />
              )}

              {currentStep === 5 && participant && (
                <Step5_PosttestSUS
                  respondentCode={participant.respondentCode}
                  onNext={handleStep5Next}
                  onBack={handleStep5Back}
                />
              )}

              {currentStep === 6 && completedResearchData && (
                <Step6_Admin
                  researchData={completedResearchData}
                  onBackToHome={() => navigateView('landing')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <AppContent />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
