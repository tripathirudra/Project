import "../styles/hero.css";
import "../styles/animations.css";

const teamPhotos = [
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=140&h=140&fit=crop&crop=face", size: 80, top: 60, left: 0, cls: "anim-float" },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=140&h=140&fit=crop&crop=face", size: 100, top: 0, left: 130, cls: "anim-float-2" },
  { src: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=140&h=140&fit=crop&crop=face", size: 88, top: 110, left: 240, cls: "anim-float-3" },
  { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=140&h=140&fit=crop&crop=face", size: 108, top: 10, left: 370, cls: "anim-float-4" },
  { src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=140&h=140&fit=crop&crop=face", size: 84, top: 140, left: 470, cls: "anim-float-5" },
  { src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=140&h=140&fit=crop&crop=face", size: 76, top: 50, left: 570, cls: "anim-float-6" },
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=140&h=140&fit=crop&crop=face", size: 94, top: 200, left: 620, cls: "anim-float-7" },
  
];

export default function Hero() {
  return (
    <section className="hero">
      {/* Background blobs */}
      <div className="hero__bg-blob" style={{ width: 500, height: 400, top: "10%", left: "-10%", background: "rgba(139,92,246,0.12)" }} />
      <div className="hero__bg-blob" style={{ width: 400, height: 300, top: "50%", right: "-5%", background: "rgba(74,222,128,0.08)", animationDelay: "4s" }} />

      <div className="hero__shape-purple anim-float-slow glow-purple" />
      <div className="hero__shape-ring anim-float-2" />

      <h1 className="hero__title fade-up fade-up-1">
        The <span className="hl-yellow">thinkers</span> and doers were{" "}
        <span className="hl-pink">changing</span> the{" "}
        <span className="hl-green">status</span> Quo with
      </h1>

      <p className="hero__subtitle fade-up fade-up-2">
        We are a team of strategists, designers, communicators, researchers.
        Together, we believe that progress only happens when you refuse to play things safe.
      </p>

      <div className="hero__team fade-up fade-up-3">
        {teamPhotos.map((p, i) => (
          <img
            key={i}
            src={p.src}
            alt={`team member ${i + 1}`}
            className={`hero__avatar ${p.cls}`}
            style={{ width: p.size, height: p.size, top: p.top, left: p.left }}
          />
        ))}
      </div>
    </section>
  );
}
