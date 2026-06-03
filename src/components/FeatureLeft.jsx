import { useEffect, useRef, useState } from "react";

function FeatureLeft() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`feature feature--left ${visible ? "feature--visible" : ""}`}>
      <div className="feature__text">
        <h2 className="feature__heading">
          <span className="feature__word--accent">Tomorrow</span> should<br />
          be better than today
        </h2>
        <p className="feature__body">
          We are a team of strategists, designers, communicators, researchers.
          Together, we believe that progress only happens when you refuse to
          play things safe.
        </p>
        <a href="#" className="feature__link">Read more ——</a>
      </div>
      <div className="feature__image-wrap feature__image-wrap--right">
        <div className="feature__blob feature__blob--pink" />
        <div className="feature__square feature__square--red" />
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=400&fit=crop"
          alt="team meeting"
          className="feature__img feature__img--circle"
        />
      </div>
    </section>
  );
}

export default FeatureLeft;