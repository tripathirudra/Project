import "../styles/sections.css";
import "../styles/animations.css";

export default function ProgressSection() {
  return (
    <section className="two-col-section">
      <div className="two-col-section__inner reverse">
        {/* Text */}
        <div className="two-col-section__text fade-up fade-up-1">
          <h2 className="two-col-section__title">
            See how we can<br />
            help you <span className="hl-yellow">progress</span>
          </h2>

          <p className="two-col-section__body">
            We add a layer of fearless insights and action that allows change makers
            to accelerate their progress in areas such as brand, design, digital,
            comms and social research.
          </p>

          <a href="#" className="read-more">Read more</a>
        </div>

        {/* Image */}
        <div className="two-col-section__image-wrap fade-up fade-up-2">
          <div style={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(139,92,246,0.18) 0%, transparent 70%)",
            filter: "blur(30px)",
          }} />

          <div className="circle-img-wrap glow-purple anim-float-2" style={{ width: 300, height: 300, border: "2px solid rgba(139,92,246,0.25)" }}>
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&h=500&fit=crop"
              alt="collaboration"
            />
          </div>

          <div className="triangle triangle-red-3" />
          <div className="triangle triangle-red-4" />
        </div>
      </div>
    </section>
  );
}
