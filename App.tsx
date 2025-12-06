import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import UsersPage from './pages/UsersPage';
import ProductAnalyticsPage from './pages/ProductAnalyticsPage';
import { User } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <HashRouter>
      <div className="min-h-screen font-sans bg-[#0B0F19] text-fibra-text selection:bg-fibra-blue selection:text-white">
        <Routes>
          <Route 
            path="/" 
            element={
              !currentUser ? (
                <LoginPage onLogin={handleLogin} />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            } 
          />
          
          <Route
            path="/*"
            element={
              currentUser ? (
                <div className="flex min-h-screen">
                  <Sidebar user={currentUser} onLogout={handleLogout} />
                  <main className="flex-1 ml-64 p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                      <Routes>
                        <Route path="/dashboard" element={<DashboardPage user={currentUser} />} />
                        <Route path="/orders" element={<OrdersPage user={currentUser} />} />
                        <Route path="/orders/:id" element={<OrderDetailPage user={currentUser} />} />
                        
                        <Route path="/analytics" element={
                          currentUser.role === 'client'
                            ? <ProductAnalyticsPage user={currentUser} />
                            : <Navigate to="/dashboard" replace />
                        } />

                        {/* Admin Only Routes */}
                        <Route path="/users" element={
                          currentUser.role === 'admin' 
                            ? <UsersPage user={currentUser} />
                            : <Navigate to="/dashboard" replace />
                        } />
                        
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                      </Routes>
                    </div>
                  </main>
                </div>
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;