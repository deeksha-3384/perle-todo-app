import { useEffect, useState } from 'react';
import './Preloader.css';

export default function Preloader({ onReveal, onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden'; // no scrolling while loading

    const revealTimer = setTimeout(() => {
      setLeaving(true);
      onReveal();
    }, 2300);
    const doneTimer = setTimeout(onDone, 3400);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, [onReveal, onDone]);

  return (
    <div className={`preloader ${leaving ? 'preloader--leaving' : ''}`} aria-hidden="true">
      <div className="preloader__center">
        <div className="preloader__pearl" />
        <p className="preloader__word">Perle</p>
      </div>
      <svg className="preloader__wave" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,0 L1440,0 L1440,40 C1200,110 960,110 720,60 C480,10 240,10 0,70 Z" />
      </svg>
    </div>
  );
}