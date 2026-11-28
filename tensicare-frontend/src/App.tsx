import React, { useState, useEffect } from 'react';
import Step1_InformedConsent from './pages/Step1_InformedConsent';
import Step2_RespondentProfile from './pages/Step2_RespondentProfile';
import Step3_Pretest from './pages/Step3_Pretest';
import Step4_Education from './pages/Step4_Education';
import Step5_PosttestSUS from './pages/Step5_PosttestSUS';
import Step6_Admin from './pages/Step6_Admin';
import { ResearchParticipant, PreTest, PostTest, SUSResponse, ChatMessage, ResearchData } from './types';
import { checkHealth } from './utils/api';

type Step = 1 | 2 | 3 | 4 | 5 | 6;

function App() {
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

  const handleStep1Next = (respondentCode: string) => {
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

  // If backend not connected, show error
  if (!apiConnected) {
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
            <button
              onClick={() => window.location.reload()}
              className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render current step
  if (currentStep === 1 && participant === null) {
    return (
      <Step1_InformedConsent
        onNext={(code) => {
          setParticipant({ respondentCode: code } as any);
          handleStep1Next(code);
        }}
      />
    );
  }

  if (currentStep === 2 && participant) {
    return (
      <Step2_RespondentProfile
        respondentCode={participant.respondentCode}
        onNext={handleStep2Next}
        onBack={handleStep2Back}
        initialData={participant}
      />
    );
  }

  if (currentStep === 3 && participant) {
    return (
      <Step3_Pretest
        respondentCode={participant.respondentCode}
        onNext={handleStep3Next}
        onBack={handleStep3Back}
      />
    );
  }

  if (currentStep === 4 && participant) {
    return (
      <Step4_Education
        respondentCode={participant.respondentCode}
        onNext={handleStep4Next}
        onBack={handleStep4Back}
      />
    );
  }

  if (currentStep === 5 && participant) {
    return (
      <Step5_PosttestSUS
        respondentCode={participant.respondentCode}
        onNext={handleStep5Next}
        onBack={handleStep5Back}
      />
    );
  }

  if (currentStep === 6 && participant && preTest && postTest && sus && chatLog) {
    const researchData: ResearchData = {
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
    };

    return <Step6_Admin researchData={researchData} />;
  }

  // Fallback
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  );
}

export default App;
