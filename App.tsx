
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EndpointPage from './pages/EndpointPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-gray-900 text-gray-200">
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/:endpointId" element={<EndpointPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </div>
  );
};

export default App;
