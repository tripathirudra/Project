import "../styles/sections.css";
import "../styles/animations.css";

export default function TomorrowSection() {
  return (
    <section className="two-col-section">
      <div className="two-col-section__inner">
        {/* Text */}
        <div className="two-col-section__text fade-up fade-up-1">
          <svg className="wave-svg" width="160" height="36">
            <path d="M0,18 Q20,4 40,18 Q60,32 80,18 Q100,4 120,18 Q140,32 160,18"
              fill="none" stroke="#e83a3a" strokeWidth="1.5" />
          </svg>

          <h2 className="two-col-section__title">
            Tomorrow should<br />
            be <span className="underline-red">better</span> than{" "}
            <span className="hl-green">today</span>
          </h2>

          <p className="two-col-section__body">
            We are a team of strategists, designers, communicators, researchers.
            Together, we believe that progress only happens when you refuse to play things safe.
          </p>

          <a href="#" className="read-more">Read more</a>
        </div>

        {/* Image */}
        <div className="two-col-section__image-wrap fade-up fade-up-2">
          {/* Glow behind circle */}
          <div style={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(232,58,58,0.18) 0%, transparent 70%)",
            filter: "blur(30px)",
          }} />

          <div className="circle-img-wrap glow-red anim-float" style={{ width: 320, height: 320, border: "2px solid rgba(232,58,58,0.25)" }}>
            <img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=500&h=500&fit=crop"
              alt="team meeting"
            />
          </div>

          <div className="triangle triangle-red-1" />
          <div className="triangle triangle-red-2" />
        </div>
      </div>
    </section>
  );
}
