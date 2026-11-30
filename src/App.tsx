import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';

// Master Shared Layout
import { AppShell } from './components/layout/AppShell';
import { ScrollToTop } from './components/layout/ScrollToTop';

// Placeholder view for modules being developed by team members
import { ComingSoon } from './pages/ComingSoon';
import { LaunchpadDashboard } from './pages/LaunchpadDashboard';

// Module 01: Theory Dojo (Exact components from zip)
import { Lesson } from './pages/theory-dojo/Lesson';
import { CodePuzzle } from './pages/theory-dojo/CodePuzzle';
import { PuzzleComplete } from './pages/theory-dojo/PuzzleComplete';
import { PuzzlePractice } from './pages/theory-dojo/PuzzlePractice';
import { MyProgress } from './pages/theory-dojo/MyProgress';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Toaster
          position="bottom-right"
          richColors
          closeButton
          toastOptions={{ style: { fontFamily: 'Inter, sans-serif' } }}
        />
        <Routes>
          {/* Main App Layout Shell */}
          <Route element={<AppShell />}>
            {/* Dashboard / Launchpad */}
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<LaunchpadDashboard />} />
            <Route path="/launchpad" element={<Navigate to="/dashboard" replace />} />

            {/* Module 01: Theory Dojo (Exact routes from zip) */}
            <Route path="/theory-dojo" element={<Lesson />} />
            <Route path="/theory-dojo/puzzle" element={<CodePuzzle />} />
            <Route path="/theory-dojo/result/complete" element={<PuzzleComplete />} />
            <Route path="/theory-dojo/result/practice" element={<PuzzlePractice />} />
            <Route path="/theory-dojo/progress" element={<MyProgress />} />
            <Route path="/guided/*" element={<ComingSoon />} />
            <Route path="/guided-workspace" element={<ComingSoon />} />
            <Route path="/arena/*" element={<ComingSoon />} />
            <Route path="/debug-arena" element={<ComingSoon />} />
            <Route path="/blogs/*" element={<ComingSoon />} />
            <Route path="/community/*" element={<ComingSoon />} />
            <Route path="/mentorship/*" element={<ComingSoon />} />
            <Route path="/leaderboard/*" element={<ComingSoon />} />

            {/* Utility Pages */}
            <Route path="/settings" element={<ComingSoon />} />
            <Route path="/help" element={<ComingSoon />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
export default App;
