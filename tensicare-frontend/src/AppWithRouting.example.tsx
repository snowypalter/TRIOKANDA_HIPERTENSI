/**
 * EXAMPLE: App.tsx with Landing Page Routing
 *
 * Referensi contoh integrasi halaman landing dengan alur penelitian 6 tahap.
 */

import React, { useState } from 'react';
import { ResearchParticipant, PreTest, PostTest, SUSResponse, ChatMessage, ResearchData } from './types';
import { getBackendHealth } from './utils/api';

// Landing Pages
import Landing from './pages/Landing';
import PatientLanding from './pages/PatientLanding';
import AdminLanding from './pages/AdminLanding';

// Research Flow Pages
import Step1_InformedConsent from './pages/Step1_InformedConsent';
import Step2_RespondentProfile from './pages/Step2_RespondentProfile';
import Step3_Pretest from './pages/Step3_Pretest';
import Step4_Education from './pages/Step4_Education';
import Step5_PosttestSUS from './pages/Step5_PosttestSUS';
import Step6_Admin from './pages/Step6_Admin';

type AppView = 'landing' | 'patient-landing' | 'admin-landing' | 'research';
type Step = 1 | 2 | 3 | 4 | 5 | 6;

function AppWithRouting() {
  const [view, setView] = useState<AppView>('landing');
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [apiConnected, setApiConnected] = useState(false);

  const [participant, setParticipant] = useState<ResearchParticipant | null>(null);
  const [preTest, setPreTest] = useState<PreTest | null>(null);
  const [postTest, setPostTest] = useState<PostTest | null>(null);
  const [sus, setSus] = useState<SUSResponse | null>(null);
  const [chatLog, setChatLog] = useState<{ messages: ChatMessage[]; log: string } | null>(null);

  React.useEffect(() => {
    const checkConnection = async () => {
      const result = await getBackendHealth();
      setApiConnected(result.connected);
    };

    checkConnection();
  }, []);

  const handlePatientLandingStart = () => {
    setCurrentStep(1);
    setParticipant(null);
    setPreTest(null);
    setPostTest(null);
    setSus(null);
    setChatLog(null);
    setView('research');
  };

  const handleBackToLanding = () => {
    setView('landing');
  };

  const handleStep1Next = (respondentCode: string) => {
    setParticipant({
      respondentCode,
      age: 50,
      gender: 'M',
      education: 'SMA',
      occupation: 'Swasta',
      bpMedication: true,
      bpMedicationDuration: '1-6_months',
      comorbidity: 'none',
    });
    setCurrentStep(2);
  };

  const handleStep2Next = (data: ResearchParticipant) => {
    setParticipant(data);
    setCurrentStep(3);
  };

  const handleStep3Next = (data: PreTest) => {
    setPreTest(data);
    setCurrentStep(4);
  };

  const handleStep4Next = (data: { messages: ChatMessage[]; log: string }) => {
    setChatLog(data);
    setCurrentStep(5);
  };

  const handleStep5Next = (data: { posttest: PostTest; sus: SUSResponse }) => {
    setPostTest(data.posttest);
    setSus(data.sus);
    setCurrentStep(6);
  };

  if (view === 'landing') {
    return (
      <Landing
        onLaunchApp={handlePatientLandingStart}
        onPatientClick={() => setView('patient-landing')}
        onAdminClick={() => setView('admin-landing')}
      />
    );
  }

  if (view === 'patient-landing') {
    return (
      <PatientLanding
        onStartResearch={handlePatientLandingStart}
        onExploreModules={handleBackToLanding}
        onBack={handleBackToLanding}
      />
    );
  }

  if (view === 'admin-landing') {
    return <AdminLanding onBack={handleBackToLanding} />;
  }

  if (view === 'research') {
    if (currentStep === 1) {
      return <Step1_InformedConsent onNext={handleStep1Next} />;
    }

    if (currentStep === 2 && participant) {
      return (
        <Step2_RespondentProfile
          respondentCode={participant.respondentCode}
          onNext={handleStep2Next}
          onBack={() => setCurrentStep(1)}
          initialData={participant}
        />
      );
    }

    if (currentStep === 3 && participant) {
      return (
        <Step3_Pretest
          respondentCode={participant.respondentCode}
          onNext={handleStep3Next}
          onBack={() => setCurrentStep(2)}
        />
      );
    }

    if (currentStep === 4 && participant) {
      return (
        <Step4_Education
          respondentCode={participant.respondentCode}
          onNext={handleStep4Next}
          onBack={() => setCurrentStep(3)}
        />
      );
    }

    if (currentStep === 5 && participant) {
      return (
        <Step5_PosttestSUS
          respondentCode={participant.respondentCode}
          onNext={handleStep5Next}
          onBack={() => setCurrentStep(4)}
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

      return (
        <div>
          <p className="sr-only">Status API: {apiConnected ? 'Online' : 'Offline'}</p>
          <Step6_Admin researchData={researchData} onBackToHome={handleBackToLanding} />
        </div>
      );
    }
  }

  return null;
}

export default AppWithRouting;
