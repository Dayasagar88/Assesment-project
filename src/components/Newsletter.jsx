import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="newsletter">
      <div className="newsletter__deco-blob" />
      <div className="newsletter__inner">
        {/* decorative squiggle */}
        <svg className="newsletter__squiggle" viewBox="0 0 80 30" fill="none">
          <path d="M5 20 C15 5 25 25 35 15 C45 5 55 25 65 15 C70 10 75 18 78 15"
            stroke="#5b7a5b" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
        <h2 className="newsletter__heading">
          Subscribe to<br />our newsletter
        </h2>
        <p className="newsletter__sub">To make your stay special and even more memorable</p>
        {submitted ? (
          <p className="newsletter__thanks">Thank you for subscribing! 🎉</p>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <button type="submit" className="newsletter__btn">Subscribe Now</button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Newsletter;