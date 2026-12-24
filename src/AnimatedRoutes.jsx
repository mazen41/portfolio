import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Welcome  from './components/welcome/Welcome';
import Contact  from './components/contact/Contact';
import About    from './components/about/About';
import Projects from './components/projects/Projects';
import ProjectDetail from './components/projects/ProjectDetail';
import { ThemeProvider, useTheme } from './Them';

function Inner() {
  const location = useLocation();
  const { theme } = useTheme();
  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);
  return (
    <div className="App">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"                 element={<Welcome />} />
          <Route path="/about"            element={<About />} />
          <Route path="/projects"         element={<Projects />} />
          <Route path="/projects/:slug"   element={<ProjectDetail />} />
          <Route path="/contact"          element={<Contact />} />
        </Routes>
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
