import { useEffect, useRef, useState } from "react";

const sideAvatars = [
  { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face", side: "left",  top: "5%" },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", side: "left",  top: "38%" },
  { src: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&h=80&fit=crop&crop=face", side: "left",  top: "70%" },
  { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face", side: "right", top: "10%" },
  { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face", side: "right", top: "45%" },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face", side: "right", top: "75%" },
];

function Testimonial() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`testimonial ${visible ? "testimonial--visible" : ""}`}>
      {sideAvatars.map((a, i) => (
        <div
          key={i}
          className={`testimonial__side-avatar testimonial__side-avatar--${a.side}`}
          style={{ top: a.top, animationDelay: `${i * 0.1}s` }}
        >
          <img src={a.src} alt="customer" />
        </div>
      ))}

      <div className="testimonial__inner">
        <h2 className="testimonial__heading">
          What our customer<br />says <span className="testimonial__word--accent">About Us</span>
        </h2>
        <blockquote className="testimonial__quote">
          <span className="testimonial__open-quote">"</span>
          Elementum delivered the site within the timeline as they requested. In the
          end, the client found a 50% increase in traffic with in days since its launch.
          They also had an impressive ability to use technologies that the company hadn't
          used, which have also proved to be easy to use and reliable.
          <span className="testimonial__close-quote">"</span>
        </blockquote>
      </div>
    </section>
  );
}

export default Testimonial;