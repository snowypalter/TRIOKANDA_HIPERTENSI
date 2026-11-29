# TensiCare Frontend Routing Guide

## 📋 Overview

Aplikasi TensiCare memiliki 2 path utama:
1. **Public Landing Pages** - Untuk user umum, pasien, dan admin
2. **Research Flow** - Untuk partisipan penelitian

---

## 🛣️ Route Structure

```
/                           → Landing (General)
├── /patient                → PatientLanding (For Patients)
├── /admin                  → AdminLanding (For Admins)
└── /research               → Research Flow
    ├── /step-1             → Step1_InformedConsent
    ├── /step-2             → Step2_RespondentProfile
    ├── /step-3             → Step3_Pretest
    ├── /step-4             → Step4_Education
    ├── /step-5             → Step5_PosttestSUS
    └── /step-6             → Step6_Admin
```

---

## 📦 Implementation with React Router

### Option 1: Simple Routing (Current Setup)

The current `App.tsx` uses a step-based state machine:

```tsx
import React, { useState } from 'react';
import Step1_InformedConsent from './pages/Step1_InformedConsent';
import Step2_RespondentProfile from './pages/Step2_RespondentProfile';
// ... import other steps

type Step = 1 | 2 | 3 | 4 | 5 | 6;

function App() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  
  if (currentStep === 1) return <Step1_InformedConsent />;
  if (currentStep === 2) return <Step2_RespondentProfile />;
  // ... etc
}
```

**Pros**: 
- Simple state management
- No URL changes (good for research)
- Current implementation works well

**Cons**:
- Can't deep-link to steps
- Back button doesn't work naturally

---

### Option 2: React Router (Recommended for Scaling)

```tsx
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import {
  Landing,
  PatientLanding,
  AdminLanding,
  Step1_InformedConsent,
  Step2_RespondentProfile,
  Step3_Pretest,
  Step4_Education,
  Step5_PosttestSUS,
  Step6_Admin,
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/patient" element={<PatientLanding />} />
        <Route path="/admin" element={<AdminLanding />} />
        
        {/* Research Flow */}
        <Route path="/research" element={<ResearchLayout />}>
          <Route path="step-1" element={<Step1_InformedConsent />} />
          <Route path="step-2" element={<Step2_RespondentProfile />} />
          <Route path="step-3" element={<Step3_Pretest />} />
          <Route path="step-4" element={<Step4_Education />} />
          <Route path="step-5" element={<Step5_PosttestSUS />} />
          <Route path="step-6" element={<Step6_Admin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

**Pros**:
- Deep-linking support
- Browser back/forward works
- More scalable
- Better for SEO

**Cons**:
- Slightly more complex
- Requires URL management

---

## 🎯 Landing Page Navigation

### From Landing (General)

```tsx
// Hero CTA buttons
<button onClick={() => navigate('/patient')}>
  Mulai Sekarang → PatientLanding
</button>
<button onClick={() => navigate('/admin')}>
  Login Admin → AdminLanding
</button>
```

### From PatientLanding

```tsx
// Hero CTA button
<button onClick={() => navigate('/research/step-1')}>
  Mulai Sekarang → Start Research
</button>
```

### From AdminLanding

```tsx
// Hero CTA button
<button onClick={() => navigate('/admin/dashboard')}>
  Akses Dashboard → Admin Dashboard
</button>
```

---

## 🔄 Research Flow Navigation

### Between Steps

```tsx
const handleNext = () => {
  navigate(`/research/step-${currentStep + 1}`);
};

const handleBack = () => {
  navigate(`/research/step-${currentStep - 1}`);
};
```

### From Step 6 (Complete)

```tsx
// Options after research completes:
<button onClick={() => navigate('/')}>
  Kembali ke Home
</button>
<button onClick={() => navigate('/patient')}>
  Jelajahi Patient Portal
</button>
```

---

## 📊 Data Flow & State Management

### Current Approach (State Machine)

```tsx
// All research data stored in App state
const [participant, setParticipant] = useState<ResearchParticipant | null>(null);
const [preTest, setPreTest] = useState<PreTest | null>(null);
const [postTest, setPostTest] = useState<PostTest | null>(null);
const [sus, setSus] = useState<SUSResponse | null>(null);
const [chatLog, setChatLog] = useState<{ messages: ChatMessage[]; log: string } | null>(null);

