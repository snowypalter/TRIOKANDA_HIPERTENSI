/**
 * EXAMPLE: App.tsx with Landing Page Routing
 * 
 * This is an example of how to integrate the new landing pages
 * with the existing research flow. Choose the approach that best
 * fits your needs.
 */

import React, { useState } from 'react';
import { ResearchParticipant, PreTest, PostTest, SUSResponse, ChatMessage, ResearchData } from './types';
import { checkHealth } from './utils/api';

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
  // Navigation
  const [view, setView] = useState<AppView>('landing');

  // Research Flow State
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [apiConnected, setApiConnected] = useState(false);
  const [apiError, setApiError] = useState('');

  const [participant, setParticipant] = useState<ResearchParticipant | null>(null);
  const [preTest, setPreTest] = useState<PreTest | null>(null);
  const [postTest, setPostTest] = useState<PostTest | null>(null);
  const [sus, setSus] = useState<SUSResponse | null>(null);
  const [chatLog, setChatLog] = useState<{ messages: ChatMessage[]; log: string } | null>(null);

  // Check backend connection
  React.useEffect(() => {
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

  // ============================================
  // LANDING PAGE HANDLERS
  // ============================================

  const handleLandingNavigation = (target: 'patient' | 'admin') => {
    if (target === 'patient') {
      setView('patient-landing');
    } else if (target === 'admin') {
      setView('admin-landing');
    }
  };

  const handlePatientLandingStart = () => {
    // Reset research state
    setCurrentStep(1);
    setParticipant(null);
    setPreTest(null);
    setPostTest(null);
    setSus(null);
    setChatLog(null);
    
    // Navigate to research
    setView('research');
  };

  const handleAdminLandingAccess = () => {
    // Navigate to admin dashboard
    // For now, just go to research/step-6
    // In a real app, would have separate admin dashboard
    alert('Admin Dashboard - Redirect to your admin panel');
  };

  const handleBackToLanding = () => {
    setView('landing');
  };

  // ============================================
  // RESEARCH FLOW HANDLERS
  // ============================================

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

  // ============================================
  // RENDER LOGIC
  // ============================================

  // Check API connection first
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
            <button
              onClick={() => setView('landing')}
              className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg"
            >
              Kembali ke Landing
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render Landing
  if (view === 'landing') {
    return (
      <LandingWrapper
        onPatientClick={() => handleLandingNavigation('patient')}
        onAdminClick={() => handleLandingNavigation('admin')}
      />
    );
  }

  // Render Patient Landing
  if (view === 'patient-landing') {
    return (
      <PatientLandingWrapper
        onStart={handlePatientLandingStart}
        onBack={handleBackToLanding}
      />
    );
  }

  // Render Admin Landing
  if (view === 'admin-landing') {
    return (
      <AdminLandingWrapper
        onAccess={handleAdminLandingAccess}
        onBack={handleBackToLanding}
      />
    );
  }

  // Render Research Flow
  if (view === 'research') {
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

      return (
        <div>
          <Step6_Admin researchData={researchData} />
          <div className="text-center py-4">
            <button
              onClick={handleBackToLanding}
              className="px-6 py-2 bg-teal-900 hover:bg-teal-800 text-white rounded-lg font-semibold"
            >
              Kembali ke Landing
            </button>
          </div>
        </div>
      );
    }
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

// ============================================
// WRAPPER COMPONENTS
// ============================================

interface LandingWrapperProps {
  onPatientClick: () => void;
  onAdminClick: () => void;
}

function LandingWrapper({ onPatientClick, onAdminClick }: LandingWrapperProps) {
  return (
    <Landing />
    // TODO: Add button handlers in Landing.tsx to call onPatientClick / onAdminClick
  );
}

interface PatientLandingWrapperProps {
  onStart: () => void;
  onBack: () => void;
}

function PatientLandingWrapper({ onStart, onBack }: PatientLandingWrapperProps) {
  return (
    <PatientLanding />
    // TODO: Add button handlers in PatientLanding.tsx to call onStart
  );
}

interface AdminLandingWrapperProps {
  onAccess: () => void;
  onBack: () => void;
}

function AdminLandingWrapper({ onAccess, onBack }: AdminLandingWrapperProps) {
  return (
    <AdminLanding />
    // TODO: Add button handlers in AdminLanding.tsx to call onAccess
  );
}

export default AppWithRouting;

/**
 * HOW TO USE THIS:
 * 
 * 1. This is an EXAMPLE showing how to integrate landing pages
 * 2. Copy this logic into your App.tsx
 * 3. Update button click handlers in Landing.tsx, PatientLanding.tsx, AdminLanding.tsx
 * 4. Replace the LandingWrapper, PatientLandingWrapper, AdminLandingWrapper with 
 *    passing the callback functions to the actual components
 * 
 * Example in Landing.tsx:
 * 
 * interface LandingProps {
 *   onPatientClick?: () => void;
 *   onAdminClick?: () => void;
 * }
 * 
 * const Landing: React.FC<LandingProps> = ({ onPatientClick, onAdminClick }) => {
 *   return (
 *     <button onClick={onPatientClick}>For Patients</button>
 *     <button onClick={onAdminClick}>For Admins</button>
 *   )
 * }
 * 
 * Then in AppWithRouting:
 * <Landing onPatientClick={onPatientClick} onAdminClick={onAdminClick} />
 */
