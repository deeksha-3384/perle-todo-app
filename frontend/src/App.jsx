import { useCallback, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Hero from './components/Hero';

export default function App() {
  const [revealed, setRevealed] = useState(false); // curtain starts lifting
  const [loaded, setLoaded] = useState(false); // curtain gone, remove it

  const handleReveal = useCallback(() => setRevealed(true), []);
  const handleDone = useCallback(() => setLoaded(true), []);

  return (
    <>
      <CustomCursor />
      {!loaded && <Preloader onReveal={handleReveal} onDone={handleDone} />}
      <Hero ready={revealed} />

      {/* Placeholder: the real task section arrives in Phase 3b */}
      <main id="tasks" style={{ minHeight: '100vh', padding: '6rem 1.5rem', textAlign: 'center' }}>
        <p className="eyebrow">Next up</p>
        <h2 style={{ fontSize: '3rem', marginTop: '1rem' }}>Your tasks go here</h2>
      </main>
    </>
  );
}