// Pass data as props to steps
<Step1 onNext={handleStep1Next} />
<Step2 onNext={handleStep2Next} initialData={participant} />
```

**For React Router approach**, consider:

1. **Context API** (simplest)
   ```tsx
   const ResearchContext = createContext<ResearchData | null>(null);
   
   <ResearchProvider>
     <Routes>
       <Route path="/research/step-1" element={<Step1 />} />
       {/* ... */}
     </Routes>
   </ResearchProvider>
   ```

2. **Redux** (for complex state)
   ```tsx
   // If state becomes complex
   const participant = useSelector(state => state.research.participant);
   ```

3. **URL Query Params** (stateless)
   ```tsx
   // Store minimal data in URL
   /research/step-2?respondentCode=ABC123
   ```

---

## 🎨 Landing Page Features

### General Landing (`/`)
- Overview of TensiCare platform
- Two main CTAs:
  - "Patient" → `/patient`
  - "Admin" → `/admin`

### Patient Landing (`/patient`)
- Features for patients
- Main CTA: "Mulai Belajar" → `/research/step-1`
- Shows research program benefits

### Admin Landing (`/admin`)
- Features for administrators
- Main CTA: "Akses Dashboard" → `/admin/dashboard`
- Shows analytics and management tools

---

## 🔐 Suggested Enhancements

### 1. Add Authentication Layer
```tsx
// Protect research flow
function ProtectedRoute({ children }) {
  const isAuthenticated = /* ... */;
  return isAuthenticated ? children : <Navigate to="/" />;
}

<Route path="/research/step-1" element={
  <ProtectedRoute>
    <Step1 />
  </ProtectedRoute>
} />
```

### 2. Add Progress Tracking
```tsx
<Route path="/research" element={<ResearchLayout />}>
  {/* Show progress bar: Step 1/6, 2/6, etc */}
</Route>
```

### 3. Add Route Transitions
```tsx
// Smooth page transitions
<motion.div>
  <Routes>
    <Route path="/" element={<Landing />} />
  </Routes>
</motion.div>
```

---

## 📝 Implementation Checklist

- [ ] Choose routing strategy (current state machine vs React Router)
- [ ] Update button click handlers in landing pages
- [ ] Connect PatientLanding to research flow
- [ ] Connect AdminLanding to admin dashboard
- [ ] Add error boundaries for each route
- [ ] Add loading states for transitions
- [ ] Test navigation between all pages
- [ ] Add URL history management (if using router)
- [ ] Add analytics tracking for navigation
- [ ] Deploy and monitor user flows

---

## 💡 Tips

1. **Keep Landing Pages Lightweight**
   - Don't load research logic on landing
   - Lazy load step components

2. **Clear Navigation Patterns**
   - Consistent button styles
   - Clear CTA labels
   - Back buttons on all steps

3. **State Persistence**
   - Consider localStorage for draft research data
   - Allow session recovery if user leaves

4. **Mobile Considerations**
   - Test navigation on mobile
   - Ensure buttons are large enough
   - Handle back button behavior

5. **Analytics**
   - Track which landing page has highest conversion
   - Monitor research completion rates
   - Track drop-off points

---

## 🚀 Quick Start

To implement basic routing with the new landing pages:

1. Update button handlers in `Landing.tsx`:
   ```tsx
   onClick={() => navigate('/patient')}
   onClick={() => navigate('/admin')}
   ```

2. Update button handlers in `PatientLanding.tsx`:
   ```tsx
   onClick={() => navigate('/research/step-1')}
   ```

3. If using current state machine approach, you can also keep it as-is and just show landing pages conditionally:
   ```tsx
   const [view, setView] = useState<'landing' | 'patient' | 'research'>('landing');
   
   return (
     <>
       {view === 'landing' && <Landing setView={setView} />}
       {view === 'patient' && <PatientLanding setView={setView} />}
       {view === 'research' && <ResearchFlow />}
     </>
   );
   ```

---

Happy routing! 🎉
