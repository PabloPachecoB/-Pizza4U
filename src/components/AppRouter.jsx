import React from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import WebsiteLayout from './website/WebsiteLayout';
import AdminLayout from './admin/AdminLayout';
import LoginForm from '../auth/LoginForm';

const AppRouter = () => {
  const { currentView, setCurrentView } = useApp();
  const { isAuthenticated, showLoginModal, setShowLoginModal } = useAuth();

  const handleViewChange = (view) => {
    if (view === 'admin' && !isAuthenticated) {
      setShowLoginModal(true);
    } else {
      setCurrentView(view);
    }
  };

  return (
    <>
      {currentView === 'website' && (
        <WebsiteLayout onSwitchToAdmin={() => handleViewChange('admin')} />
      )}
      
      {currentView === 'admin' && isAuthenticated && (
        <AdminLayout onSwitchToWebsite={() => setCurrentView('website')} />
      )}

      {showLoginModal && (
        <LoginForm onClose={() => setShowLoginModal(false)} />
      )}
    </>
  );
};

export default AppRouter;