import { BookOpenIcon, GraduationCapIcon, SettingsIcon, TrendingUpIcon } from "./Icons.jsx";

const roles = [
  {
    title: "Administrators",
    copy: "Manage users, courses, branding and platform operations.",
    icon: SettingsIcon,
    tag: "Operations & Brand Control",
  },
  {
    title: "Trainers",
    copy: "Create courses and deliver training programmes.",
    icon: BookOpenIcon,
    tag: "Course Authoring & Delivery",
  },
  {
    title: "Learners",
    copy: "Access courses, complete assessments and track progress.",
    icon: GraduationCapIcon,
    tag: "Guided Learning Portal",
  },
  {
    title: "Business Owners",
    copy: "Build and grow their own learning academy.",
    icon: TrendingUpIcon,
    tag: "Academy Growth & Ownership",
  },
];

function UserRoles() {
  return (
    <section className="roles-section section-pad" id="roles">
      <div className="container">
        <div className="lined-heading">
          <h2>One Platform. Different Users. One Connected Experience.</h2>
          <p>Purpose-built tools for every stakeholder across your learning ecosystem.</p>
        </div>

        <div className="roles-grid">
          {roles.map(({ title, copy, icon: Icon, tag }) => (
            <article className="role-card" key={title}>
              <span className="role-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <div className="role-body">
                <span className="role-tag">{tag}</span>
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

export default UserRoles;
