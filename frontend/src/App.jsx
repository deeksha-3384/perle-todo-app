import { useCallback, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import TaskSection from './components/TaskSection';
import Footer from './components/Footer';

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
      <TaskSection />
      <Footer />
    </>
  );
}