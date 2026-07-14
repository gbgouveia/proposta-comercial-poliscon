import React, { useRef, lazy, Suspense } from 'react';
import { ReactLenis } from 'lenis/react';
import CustomCursor from './components/CustomCursor';
import BackgroundEffect from './components/BackgroundEffect';
import InteractiveHero from './components/InteractiveHero';
import './App.css';

// Lazy load components below the fold for better performance (Code Splitting)
const ProblemSection = lazy(() => import('./components/ProblemSection'));
const RichardShowcase = lazy(() => import('./components/RichardShowcase'));
const DashboardPreview = lazy(() => import('./components/DashboardPreview'));
const RichardChat = lazy(() => import('./components/RichardChat'));
const DataTimeline = lazy(() => import('./components/DataTimeline'));
const Benefits = lazy(() => import('./components/Benefits'));
const Investments = lazy(() => import('./components/Investments'));
const ClosingCall = lazy(() => import('./components/ClosingCall'));

function App() {
  const scrollRef = useRef(null);

  const scrollToSolution = () => {
    const target = document.getElementById('storytelling');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothTouch: true }}>
      <div className="app-container" ref={scrollRef}>
        {/* Custom cursor for premium desktop feel */}
        <CustomCursor />

        {/* Global animated background */}
        <BackgroundEffect />

        {/* CSS Noise Overlay */}
        <div className="noise-overlay" />

        {/* Main Content Sections */}
        <main className="main-content">
          <InteractiveHero onCtaClick={scrollToSolution} />
          
          <Suspense fallback={<div className="loading-sections-fallback" />}>
            <ProblemSection />
            <RichardShowcase />
            <DashboardPreview />
            <RichardChat />
            <DataTimeline />
            <Benefits />
            <Investments />
            <ClosingCall />
          </Suspense>
        </main>
      </div>
    </ReactLenis>
  );
}

export default App;
