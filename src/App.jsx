import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';

import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import Explorer from './pages/Explorer';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ClientDashboard from './pages/ClientDashboard';
import Search from './pages/Search';
import AdminDashboard from './pages/AdminDashboard';
import PublicProfile from './pages/PublicProfile';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes with Global Layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/explore" element={<Explorer />} />
          <Route path="/search" element={<Search />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/profile/:id" element={<PublicProfile />} />
        </Route>
        
        {/* Private Dashboard Route without global layout (stand-alone) */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/client-dashboard" element={<ClientDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </AuthProvider>
  );
}
