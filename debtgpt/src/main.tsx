import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import TermsAndConditions from './pages/TermsAndConditions.tsx';
import PrivacyPolicy from './pages/PrivacyPolicy.tsx';
import ThankYou from './pages/ThankYou.tsx';
import QualifiedThankYou from './pages/QualifiedThankYou.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/ThankYou" element={<ThankYou />} />
        <Route path="/QualifiedThankYou" element={<QualifiedThankYou />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
