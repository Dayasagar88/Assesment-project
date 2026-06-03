import { useEffect, useRef, useState } from "react";

const offers = [
  {
    tag: "Office of multiple interest content",
    title: "Collaborative & partnership",
  },
  {
    tag: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
  },
  {
    tag: "Data faucet content, social, digital",
    title: "Piloting digital confidence",
  },
];

function Offers() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`offers ${visible ? "offers--visible" : ""}`}>
      {/* decorative curved line */}
      <svg className="offers__deco-line" viewBox="0 0 400 300" fill="none">
        <path d="M380 0 C300 100 100 150 20 300" stroke="#e05c5c" strokeWidth="2" fill="none"/>
      </svg>

      <h2 className="offers__heading">
        What we <span className="offers__word--green">can</span><br />
        <span className="offers__word--underline">offer</span> you!
      </h2>

      <div className="offers__list">
        {offers.map((o, i) => (
          <div key={i} className="offers__item" style={{ animationDelay: `${i * 0.15 + 0.2}s` }}>
            <span className="offers__tag">{o.tag}</span>
            <span className="offers__title">{o.title}</span>
            <span className="offers__arrow">→</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Offers;