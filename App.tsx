import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { AgeGate } from './components/Auth/AgeGate';
import { ChatWidget } from './components/Chat/ChatWidget';
import { BonusWidget } from './components/Promotions/BonusWidget';
import { BottomNav } from './components/Layout/BottomNav';
import { SettingsModal } from './components/Layout/SettingsModal';
import { Landing } from './pages/Landing';
import { Lobby } from './pages/Lobby';
import { Play } from './pages/Play';
import { Wallet } from './pages/Wallet';
import { HistoryPage } from './pages/History';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { VIP } from './pages/VIP';
import { Promotions } from './pages/Promotions';

const Layout = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      
      {/* Interactive Widgets */}
      <ChatWidget isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      <BonusWidget />
      <AgeGate />
      
      {/* Mobile Navigation components */}
      <BottomNav 
        onChatClick={() => setIsChatOpen(!isChatOpen)} 
        onSettingsClick={() => setIsSettingsOpen(true)}
        isChatOpen={isChatOpen}
      />
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/lobby" element={<Lobby />} />
            <Route path="/play/:gameId" element={<Play />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/vip" element={<VIP />} />
            <Route path="/promotions" element={<Promotions />} />
            <Route path="/app" element={<Navigate to="/" replace />} /> {/* Placeholder for App route */}
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;