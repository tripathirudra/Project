import "../styles/testimonial.css";
import "../styles/animations.css";

const orbitAvatars = [
  { src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=90&h=90&fit=crop&crop=face", size: 60, top: "5%", left: "2%", cls: "anim-float" },
  { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=90&h=90&fit=crop&crop=face", size: 48, top: "55%", left: "4%", cls: "anim-float-3" },
  { src: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=90&h=90&fit=crop&crop=face", size: 56, top: "10%", right: "4%", cls: "anim-float-2" },
  { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=90&h=90&fit=crop&crop=face", size: 50, top: "60%", right: "2%", cls: "anim-float-4" },
  { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=90&h=90&fit=crop&crop=face", size: 70, bottom: "5%", right: "6%", cls: "anim-float-5" },
];

export default function Testimonial() {
  return (
    <section className="testimonial">
      {/* Subtle glow blob */}
      <div style={{
        position: "absolute", width: 600, height: 400,
        top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        background: "radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />

      {/* Floating avatars */}
      {orbitAvatars.map((a, i) => (
        <img
          key={i}
          src={a.src}
          alt={`client ${i + 1}`}
          className={`orbit-avatar ${a.cls}`}
          style={{ width: a.size, height: a.size, top: a.top, left: a.left, right: a.right, bottom: a.bottom }}
        />
      ))}

      <div className="testimonial__inner fade-up fade-up-1">
        <h2 className="testimonial__title">
          What our customer<br />
          says <span className="hl-green">About Us</span>
        </h2>

        <div className="testimonial__card glow-purple">
          <span className="testimonial__quote-mark open">"</span>
          <p className="testimonial__text">
            Elementum delivered the site within the timeline as they requested. In the end,
            the client found a 50% increase in traffic within days since its launch.
            They also had an impressive ability to use technologies that the company hasn't used,
            which have also proved to be easy to use and reliable.
          </p>
          <span className="testimonial__quote-mark close">"</span>
        </div>
      </div>
    </section>
  );
}
