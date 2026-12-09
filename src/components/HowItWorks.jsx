import {
  ArrowRightIcon,
  BarChartIcon,
  BookOpenIcon,
  BuildingIcon,
  PaletteIcon,
  UsersIcon,
} from "./Icons.jsx";

const steps = [
  {
    number: "1",
    title: "Create Your Platform",
    copy: "Set up your learning environment.",
    icon: BuildingIcon,
  },
  {
    number: "2",
    title: "Customise Your Brand",
    copy: "Add your logo, colours and domain.",
    icon: PaletteIcon,
  },
  {
    number: "3",
    title: "Upload Your Courses",
    copy: "Organise your training materials and programmes.",
    icon: BookOpenIcon,
  },
  {
    number: "4",
    title: "Invite Your Learners",
    copy: "Give students or employees access to courses.",
    icon: UsersIcon,
  },
  {
    number: "5",
    title: "Track & Improve",
    copy: "Monitor performance and learning progress.",
    icon: BarChartIcon,
  },
];

function HowItWorks() {
  return (
    <section className="steps-section section-pad" id="how-it-works">
      <div className="container">
        <div className="lined-heading">
          <h2>Start Your Learning Academy in Simple Steps.</h2>
          <p>Launch and grow your branded learning platform with a clear guided flow.</p>
        </div>

        <div className="steps-flow">
          {steps.map(({ number, title, copy, icon: Icon }, index) => (
            <div className="step-node-wrap" key={number}>
              <article className="step-card">
                <div className="step-top-row">
                  <span className="step-number">{number}</span>
                  <span className="step-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="step-bar" aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
              {index < steps.length - 1 && (
                <span className="step-connector" aria-hidden="true">
                  <ArrowRightIcon size={18} />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
