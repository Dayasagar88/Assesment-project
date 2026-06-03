const teamImages = [
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face", top: "8%",  left: "2%",  size: 78 },
  { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=face", top: "0%",  left: "28%", size: 88 },
  { src: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=120&h=120&fit=crop&crop=face", top: "12%", left: "50%", size: 72 },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face", top: "0%",  left: "70%", size: 82 },
  { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&h=120&fit=crop&crop=face", top: "2%",  right: "0%", size: 68 },
  { src: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=120&h=120&fit=crop&crop=face", top: "50%", left: "15%", size: 90 },
  { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=face", top: "55%", left: "55%", size: 75 },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__text-block">
        <h1 className="hero__headline">
          The <span className="hero__word hero__word--thinkers">thinkers</span> and<br />
          doers were <span className="hero__word hero__word--changing">changing</span><br />
          the <span className="hero__word hero__word--status">status</span> Quo with
        </h1>
        <p className="hero__sub">
          We are a team of strategists, designers, communicators, researchers. Together,
          we believe that progress only happens when you refuse to play things safe.
        </p>
      </div>

      <div className="hero__avatars">
        {teamImages.map((img, i) => (
          <div
            key={i}
            className="hero__avatar"
            style={{
              top: img.top,
              left: img.left,
              right: img.right,
              width: img.size,
              height: img.size,
              animationDelay: `${i * 0.12}s`,
            }}
          >
            <img src={img.src} alt="team member" />
          </div>
        ))}
      </div>

      {/* decorative squiggle */}
      <svg className="hero__deco hero__deco--squiggle" viewBox="0 0 120 200" fill="none">
        <path d="M60 10 C20 40 100 80 60 110 C20 140 100 170 60 190" stroke="#e05c5c" strokeWidth="2.5" fill="none"/>
      </svg>
      <div className="hero__deco hero__deco--blob" />
    </section>
  );
}