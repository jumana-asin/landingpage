import {
  BarChartIcon,
  LayersIcon,
  PaletteIcon,
  SettingsIcon,
  SparklesIcon,
  TrendingUpIcon,
} from "./Icons.jsx";

const benefits = [
  ["Brand Ownership", "Build a platform under your own identity.", PaletteIcon],
  ["Easy Management", "Manage courses and learners in one place.", SettingsIcon],
  ["AI Capabilities", "Explore AI-assisted learning workflows.", SparklesIcon],
  ["Flexibility", "Support different learning requirements.", LayersIcon],
  ["Scalability", "Grow your learning programmes as your audience expands.", TrendingUpIcon],
  ["Business Growth", "Build your own branded training offering.", BarChartIcon],
];

function Benefits() {
  return (
    <section className="benefits-section section-pad" id="benefits">
      <div className="container">
        <div className="benefits-banner">
          <div className="benefits-intro">
            <span className="section-pill">Why Choose BTrained?</span>
            <h2>More Than an LMS. A Platform to Grow Your Learning Business.</h2>
          </div>

          <div className="benefits-checklist">
            {benefits.map(([benefit, description, Icon]) => (
              <div className="benefit-item" key={benefit}>
                <span className="benefit-check-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <div>
                  <strong>{benefit}</strong>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="benefits-illustration">
            <img
              src="/images/why-btrained-academy.svg"
              alt="BTrained branded learning academy illustration"
              width="360"
              height="240"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Benefits;
