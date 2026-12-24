import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BlogDetail from './components/BlogDetail';

// scripts/prerender.js passes its own Router to draw a page on the server
function App({ Router = BrowserRouter, routerProps }) {
  return (
    <Router {...routerProps}>
      <div className="min-h-screen bg-white m-0 p-0 overflow-x-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="*" element={<BlogDetail />} />
        </Routes>
        <Analytics />
      </div>
    </Router>
  );
}

export default App;
