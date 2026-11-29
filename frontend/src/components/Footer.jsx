import silk from '../assets/images/pearl-silk.jpg';
import useMagnetic from '../hooks/useMagnetic';
import './Footer.css';

export default function Footer() {
  const topRef = useMagnetic(0.3);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <svg className="footer__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 H1440 V60 C1200,120 960,120 720,60 C480,0 240,0 0,60 Z" />
      </svg>
      <div className="footer__image" style={{ backgroundImage: `url(${silk})` }} />
      <div className="footer__veil" />

      <div className="footer__content">
        <p className="footer__quote">
          Small things, gathered with care, become <em>something precious.</em>
        </p>

        <button
          ref={topRef}
          type="button"
          className="footer__top"
          onClick={scrollToTop}
          data-cursor="Top"
        >
          Back to top
          <svg width="12" height="22" viewBox="0 0 12 22" fill="none" aria-hidden="true">
            <path d="M6 21V2M1 7l5-5 5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>

        <div className="footer__bottom">
          <span className="footer__logo">Perle</span>
          <span className="eyebrow footer__note">Task 03 &middot; Full-stack To-Do App</span>
        </div>
      </div>
    </footer>
  );
}