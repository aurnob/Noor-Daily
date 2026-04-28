import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import './lib/i18n';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const Quran = React.lazy(() => import('./pages/Quran'));
const Tasbih = React.lazy(() => import('./pages/Tasbih'));
const Learning = React.lazy(() => import('./pages/Learning'));
const Settings = React.lazy(() => import('./pages/Settings'));

export default function App() {
  return (
    <BrowserRouter>
      <React.Suspense fallback={<div className="flex items-center justify-center h-screen font-mono text-emerald-600">Noor Daily...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="quran" element={<Quran />} />
            <Route path="tasbih" element={<Tasbih />} />
            <Route path="learning" element={<Learning />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  );
}

