import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

// Anything matching this makes the ring grow. Add data-cursor="Text" to show a label.
const INTERACTIVE = 'a, button, input, textarea, [data-cursor]';

export default function CustomCursor() {
  // Only mouse users get the custom cursor, never touch screens
  const [enabled] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;
    let seen = false;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!seen) {
        seen = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.classList.add('is-visible');
        ring.classList.add('is-visible');
      }
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const onOver = (e) => {
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
      const text = target?.dataset.cursor || '';
      ring.classList.toggle('is-active', Boolean(target));
      ring.classList.toggle('is-labeled', Boolean(text));
      label.textContent = text;
    };

    const onLeave = () => {
      seen = false;
      dot.classList.remove('is-visible');
      ring.classList.remove('is-visible');
    };

    // The ring chases the dot with easing, which gives the soft trailing feel
    const tick = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor cursor--dot" aria-hidden="true">
        <span className="cursor__shape" />
      </div>
      <div ref={ringRef} className="cursor cursor--ring" aria-hidden="true">
        <span className="cursor__shape">
          <span ref={labelRef} className="cursor__label" />
        </span>
      </div>
    </>
  );
}