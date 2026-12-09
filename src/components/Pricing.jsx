import { ArrowRightIcon, CheckCircleIcon } from "./Icons.jsx";

const packageHighlights = [
  "Custom branding options based on your selected package",
  "White-label domain and portal options depending on implementation",
  "Personalised platform walkthrough with Baigen Technolabs",
];

function Pricing({ onOpenDemo }) {
  return (
    <section className="pricing-section section-pad" id="pricing">
      <div className="container">
        <div className="pricing-banner">
          <div className="pricing-copy">
            <span className="section-pill">Packages &amp; Implementation</span>
            <h2>Pricing Tailored to Your Learning Academy</h2>
            <p>
              Available white-label capabilities, custom branding and domain
              options depend on the selected package and implementation.
              Contact the Baigen Technolabs team to explore the right plan for
              your organisation and request a personalised demo.
            </p>
            <ul className="pricing-highlights">
              {packageHighlights.map((item) => (
                <li key={item}>
                  <CheckCircleIcon size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pricing-action-card">
            <span className="pricing-card-badge">Personalised Consultation</span>
            <h3>Discuss Your Platform Requirements</h3>
            <p>
              Get a guided demonstration tailored to your courses, brand
              identity and learner workflows.
            </p>
            <button
              type="button"
              className="button button-primary pricing-cta-btn"
              onClick={onOpenDemo}
            >
              Book a Demo <ArrowRightIcon size={17} />
            </button>
            <a
              className="pricing-secondary-link"
              href="https://btrained.baigenlabs.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Baigen Technolabs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
