import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import Dashboard from './components/Dashboard.jsx';
import './index.css';

export default function App() {
  const [mini, setMini] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  const sideW = mini ? 72 : 256;

  return (
    <div className="app-bg">
      <div className="app-grid" />

      <Sidebar mini={mini} onToggle={() => setMini(m => !m)} activePage={activePage} onNavigate={setActivePage} />
      <Topbar left={sideW} />

      <main
        className="main-content"
        style={{
          marginLeft: sideW,
          paddingTop: 'var(--topbar-height)',
          minHeight: '100vh',
          position: 'relative',
          zIndex: 1,
          transition: 'margin-left 0.28s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <div style={{ padding: '28px 24px 40px' }}>
          <Dashboard />
        </div>
      </main>

      <Toaster
        position="top-right"
        containerStyle={{ top: 80, right: 20 }}
        toastOptions={{
          duration: 4500,
          style: {
            background: 'rgba(17,24,39,0.95)',
            backdropFilter: 'blur(20px)',
            color: '#F1F5F9',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: '12px',
            fontSize: '0.85rem',
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 8px 32px rgba(0,0,0,0.35)',
            padding: '12px 16px',
          },
        }}
      />
    </div>
  );
}
