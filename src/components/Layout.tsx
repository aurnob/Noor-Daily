import React from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-[#F8F9F5] font-sans text-gray-800 pb-24">
      <main className="max-w-md mx-auto px-6 py-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};
