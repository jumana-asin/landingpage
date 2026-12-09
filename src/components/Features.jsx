import { useState } from "react";
import {
  AwardIcon,
  BarChartIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClipboardCheckIcon,
  SparklesIcon,
  UsersIcon,
} from "./Icons.jsx";

const features = [
  {
    title: "Course Management",
    copy: "Create, organise and manage courses easily.",
    icon: BookOpenIcon,
    tone: "tone-blue",
    preview: "/images/course-management-preview.svg",
    previewAlt: "Course management dashboard preview with an organised module list",
  },
  {
    title: "AI Content Creation",
    copy: "Get AI assistance to develop learning materials.",
    icon: SparklesIcon,
    tone: "tone-purple",
    preview: "/images/ai-learning-preview.svg",
    previewAlt: "AI learning interface preview with an assisted content workflow",
  },
  {
    title: "Assessments",
    copy: "Create tests and evaluate learner knowledge.",
    icon: ClipboardCheckIcon,
    tone: "tone-cyan",
  },
  {
    title: "Certifications",
    copy: "Provide certificates to learners after completion.",
    icon: AwardIcon,
    tone: "tone-indigo",
  },
  {
    title: "Learner Management",
    copy: "Manage students, employees and training participants.",
    icon: UsersIcon,
    tone: "tone-sky",
    preview: "/images/learner-profile-preview.svg",
    previewAlt: "Learner profile preview with course completion progress",
  },
  {
    title: "Analytics & Reports",
    copy: "Track learner progress and training performance.",
    icon: BarChartIcon,
    tone: "tone-violet",
    preview: "/images/learner-progress-preview.svg",
    previewAlt: "Learner analytics preview showing course progress indicators",
  },
];

function Features() {
  const [workspaceTab, setWorkspaceTab] = useState("course");

  return (
    <section className="features-section section-pad" id="features">
      <div className="container">
        <div className="lined-heading">
          <h2>One Platform. Everything for Better Learning.</h2>
          <p>
            Manage courses, AI-assisted content, assessments, certificates,
            learners and reports from a single unified academy workspace.
          </p>
        </div>

        <div className="feature-grid">
          {features.map(({ title, copy, icon: Icon, tone, preview, previewAlt }) => (
            <article className="feature-card" key={title}>
              <span className={`feature-icon-box ${tone}`} aria-hidden="true">
                <Icon size={22} />
              </span>
              <div className="feature-card-content">
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
              {preview && (
                <img
                  className="feature-preview-image"
                  src={preview}
                  alt={previewAlt}
                  width="160"
                  height="112"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </article>
          ))}
        </div>

        <div className="workspace-showcase">
          <div className="workspace-header">
            <div className="workspace-title-group">
              <span className="workspace-kicker">Interactive Platform Preview</span>
              <h3>
                {workspaceTab === "course"
                  ? "Course Management Interface"
                  : "Learner Dashboard & Progress"}
              </h3>
            </div>
            <div className="workspace-tabs" role="tablist" aria-label="Platform interface preview">
              <button
                type="button"
                role="tab"
                aria-selected={workspaceTab === "course"}
                className={workspaceTab === "course" ? "is-active" : undefined}
                onClick={() => setWorkspaceTab("course")}
              >
                <BookOpenIcon size={16} />
                <span>Course Management</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={workspaceTab === "learner"}
                className={workspaceTab === "learner" ? "is-active" : undefined}
                onClick={() => setWorkspaceTab("learner")}
              >
                <UsersIcon size={16} />
                <span>Learner Dashboard</span>
              </button>
            </div>
          </div>

          {workspaceTab === "course" ? (
            <div className="workspace-panel" role="tabpanel">
              <div className="ui-preview-left">
                <div className="ui-mini-header">
                  <strong>Course Curriculum Builder</strong>
                  <span className="ui-status-pill">Structured Modules</span>
                </div>
                <div className="ui-module-list">
                  <div className="ui-module-item">
                    <span className="ui-step-dot">01</span>
                    <div>
                      <strong>Module 1: Onboarding Foundations</strong>
                      <small>Video lessons, reading materials &amp; resources</small>
                    </div>
                    <span className="ui-tag-blue">Organised</span>
                  </div>
                  <div className="ui-module-item">
                    <span className="ui-step-dot">02</span>
                    <div>
                      <strong>Module 2: Practical Training</strong>
                      <small>Guided learning units with AI content assistance</small>
                    </div>
                    <span className="ui-tag-purple">AI Assisted</span>
                  </div>
                  <div className="ui-module-item">
                    <span className="ui-step-dot">03</span>
                    <div>
                      <strong>Module 3: Knowledge Assessment</strong>
                      <small>Tests, evaluation &amp; completion certificate</small>
                    </div>
                    <span className="ui-tag-cyan">Certified</span>
                  </div>
                </div>
              </div>
              <div className="ui-preview-right">
                <div className="ui-mini-header">
                  <strong>Publishing Checklist</strong>
                </div>
                <ul className="ui-check-summary">
                  <li><CheckCircleIcon size={16} /><span>Modules &amp; lessons structured</span></li>
                  <li><CheckCircleIcon size={16} /><span>AI-assisted materials prepared</span></li>
                  <li><CheckCircleIcon size={16} /><span>Assessment rules configured</span></li>
                  <li><CheckCircleIcon size={16} /><span>Branded completion certificate ready</span></li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="workspace-panel" role="tabpanel">
              <div className="ui-preview-left">
                <div className="ui-mini-header">
                  <strong>Learner Portal &amp; Course Progress</strong>
                  <span className="ui-status-pill">Personalised View</span>
                </div>
                <div className="ui-module-list">
                  <div className="ui-progress-card">
                    <div className="ui-progress-top">
                      <strong>Workplace Onboarding Programme</strong>
                      <span>In Progress</span>
                    </div>
                    <div className="ui-progress-track"><i style={{ width: "80%" }} /></div>
                    <small>Lessons completed &bull; Next: Module Assessment</small>
                  </div>
                  <div className="ui-progress-card">
                    <div className="ui-progress-top">
                      <strong>Core Product Certification</strong>
                      <span>Ready for Exam</span>
                    </div>
                    <div className="ui-progress-track"><i style={{ width: "92%" }} /></div>
                    <small>Assessment unlocked &bull; Certificate issued on pass</small>
                  </div>
                </div>
              </div>
              <div className="ui-preview-right">
                <div className="ui-mini-header">
                  <strong>Learner Achievements</strong>
                </div>
                <div className="ui-cert-card">
                  <span className="ui-cert-badge">
                    <AwardIcon size={20} />
                  </span>
                  <div>
                    <strong>Completion Certificate</strong>
                    <small>Issued with your organisation&apos;s logo and brand identity</small>
                  </div>
                </div>
                <div className="ui-cert-card">
                  <span className="ui-cert-badge is-ai">
                    <SparklesIcon size={20} />
                  </span>
                  <div>
                    <strong>Intelligent Learning Support</strong>
                    <small>Helps learners understand topics and concepts clearly</small>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Features;
