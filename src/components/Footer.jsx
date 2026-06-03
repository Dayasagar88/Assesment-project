function Footer() {
  const cols = [
    {
      heading: "Company",
      links: ["Home", "Studio", "Service", "Blog"],
    },
    {
      heading: "Terms & Policies",
      links: ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
    },
    {
      heading: "Follow Us",
      links: ["Instagram", "LinkedIn", "YouTube", "Twitter"],
    },
    {
      heading: "Terms & Policies",
      links: ["Little Fusion ste 375\n30 Chicago IL 60647", "025-4509990", "info@elementum.com"],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer__grid">
        {cols.map((col, i) => (
          <div key={i} className="footer__col">
            <h4 className="footer__col-heading">{col.heading}</h4>
            <ul>
              {col.links.map((link, j) => (
                <li key={j}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <p>©2026 Elementum. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;