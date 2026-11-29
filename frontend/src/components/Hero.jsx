import { useEffect, useRef } from 'react';
import heroImage from '../assets/images/hero-ocean.jpg';
import useMagnetic from '../hooks/useMagnetic';
import './Hero.css';

const WAVE_PATH =
  'M0,60 C240,0 480,0 720,60 C960,120 1200,120 1440,60 C1680,0 1920,0 2160,60 C2400,120 2640,120 2880,60 L2880,121 L0,121 Z';

export default function Hero({ ready }) {
  const heroRef = useRef(null);
  const ctaRef = useMagnetic();

  // Parallax: the background drifts slower than the page scrolls
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero = heroRef.current;
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, window.innerHeight) * 0.25;
        hero.style.setProperty('--parallax', `${offset}px`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
    // Hover: a soft light follows the cursor and the ocean drifts the opposite way
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduceMotion) return;

    const hero = heroRef.current;
    let frame = 0;

    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        hero.style.setProperty('--mx', `${x}px`);
        hero.style.setProperty('--my', `${y}px`);
        hero.style.setProperty('--tx', (x / rect.width - 0.5) * 2); // -1 to 1
        hero.style.setProperty('--ty', (y / rect.height - 0.5) * 2);
      });
    };
    const onEnter = () => hero.classList.add('is-hovering');
    const onLeave = () => {
      hero.classList.remove('is-hovering');
      hero.style.setProperty('--tx', 0);
      hero.style.setProperty('--ty', 0);
    };

    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseenter', onEnter);
    hero.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener('mousemove', onMove);
      hero.removeEventListener('mouseenter', onEnter);
      hero.removeEventListener('mouseleave', onLeave);
    };
  }, []);
  const scrollToTasks = () =>
    document.getElementById('tasks')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <header ref={heroRef} className={`hero ${ready ? 'hero--ready' : ''}`}>
      <div className="hero__media">
        <div className="hero__image" style={{ backgroundImage: `url(${heroImage})` }} />
      </div>
      <div className="hero__veil" />
      <div className="hero__glow" aria-hidden="true" />

      <nav className="hero__nav">
        <span className="hero__logo">Perle</span>
        <button className="hero__nav-link eyebrow" onClick={scrollToTasks}>
          Your pearls
        </button>
      </nav>

      <div className="hero__content">
        <p className="hero__eyebrow eyebrow">A calmer way to plan</p>

        <h1 className="hero__title">
          <span className="hero__line">
            <span className="hero__word">Gather your</span>
          </span>
          <span className="hero__line">
            <span className="hero__word">
              <em>day,</em> one pearl
            </span>
          </span>
          <span className="hero__line">
            <span className="hero__word">at a time</span>
          </span>
        </h1>

        <p className="hero__sub">
          A beautifully simple to-do list. Add, shape and complete your tasks, each one a pearl in
          your collection.
        </p>

        <div className="hero__cta-wrap">
          <button ref={ctaRef} className="hero__cta" onClick={scrollToTasks} data-cursor="Begin">
            Begin
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden="true">
              <path d="M1 6h19M15 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      </div>

      <div className="hero__waves" aria-hidden="true">
        <svg className="hero__wave hero__wave--back" viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={WAVE_PATH} />
        </svg>
        <svg className="hero__wave" viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={WAVE_PATH} />
        </svg>
      </div>
    </header>
  );
}