import { ArrowRightIcon, CheckCircleIcon, MinusIcon, SparklesIcon } from "./Icons.jsx";

const problems = [
  "Limited branding and customisation.",
  "Difficulties managing multiple courses.",
  "No complete control over the learner experience.",
  "Time-consuming training management.",
  "Difficulty tracking learner progress.",
];

const solutionPillars = [
  "Your brand identity & custom domain",
  "Centralised course & trainer workflows",
  "Connected learner tracking & reporting",
];

function ProblemSolution() {
  return (
    <section className="problem-section section-pad" id="problem-solution">
      <div className="container">
        <div className="lined-heading">
          <h2>Stop Depending on Generic Learning Platforms.</h2>
          <p>Many organisations face challenges when managing online learning.</p>
        </div>

        <div className="problem-content">
          <div className="problem-card">
            <div className="problem-card-head">
              <span className="problem-badge">Common Challenges</span>
              <h3>Where Generic Tools Fall Short</h3>
            </div>
            <ul className="problem-list">
              {problems.map((problem) => (
                <li key={problem}>
                  <span className="problem-dot" aria-hidden="true">
                    <MinusIcon size={14} />
                  </span>
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="solution-card">
            <span className="solution-badge">
              <SparklesIcon size={15} />
              <span>Unified Academy Approach</span>
            </span>
            <h3>One Platform Customised Around Your Organisation</h3>
            <p>
              BTrained brings your learning activities together in one platform
              that you can customise around your organisation.
            </p>
            <ul className="solution-points">
              {solutionPillars.map((point) => (
                <li key={point}>
                  <CheckCircleIcon size={17} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <a className="button button-primary solution-btn" href="#white-label">
              See White-Label Capabilities <ArrowRightIcon size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProblemSolution;
