import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import { page, pageReady } from './page';

// Each page is its own file, so a visitor downloads only the page they open.
// scripts/prerender.js reads these lines too: keep the form page(() => import('...'), 'Name').
const HomePage = page(() => import('./pages/HomePage'));
const BlogIndex = page(() => import('./components/Guide'), 'BlogIndex');
const BlogPost = page(() => import('./pages/BlogPost'));
const ProjectsIndex = page(() => import('./components/ProjectPages'), 'ProjectsIndex');
const ProjectPage = page(() => import('./components/ProjectPages'), 'ProjectPage');
const ProvincePage = page(() => import('./components/ProjectPages'), 'ProvincePage');
const EvPage = page(() => import('./components/EvPage'));
const BusinessPage = page(() => import('./components/BusinessPage'));
const AddBatteryPage = page(() => import('./components/AddBatteryPage'));
const NotFound = page(() => import('./components/NotFound'));

// Sits after the page, so it runs once the first page works
const Ready = () => { useEffect(pageReady, []); return null; };

// scripts/prerender.js passes its own Router to draw a page on the server
function App({ Router = BrowserRouter, routerProps }) {
  return (
    <Router {...routerProps}>
      <div className="min-h-screen bg-white m-0 p-0 overflow-x-hidden">
        <Navbar />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/projects" element={<ProjectsIndex />} />
            <Route path="/projects/province/:slug" element={<ProvincePage />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/solar-ev-3-phase" element={<EvPage />} />
            <Route path="/solar-factory-hotel-shop" element={<BusinessPage />} />
            <Route path="/add-battery-to-solar" element={<AddBatteryPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Ready />
        </Suspense>
        <Analytics />
      </div>
    </Router>
  );
}

export default App;
