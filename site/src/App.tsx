import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import ContentModeration from './pages/ContentModeration';
import Analytics from './pages/Analytics';
import PendingProducts from './pages/PendingProducts';
import CategoryManagement from './pages/CategoryManagement';
import IssueResolution from './pages/IssueResolution';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import MobileSidebar from './components/layout/MobileSidebar';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-surface-50">
      <Sidebar />
      <MobileSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header openSidebar={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users/*" element={<UserManagement />} />
              <Route path="/pending-products/*" element={<PendingProducts />} />
              <Route path="/content/*" element={<ContentModeration />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/categories" element={<CategoryManagement />} />
              <Route path="/issues/*" element={<IssueResolution />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;