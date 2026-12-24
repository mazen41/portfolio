import React, { Suspense, lazy } from 'react';
import AnimatedRoutes from './AnimatedRoutes';
import { MazIntroProvider } from './components/intro/MazIntro';
import './App.css';
import { BrowserRouter } from 'react-router-dom';

// Assistant (with 3D) is never on the critical path.
const MazWidget = lazy(() => import('./components/assistant/MazWidget'));

function App() {
  return (
    <BrowserRouter>
      <MazIntroProvider>
        <AnimatedRoutes />
        <Suspense fallback={null}>
          <MazWidget />
        </Suspense>
      </MazIntroProvider>
    </BrowserRouter>
  );
}

export default App;
