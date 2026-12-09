import {
  BookOpenIcon,
  BriefcaseIcon,
  BuildingIcon,
  CpuIcon,
  GlobeIcon,
  GraduationCapIcon,
} from "./Icons.jsx";

const audiences = [
  {
    title: "Corporate Companies",
    copy: "Train employees and manage onboarding.",
    tag: "Workplace Enablement",
    icon: BuildingIcon,
    accent: "card-blue",
    image: "/images/audience-corporate.jpg",
    imageAlt: "Colleagues collaborating around a laptop in a workplace",
  },
  {
    title: "Schools & Colleges",
    copy: "Deliver online education and training.",
    tag: "Academic Delivery",
    icon: GraduationCapIcon,
    accent: "card-purple",
    image: "/images/audience-education.jpg",
    imageAlt: "Students attending a classroom lesson",
  },
  {
    title: "Training Institutes",
    copy: "Launch your own online training academy.",
    tag: "Branded Academies",
    icon: BookOpenIcon,
    accent: "card-cyan",
    image: "/images/audience-training.jpg",
    imageAlt: "Trainer presenting a lesson to a classroom",
  },
  {
    title: "Consultants & Coaches",
    copy: "Turn your expertise into online courses.",
    tag: "Creator & Expert Hubs",
    icon: BriefcaseIcon,
    accent: "card-indigo",
    image: "/images/audience-coaches.jpg",
    imageAlt: "Coach discussing learning materials with a client",
  },
  {
    title: "Franchise Businesses",
    copy: "Manage training across multiple locations.",
    tag: "Multi-Location Training",
    icon: GlobeIcon,
    accent: "card-sky",
    image: "/images/audience-franchise.jpg",
    imageAlt: "Colleagues collaborating in a shared office",
  },
  {
    title: "Technology Companies",
    copy: "Educate customers and business partners.",
    tag: "Partner & Customer Education",
    icon: CpuIcon,
    accent: "card-violet",
    image: "/images/audience-technology.jpg",
    imageAlt: "Technology professionals collaborating at a computer",
  },
];

function TargetCustomers() {
  return (
    <section className="audience-section section-pad" id="target-customers">
      <div className="container">
        <div className="lined-heading">
          <h2>Designed for Everyone Who Shares Knowledge.</h2>
          <p>
            From businesses and colleges to independent educators, BTrained
            adapts to your organisation&apos;s learning model.
          </p>
        </div>

        <div className="audience-grid">
          {audiences.map(({ title, copy, tag, icon: Icon, accent, image, imageAlt }) => (
            <article className="audience-card" key={title}>
              <div className={`audience-card-visual ${accent}`}>
                <img
                  className="audience-photo"
                  src={image}
                  alt={imageAlt}
                  width="720"
                  height="420"
                  loading="lazy"
                  decoding="async"
                />
                <span className="audience-visual-tag">{tag}</span>
                <span className="audience-icon-badge" aria-hidden="true">
                  <Icon size={24} />
                </span>
              </div>
              <div className="audience-card-body">
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TargetCustomers;
