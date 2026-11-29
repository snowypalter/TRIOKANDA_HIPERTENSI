import React, { useState, useEffect } from 'react';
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
import { ResearchParticipant, PreTest, PostTest, SUSResponse, ChatMessage, ResearchData } from './types';
import { checkHealth } from './utils/api';

type AppView = 'landing' | 'patient' | 'admin' | 'research' | 'design-system';
type Step = 1 | 2 | 3 | 4 | 5 | 6;

function App() {
  const [view, setView] = useState<AppView>('landing');
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [apiConnected, setApiConnected] = useState(false);
  const [apiError, setApiError] = useState('');

  const [participant, setParticipant] = useState<ResearchParticipant | null>(null);
  const [preTest, setPreTest] = useState<PreTest | null>(null);
  const [postTest, setPostTest] = useState<PostTest | null>(null);
  const [sus, setSus] = useState<SUSResponse | null>(null);
  const [chatLog, setChatLog] = useState<{ messages: ChatMessage[]; log: string } | null>(null);

  // Check backend connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        await checkHealth();
        setApiConnected(true);
        setApiError('');
      } catch (error) {
        const msg = error instanceof Error ? error.message : 'Tidak dapat terhubung ke backend';
        setApiError(msg);
        setApiConnected(false);
      }
    };

    checkConnection();
  }, []);

  const handleStep1Next = (_respondentCode: string) => {
    setCurrentStep(2);
  };

  const handleStep2Next = (data: ResearchParticipant) => {
    setParticipant(data);
    setCurrentStep(3);
  };

  const handleStep2Back = () => {
    setCurrentStep(1);
  };

  const handleStep3Next = (data: PreTest) => {
    setPreTest(data);
    setCurrentStep(4);
  };

  const handleStep3Back = () => {
    setCurrentStep(2);
  };

  const handleStep4Next = (data: { messages: ChatMessage[]; log: string }) => {
    setChatLog(data);
    setCurrentStep(5);
  };

  const handleStep4Back = () => {
    setCurrentStep(3);
  };

  const handleStep5Next = (data: { posttest: PostTest; sus: SUSResponse }) => {
    setPostTest(data.posttest);
    setSus(data.sus);
    setCurrentStep(6);
  };

  const handleStep5Back = () => {
    setCurrentStep(4);
  };

  // 1. RENDER LANDING PAGE
  if (view === 'landing') {
    return (
      <Landing
        onLaunchApp={() => setView('research')}
        onPatientClick={() => setView('patient')}
        onAdminClick={() => setView('admin')}
        onDesignSystemClick={() => setView('design-system')}
      />
    );
  }

  // 1.1 RENDER DESIGN SYSTEM SHOWCASE
  if (view === 'design-system') {
    return <DesignSystemShowcase onBackToApp={() => setView('landing')} />;
  }

  // 2. RENDER PATIENT LANDING
  if (view === 'patient') {
    return (
      <div>
        <div className="bg-neutral-900 text-white text-xs px-4 py-2 flex items-center justify-between border-b border-neutral-800">
          <span>TensiCare - Patient Landing View</span>
          <button
            onClick={() => setView('landing')}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full transition"
          >
            &larr; Kembali ke Landing Diagram
          </button>
        </div>
        <PatientLanding />
      </div>
    );
  }

  // 3. RENDER ADMIN LANDING / RESEARCH PORTAL
  if (view === 'admin') {
    return <AdminLanding onBack={() => setView('landing')} />;
  }

  // 4. RESEARCH FLOW VIEW
  // If backend not connected and trying to do research, show clear guide with back button
  if (!apiConnected && view === 'research') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <div className="text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-red-600 mb-4">Backend Tidak Terhubung</h1>
            <p className="text-gray-700 mb-6">{apiError}</p>
            <div className="text-left bg-red-50 border border-red-300 rounded-lg p-4 mb-6">
              <p className="text-sm font-semibold text-gray-800 mb-2">Pastikan backend sudah berjalan:</p>
              <code className="text-xs text-gray-600 block">
                cd tensicare-backend
                <br />
                npm run dev
              </code>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setView('landing')}
                className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded-lg transition"
              >
                &larr; Kembali
              </button>
              <button
                onClick={() => window.location.reload()}
                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
              >
                Coba Lagi
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render current step with back navigation to landing
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-neutral-900 text-neutral-300 text-xs px-4 py-2 flex items-center justify-between border-b border-neutral-800">
        <span>TensiCare Research Flow &bull; Step {currentStep} of 6</span>
        <button
          onClick={() => setView('landing')}
          className="text-neutral-400 hover:text-white transition"
        >
          &larr; Ke Halaman Depan (Landing)
        </button>
      </div>

      <div className="flex-1">
        {currentStep === 1 && (
          <Step1_InformedConsent
            onNext={(code) => {
              setParticipant({ respondentCode: code } as any);
              handleStep1Next(code);
            }}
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

        {currentStep === 6 && participant && preTest && postTest && sus && chatLog && (
          <Step6_Admin
            researchData={{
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
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
