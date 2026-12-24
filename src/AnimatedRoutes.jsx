import React, { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
const Welcome = lazy(() => import('./components/welcome/Welcome'));
const Contact = lazy(() => import('./components/contact/Contact'));
const About = lazy(() => import('./components/about/About'));
const Projects = lazy(() => import('./components/projects/Projects'));
const ProjectDetail = lazy(() => import('./components/projects/ProjectDetail'));
import { ThemeProvider, useTheme } from './Them';
const NotFound = lazy(() => import('./components/NotFound'));

function Inner() {
  const location = useLocation();
  const { theme } = useTheme();
  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);
  return (
    <div className="App">
      <AnimatePresence mode="wait">
        <Suspense fallback={null}>
        <Routes location={location} key={location.pathname}>
          <Route path="/"                 element={<Welcome />} />
          <Route path="/about"            element={<About />} />
          <Route path="/projects"         element={<Projects />} />
          <Route path="/projects/:slug"   element={<ProjectDetail />} />
          <Route path="/contact"          element={<Contact />} />
          <Route path="*"                 element={<NotFound />} />
        </Routes>
        </Suspense>
      </AnimatePresence>
    </div>
  );
}

export default function AnimatedRoutes() {
  return (
    <ThemeProvider>
      <Inner />
    </ThemeProvider>
  );
}
