import React, { useEffect, useRef, useState } from 'react';

interface LandingScreenProps {
  onEnter: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onEnter }) => {
  const [isLeaving, setIsLeaving] = useState(false);
  const timerRef = useRef<number | null>(null);

  const enterSimulator = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    timerRef.current = window.setTimeout(onEnter, 680);
  };

  // The delayed hand-off must survive the fade-out re-render. Only clear it
  // when this screen is actually removed from the page.
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        enterSimulator();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLeaving, onEnter]);

  return (
    <main className={`landing-screen ${isLeaving ? 'landing-screen--leaving' : ''}`}>
      <video className="landing-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src="/compute-hero.mp4" type="video/mp4" />
      </video>
      <div className="landing-video-overlay" />
      <div className="landing-grid" aria-hidden="true" />

      <div className="landing-brand" aria-label="Dynamic Packet Routing and Network Simulator">
        <span className="landing-brand-mark">DPRS</span>
        <span className="landing-brand-label">NETWORK SYSTEMS LAB</span>
      </div>

      <section className="landing-copy">
        <p className="landing-eyebrow"><span /> DSA-BASED INTELLIGENT ROUTING</p>
        <h1>
          Dynamic Packet<br />
          Routing &amp; Network<br />
          Simulator
        </h1>
        <p className="landing-description">
          Explore shortest paths, priority packet scheduling, and resilient rerouting
          in a live network topology.
        </p>
        <button className="landing-enter" type="button" onClick={enterSimulator}>
          <span>ENTER SIMULATOR</span>
          <span aria-hidden="true">→</span>
        </button>
        <p className="landing-hint">PRESS ENTER TO LAUNCH</p>
      </section>

      <div className="landing-status" aria-hidden="true">
        <span className="landing-status-dot" /> SYSTEM READY
      </div>
    </main>
  );
};
