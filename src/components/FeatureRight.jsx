import { useEffect, useRef, useState } from "react";

function FeatureRight() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`feature feature--right ${visible ? "feature--visible" : ""}`}>
      <div className="feature__image-wrap feature__image-wrap--left">
        <div className="feature__triangle feature__triangle--1" />
        <div className="feature__triangle feature__triangle--2" />
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop"
          alt="collaborating"
          className="feature__img feature__img--circle"
        />
      </div>
      <div className="feature__text">
        <h2 className="feature__heading">
          <span className="feature__word--see">See</span> how we can<br />
          help you progress
        </h2>
        <p className="feature__body">
          We add a layer of fearless insights and action that allows change
          makers to accelerate their progress in areas such as brand, design,
          digital, comms, and social research.
        </p>
        <a href="#" className="feature__link">Read more ——</a>
      </div>
    </section>
  );
}

export default FeatureRight;