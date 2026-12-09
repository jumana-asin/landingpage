import { useState } from "react";
import { AwardIcon, BookOpenIcon, CheckCircleIcon, GlobeIcon, PaletteIcon } from "./Icons.jsx";

const themes = [
  {
    id: "indigo",
    label: "Royal Purple",
    academy: "Acme Learning Academy",
    domain: "academy.acmelearning.com",
    primary: "#6d4ae8",
    secondary: "#2563eb",
    soft: "#f3f0ff",
  },
  {
    id: "ocean",
    label: "Ocean Blue",
    academy: "Global Skills Institute",
    domain: "portal.globalskills.edu",
    primary: "#2563eb",
    secondary: "#0ea5e9",
    soft: "#eff6ff",
  },
  {
    id: "cyan",
    label: "Teal Cyan",
    academy: "Northstar Training Hub",
    domain: "learn.northstarhub.com",
    primary: "#0891b2",
    secondary: "#4f46e5",
    soft: "#ecfeff",
  },
];

const whiteLabelItems = [
  "Your company logo.",
  "Your brand colours.",
  "Your custom domain.",
  "Your branded learner portal.",
  "Your own courses and certificates.",
  "Branded communication.",
];

function WhiteLabel() {
  const [selectedTheme, setSelectedTheme] = useState(themes[0]);

  return (
    <section className="brand-section section-pad" id="white-label">
      <div className="container brand-grid">
        <div className="brand-preview-panel">
          <div className="brand-theme-switcher" role="group" aria-label="Preview brand colour themes">
            <span>Preview Brand Theme:</span>
            <div className="theme-pills">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={selectedTheme.id === theme.id ? "is-active" : undefined}
                  onClick={() => setSelectedTheme(theme)}
                >
                  <i style={{ background: theme.primary }} />
                  <span>{theme.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="branded-portal-card"
            style={{
              "--portal-primary": selectedTheme.primary,
              "--portal-secondary": selectedTheme.secondary,
              "--portal-soft": selectedTheme.soft,
            }}
          >
            <div className="portal-browser-bar">
              <div className="browser-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="browser-url">
                <GlobeIcon size={13} />
                <span>{selectedTheme.domain}</span>
              </div>
            </div>

            <div className="portal-hero-banner">
              <div className="portal-logo-badge">
                <PaletteIcon size={18} />
              </div>
              <div>
                <strong>{selectedTheme.academy}</strong>
                <small>Your Branded Learner Portal</small>
              </div>
              <span className="portal-tag">Custom Brand</span>
            </div>

            <div className="portal-rows">
              <div className="portal-row-card">
                <span className="portal-row-icon">
                  <BookOpenIcon size={16} />
                </span>
                <div>
                  <strong>Your Own Courses</strong>
                  <small>Delivered seamlessly under your brand name</small>
                </div>
                <span className="portal-swatch" />
              </div>
              <div className="portal-row-card">
                <span className="portal-row-icon">
                  <AwardIcon size={16} />
                </span>
                <div>
                  <strong>Branded Certificates &amp; Communication</strong>
                  <small>Custom logo, colours and academy identity</small>
                </div>
                <span className="portal-swatch" />
              </div>
            </div>
          </div>
        </div>

        <div className="brand-copy">
          <span className="section-pill">White-Label Platform</span>
          <h2>Your Platform Should Look Like Your Brand.</h2>
          <p className="brand-lead">
            Why use someone else&apos;s identity when you can build your own
            learning academy?
          </p>
          <p className="brand-intro">
            With BTrained, create a customised learning experience using:
          </p>
          <ul className="brand-list">
            {whiteLabelItems.map((item) => (
              <li key={item}>
                <CheckCircleIcon size={17} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="brand-callout">
            Your Brand. Your Academy. Powered by BTrained.
          </div>
          <p className="fine-print">
            Available white-label features depend on the selected package and
            implementation.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhiteLabel;
