import { useState, useRef } from "react";
import "../styles/newsletter.css";
import "../styles/animations.css";

export default function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);
  const [ripples, setRipples] = useState([]);
  const btnRef = useRef(null);

  const handleClick = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 5;
    const y = e.clientY - rect.top - 5;
    const id = Date.now();
    setRipples(r => [...r, { id, x, y }]);
    setTimeout(() => setRipples(r => r.filter(rr => rr.id !== id)), 700);
    setTimeout(() => setSubscribed(true), 300);
  };

  return (
    <section className="newsletter">
      <div className="newsletter__blob-purple anim-float-slow glow-purple" />

      {/* decorative wave */}
      <svg style={{ position: "absolute", top: 20, right: 120, opacity: 0.4 }} width="180" height="56">
        <path d="M0,28 Q45,6 90,28 Q135,50 180,28" fill="none" stroke="#e83a3a" strokeWidth="1.5" />
      </svg>

      <div className="fade-up fade-up-1">
        <h2 className="newsletter__title">
          Subscribe to<br />our newsletter
        </h2>
        <p className="newsletter__subtitle">To make your stay special and even more memorable</p>

        {subscribed ? (
          <p className="newsletter__success">✓ You're subscribed! Welcome aboard.</p>
        ) : (
          <button ref={btnRef} className="newsletter__btn" onClick={handleClick}>
            Subscribe Now
            {ripples.map(r => (
              <span key={r.id} className="ripple" style={{ left: r.x, top: r.y }} />
            ))}
          </button>
        )}
      </div>
    </section>
  );
}
