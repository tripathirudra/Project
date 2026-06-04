import "../styles/services.css";
import "../styles/animations.css";

const services = [
  { label: "Office of multiple interest content", title: "Collaborative & partnership" },
  { label: "The hanger US Air force digital experimental", title: "We talk about our weight" },
  { label: "Delta faucet content, social, digital", title: "Piloting digital confidence" },
];

export default function ServicesSection() {
  return (
    <section className="services">
      <div className="services__bg-num">3</div>

      <div className="services__inner">
        <svg style={{ display: "block", marginBottom: 16, opacity: 0.35 }} width="120" height="28">
          <path d="M0,14 Q15,2 30,14 Q45,26 60,14 Q75,2 90,14 Q105,26 120,14"
            fill="none" stroke="#e83a3a" strokeWidth="1.5" />
        </svg>

        <h2 className="services__title fade-up fade-up-1">
          What we <span className="hl-green">can</span><br />
          <span className="underline-red">offer</span> you!
        </h2>

        {services.map((s, i) => (
          <div key={i} className={`service-row fade-up fade-up-${i + 2}`}>
            <p className="service-row__label">{s.label}</p>
            <p className="service-row__title">{s.title}</p>
            <button className="arrow-btn" aria-label={`Learn more about ${s.title}`}>→</button>
          </div>
        ))}
      </div>
    </section>
  );
}
