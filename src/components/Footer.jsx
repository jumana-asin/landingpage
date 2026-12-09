const footerLinks = [
  ["Introduction", "#home"],
  ["Problem & Solution", "#problem-solution"],
  ["Features", "#features"],
  ["White-Label & AI", "#white-label"],
  ["Target Customers", "#target-customers"],
  ["How It Works", "#how-it-works"],
  ["Benefits", "#benefits"],
  ["Pricing", "#pricing"],
  ["FAQs", "#faq"],
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href="#home">
              <img
                className="brand-logo-image"
                src="/images/btrained-logo.png"
                alt="BTrained"
                width="178"
                height="59"
              />
            </a>
            <p>BTrained – Your Brand. Your Academy. Your Learning Ecosystem.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
            <a
              href="https://btrained.baigenlabs.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Baigen Technolabs
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>BTrained &bull; Powered by Baigen Technolabs</span>
          <a href="#home">Back to top &uarr;</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
