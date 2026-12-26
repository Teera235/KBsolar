import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BlogDetail from './components/BlogDetail';
import Guide, { BlogIndex } from './components/Guide';
import { guides } from './data/guides';
import EvPage from './components/EvPage';
import { ev } from './data/ev';
import { ProjectPage, ProjectsIndex, ProvincePage } from './components/ProjectPages';

// scripts/prerender.js passes its own Router to draw a page on the server
function App({ Router = BrowserRouter, routerProps }) {
  return (
    <Router {...routerProps}>
      <div className="min-h-screen bg-white m-0 p-0 overflow-x-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogIndex />} />
          {guides.map((g) => <Route key={g.slug} path={`/blog/${g.slug}`} element={<Guide guide={g} />} />)}
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/projects" element={<ProjectsIndex />} />
          <Route path="/projects/province/:slug" element={<ProvincePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path={`/${ev.slug}`} element={<EvPage />} />
          <Route path="*" element={<BlogDetail />} />
        </Routes>
        <Analytics />
      </div>
    </Router>
  );
}

export default App;
