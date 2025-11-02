import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import useAuthStore from '@/store/authStore';

// Pages
import Landing from '@/pages/Landing';
import Auth from '@/pages/Auth';
import Dashboard from '@/pages/Dashboard';
import Stage1 from '@/pages/Stage1';
import Stage15 from '@/pages/Stage15';
import Stage2 from '@/pages/Stage2';
import Level1 from '@/pages/Level1';
import Level2 from '@/pages/Level2';
import Level3 from '@/pages/Level3';
import Stage3 from '@/pages/Stage3';
import NotesLibrary from '@/pages/NotesLibrary';
import Reports from '@/pages/Reports';
import Settings from '@/pages/Settings';

import '@/App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/auth" replace />;
};

// Public Route Component (redirect to dashboard if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
        <Route path="/auth" element={<PublicRoute><Auth /></PublicRoute>} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/stage1" element={<ProtectedRoute><Stage1 /></ProtectedRoute>} />
        <Route path="/stage1.5" element={<ProtectedRoute><Stage15 /></ProtectedRoute>} />
        <Route path="/stage2" element={<ProtectedRoute><Stage2 /></ProtectedRoute>} />
        <Route path="/stage2/level1" element={<ProtectedRoute><Level1 /></ProtectedRoute>} />
        <Route path="/stage2/level2" element={<ProtectedRoute><Level2 /></ProtectedRoute>} />
        <Route path="/stage2/level3" element={<ProtectedRoute><Level3 /></ProtectedRoute>} />
        <Route path="/stage3" element={<ProtectedRoute><Stage3 /></ProtectedRoute>} />
        <Route path="/notes" element={<ProtectedRoute><NotesLibrary /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* Catch all - redirect to landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
