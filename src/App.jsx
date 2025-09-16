import React from 'react';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import AppRouter from './components/AppRouter';
import './styles/globals.css';

const App = () => {
  return (
    <div className="app">
      <NotificationProvider>
        <AuthProvider>
          <AppProvider>
            <AppRouter />
          </AppProvider>
        </AuthProvider>
      </NotificationProvider>
    </div>
  );
};

export default App;