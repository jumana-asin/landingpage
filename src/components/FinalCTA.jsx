import { ArrowRightIcon, RocketIcon } from "./Icons.jsx";

function FinalCTA({ onOpenDemo }) {
  return (
    <section className="final-cta-section" id="contact">
      <div className="container">
        <div className="final-cta-banner">
          <div className="final-cta-icon" aria-hidden="true">
            <RocketIcon size={44} />
          </div>

          <div className="final-cta-copy">
            <h2>Your Expertise Deserves Its Own Learning Platform.</h2>
            <p className="final-cta-desc">
              Turn your knowledge into learning experiences. Build your own
              academy, connect with learners and grow your training business
              with BTrained.
            </p>
            <p className="final-cta-tagline">
              BTrained – Your Brand. Your Academy. Your Learning Ecosystem.
            </p>
          </div>

          <div className="final-cta-actions">
            <span className="final-cta-ready">Ready to build your academy?</span>
            <button
              type="button"
              className="button button-white"
              onClick={onOpenDemo}
            >
              Book Your Personalised Demo <ArrowRightIcon size={17} />
            </button>
            <a
              className="final-cta-contact"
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

export default FinalCTA;
