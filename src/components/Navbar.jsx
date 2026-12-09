import { useEffect, useState } from "react";
import { ArrowRightIcon } from "./Icons.jsx";

const links = [
  ["Introduction", "#home", "home"],
  ["Problem & Solution", "#problem-solution", "problem-solution"],
  ["Features", "#features", "features"],
  ["White-Label & AI", "#white-label", "white-label"],
  ["Target Customers", "#target-customers", "target-customers"],
  ["How It Works", "#how-it-works", "how-it-works"],
  ["Benefits", "#benefits", "benefits"],
  ["Pricing", "#pricing", "pricing"],
  ["FAQs", "#faq", "faq"],
];

function Navbar({ onOpenDemo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const ids = links.map(([, , id]) => id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="BTrained home">
          <img
            className="brand-logo-image"
            src="/images/btrained-logo.png"
            alt="BTrained"
            width="178"
            height="59"
          />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
          {links.map(([label, href, id]) => (
            <a
              key={label}
              href={href}
              className={activeId === id ? "is-active" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            className="button button-small button-primary nav-cta"
            onClick={() => {
              setMenuOpen(false);
              onOpenDemo();
            }}
          >
            Book a Demo <ArrowRightIcon size={16} />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
