import React from 'react';
import { MentorshipRoutes } from './modules/mentorship/MentorshipRoutes';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';

// Master Shared Layout
import { AppShell } from './components/layout/AppShell';
import { ScrollToTop } from './components/layout/ScrollToTop';

// Placeholder view for modules being developed by team members
import { ComingSoon } from './pages/ComingSoon';
import { LaunchpadDashboard } from './pages/LaunchpadDashboard';

// Feature 01: Guided Coding Workspace
import { GuidedCatalogPage, WorkspacePage } from './modules/guided';

// Module 01: Theory Dojo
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

            {/* Feature 01: Guided Coding Workspace */}
            <Route path="/guided" element={<GuidedCatalogPage />} />
            <Route path="/guided/:projectId/workspace" element={<WorkspacePage />} />
            <Route path="/guided/*" element={<Navigate to="/guided" replace />} />
            <Route path="/workspace" element={<Navigate to="/guided/mern-task-manager/workspace" replace />} />
            <Route path="/guided-workspace" element={<Navigate to="/guided" replace />} />

            {/* Module 01: Theory Dojo */}
            <Route path="/theory-dojo" element={<Lesson />} />
            <Route path="/theory-dojo/puzzle" element={<CodePuzzle />} />
            <Route path="/theory-dojo/result/complete" element={<PuzzleComplete />} />
            <Route path="/theory-dojo/result/practice" element={<PuzzlePractice />} />
            <Route path="/theory-dojo/progress" element={<MyProgress />} />

            {/* Other Feature Modules - Handled by ComingSoon until each member connects their module */}
            <Route path="/arena/*" element={<ComingSoon />} />
            <Route path="/debug-arena" element={<ComingSoon />} />
            <Route path="/blogs/*" element={<ComingSoon />} />
            <Route path="/community/*" element={<ComingSoon />} />
            <Route path="/mentorship/*" element={<MentorshipRoutes />} />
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
