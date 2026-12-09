import { ArrowRightIcon, CheckCircleIcon } from "./Icons.jsx";

const capabilities = [
  "Create and manage online courses.",
  "Organise learners and trainers.",
  "Conduct assessments.",
  "Issue course certificates.",
  "Monitor learning performance.",
  "Customise your learning platform.",
  "Use AI-assisted learning capabilities.",
];

const pillars = [
  {
    title: "AI-Powered Learning",
    copy: "Uses Artificial Intelligence to help create learning content, support learners and provide personalised learning experiences.",
  },
  {
    title: "White-Label Platform",
    copy: "A ready-made software platform that customers can customise with their own company name, logo, colours and domain, so it looks like their own product instead of another company's software.",
  },
  {
    title: "Custom Branding",
    copy: "Allows customers to use their own company logo, colours, name and website on the BTrained platform.",
  },
];

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual-card">
            <img
              src="/images/branded-academy-preview.svg"
              alt="Branded online academy preview showing custom domain, courses and certificates"
              width="560"
              height="400"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about-copy">
            <span className="section-pill">About BTrained</span>
            <h2>Everything You Need to Build Your Own Learning Academy.</h2>
            <p className="about-description">
              BTrained is an AI-powered Learning and Enablement Platform designed
              to help organisations create, manage and deliver online learning
              experiences.
            </p>
            <p className="about-list-label">With BTrained, you can:</p>
            <ul className="about-capabilities">
              {capabilities.map((capability) => (
                <li key={capability}>
                  <CheckCircleIcon size={17} />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
            <a className="button button-primary about-cta" href="#features">
              Explore Platform <ArrowRightIcon size={17} />
            </a>
          </div>
        </div>

        <div className="definition-grid">
          {pillars.map((pillar) => (
            <article className="definition-card" key={pillar.title}>
              <h3>{pillar.title}</h3>
              <p>{pillar.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
