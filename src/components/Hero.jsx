import { useState } from "react";
import {
  ArrowRightIcon,
  AwardIcon,
  BarChartIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClipboardCheckIcon,
  PaletteIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
} from "./Icons.jsx";

const trustHighlights = [
  { icon: PaletteIcon, title: "Fully Customisable", subtitle: "Branding & Domain" },
  { icon: BookOpenIcon, title: "Comprehensive", subtitle: "Course Management" },
  { icon: UsersIcon, title: "Learner & Trainer", subtitle: "Management" },
  { icon: AwardIcon, title: "Assessments &", subtitle: "Certifications" },
  { icon: SparklesIcon, title: "AI-Assisted", subtitle: "Learning Support" },
  { icon: BarChartIcon, title: "Powerful Analytics", subtitle: "& Reports" },
];

const dashboardViews = [
  { id: "overview", label: "Platform Dashboard" },
  { id: "courses", label: "Courses" },
  { id: "learners", label: "Learners" },
];

function Hero({ onOpenDemo }) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section className="hero" id="home">
      <div className="hero-bg-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 720" preserveAspectRatio="none">
          <defs>
            <linearGradient id="heroWave1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6d4ae8" stopOpacity="0.09" />
              <stop offset="50%" stopColor="#2563eb" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="heroWave2" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            d="M620 -40C790 80 860 220 1050 250C1240 280 1380 180 1480 230V720H320C520 620 520 420 710 310C870 218 760 40 620 -40Z"
            fill="url(#heroWave1)"
          />
          <path
            d="M780 90C960 150 1020 340 1210 380C1340 408 1420 340 1490 370V720H540C700 610 730 430 920 350C1060 290 920 140 780 90Z"
            fill="url(#heroWave2)"
          />
        </svg>
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-pill">
            <StarIcon size={14} />
            <span>White-Label LMS Platform</span>
          </div>

          <h1>
            Your Knowledge.
            <br />
            Your Platform.
            <br />
            <span className="text-gradient">Your Brand.</span>
          </h1>

          <p className="hero-tagline">
            Your Brand. Your Academy. Your Learning Ecosystem.
          </p>

          <p className="hero-lede">
            Build, launch and grow your own online learning platform with
            AI-powered tools and complete brand customisation.
          </p>

          <p className="hero-description">
            Turn your knowledge, expertise and training programmes into a
            professional online learning experience. BTrained helps businesses,
            educational institutions, training companies and independent
            educators create their own branded learning platforms without
            building an LMS from scratch.
          </p>

          <ul className="hero-checklist">
            <li>
              <CheckCircleIcon size={18} />
              <span>Customise with your logo, brand colours and custom domain</span>
            </li>
            <li>
              <CheckCircleIcon size={18} />
              <span>Manage courses, learners, assessments and certificates – all in one place</span>
            </li>
            <li>
              <CheckCircleIcon size={18} />
              <span>AI-assisted course development and personalised learning support</span>
            </li>
          </ul>

          <div className="hero-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={onOpenDemo}
            >
              Get Started <ArrowRightIcon size={17} />
            </button>
            <button
              type="button"
              className="button button-outline"
              onClick={onOpenDemo}
            >
              Book a Demo
            </button>
            <a className="hero-explore-link" href="#features">
              Explore Platform <ArrowRightIcon size={15} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <p className="hero-script-caption" aria-hidden="true">
            Build &bull; Manage &bull; Grow
          </p>

          <div className="laptop-mockup" aria-label="Online learning platform dashboard preview">
            <div className="laptop-bezel">
              <div className="laptop-camera" aria-hidden="true" />
              <div className="laptop-screen">
                <aside className="dash-sidebar" aria-hidden="true">
                  <div className="dash-brand">
                    <img
                      className="dash-brand-logo"
                      src="/images/btrained-logo.png"
                      alt=""
                      width="178"
                      height="59"
                    />
                  </div>
                  <button
                    type="button"
                    className={`dash-nav-item${activeTab === "overview" ? " is-active" : ""}`}
                    onClick={() => setActiveTab("overview")}
                  >
                    <BarChartIcon size={13} />
                    <span>Dashboard</span>
                  </button>
                  <button
                    type="button"
                    className={`dash-nav-item${activeTab === "courses" ? " is-active" : ""}`}
                    onClick={() => setActiveTab("courses")}
                  >
                    <BookOpenIcon size={13} />
                    <span>Courses</span>
                  </button>
                  <button
                    type="button"
                    className={`dash-nav-item${activeTab === "learners" ? " is-active" : ""}`}
                    onClick={() => setActiveTab("learners")}
                  >
                    <UsersIcon size={13} />
                    <span>Learners</span>
                  </button>
                  <div className="dash-nav-item is-static">
                    <ClipboardCheckIcon size={13} />
                    <span>Assessments</span>
                  </div>
                  <div className="dash-nav-item is-static">
                    <AwardIcon size={13} />
                    <span>Certificates</span>
                  </div>
                  <div className="dash-nav-item is-static">
                    <SparklesIcon size={13} />
                    <span>AI Assistant</span>
                  </div>
                </aside>

                <div className="dash-main">
                  <div className="dash-topbar">
                    <div className="dash-academy-pill">
                      <span className="dash-academy-dot" />
                      <strong>Your Brand Academy</strong>
                    </div>
                    <div className="dash-view-pills" role="tablist" aria-label="Dashboard view selector">
                      {dashboardViews.map((view) => (
                        <button
                          key={view.id}
                          type="button"
                          role="tab"
                          aria-selected={activeTab === view.id}
                          className={activeTab === view.id ? "is-active" : undefined}
                          onClick={() => setActiveTab(view.id)}
                        >
                          {view.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {activeTab === "overview" && (
                    <>
                      <div className="dash-kpi-row">
                        <div className="dash-kpi-card">
                          <span className="kpi-badge kpi-blue">
                            <BookOpenIcon size={14} />
                          </span>
                          <div>
                            <strong>Courses</strong>
                            <small>Create &amp; Organise</small>
                          </div>
                        </div>
                        <div className="dash-kpi-card">
                          <span className="kpi-badge kpi-purple">
                            <UsersIcon size={14} />
                          </span>
                          <div>
                            <strong>Learners</strong>
                            <small>Unified Portal</small>
                          </div>
                        </div>
                        <div className="dash-kpi-card">
                          <span className="kpi-badge kpi-cyan">
                            <ClipboardCheckIcon size={14} />
                          </span>
                          <div>
                            <strong>Assessments</strong>
                            <small>Evaluate Knowledge</small>
                          </div>
                        </div>
                        <div className="dash-kpi-card">
                          <span className="kpi-badge kpi-indigo">
                            <AwardIcon size={14} />
                          </span>
                          <div>
                            <strong>Certificates</strong>
                            <small>Branded Awards</small>
                          </div>
                        </div>
                      </div>

                      <div className="dash-lower-grid">
                        <div className="dash-chart-card">
                          <div className="dash-card-head">
                            <strong>Learning Progress</strong>
                            <span className="dash-trend-pill">Analytics</span>
                          </div>
                          <svg
                            className="dash-area-chart"
                            viewBox="0 0 240 96"
                            fill="none"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.32" />
                                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.02" />
                              </linearGradient>
                              <linearGradient id="chartStroke" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#6d4ae8" />
                                <stop offset="50%" stopColor="#2563eb" />
                                <stop offset="100%" stopColor="#06b6d4" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M8 78C36 74 52 54 80 56C108 58 122 36 152 38C178 40 202 22 232 14V92H8V78Z"
                              fill="url(#chartFill)"
                            />
                            <path
                              d="M8 78C36 74 52 54 80 56C108 58 122 36 152 38C178 40 202 22 232 14"
                              stroke="url(#chartStroke)"
                              strokeWidth="2.8"
                              strokeLinecap="round"
                            />
                            <circle cx="80" cy="56" r="3" fill="#2563eb" />
                            <circle cx="152" cy="38" r="3" fill="#2563eb" />
                            <circle cx="232" cy="14" r="3.5" fill="#06b6d4" />
                          </svg>
                          <div className="dash-months">
                            <span>M1</span>
                            <span>M2</span>
                            <span>M3</span>
                            <span>M4</span>
                            <span>M5</span>
                            <span>M6</span>
                          </div>
                        </div>

                        <div className="dash-courses-card">
                          <div className="dash-card-head">
                            <strong>Training Programmes</strong>
                            <span>Active</span>
                          </div>
                          <div className="dash-course-list">
                            <div className="dash-course-item">
                              <span className="course-dot dot-purple" />
                              <div>
                                <strong>Employee Onboarding</strong>
                                <div className="mini-bar"><i style={{ width: "86%" }} /></div>
                              </div>
                            </div>
                            <div className="dash-course-item">
                              <span className="course-dot dot-blue" />
                              <div>
                                <strong>Skills Enablement</strong>
                                <div className="mini-bar"><i style={{ width: "72%" }} /></div>
                              </div>
                            </div>
                            <div className="dash-course-item">
                              <span className="course-dot dot-cyan" />
                              <div>
                                <strong>Partner Training</strong>
                                <div className="mini-bar"><i style={{ width: "92%" }} /></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {activeTab === "courses" && (
                    <div className="dash-panel-list">
                      <div className="dash-panel-item">
                        <span className="kpi-badge kpi-purple"><BookOpenIcon size={14} /></span>
                        <div>
                          <strong>Course Builder &amp; Structure</strong>
                          <small>Organise modules, lessons and training resources</small>
                        </div>
                        <span className="panel-tag">Ready</span>
                      </div>
                      <div className="dash-panel-item">
                        <span className="kpi-badge kpi-blue"><SparklesIcon size={14} /></span>
                        <div>
                          <strong>AI Content Creation</strong>
                          <small>Transform documents into structured learning units</small>
                        </div>
                        <span className="panel-tag">AI Assist</span>
                      </div>
                      <div className="dash-panel-item">
                        <span className="kpi-badge kpi-cyan"><ClipboardCheckIcon size={14} /></span>
                        <div>
                          <strong>Assessments &amp; Certificates</strong>
                          <small>Evaluate knowledge and award completion certificates</small>
                        </div>
                        <span className="panel-tag">Enabled</span>
                      </div>
                    </div>
                  )}

                  {activeTab === "learners" && (
                    <div className="dash-panel-list">
                      <div className="dash-panel-item">
                        <span className="kpi-badge kpi-blue"><UsersIcon size={14} /></span>
                        <div>
                          <strong>Learner Portal &amp; Access</strong>
                          <small>Students, employees and training participants</small>
                        </div>
                        <span className="panel-tag">Branded</span>
                      </div>
                      <div className="dash-panel-item">
                        <span className="kpi-badge kpi-cyan"><BarChartIcon size={14} /></span>
                        <div>
                          <strong>Progress &amp; Performance</strong>
                          <small>Track course progress and assessment evaluation</small>
                        </div>
                        <span className="panel-tag">Live View</span>
                      </div>
                      <div className="dash-panel-item">
                        <span className="kpi-badge kpi-purple"><AwardIcon size={14} /></span>
                        <div>
                          <strong>Personalised Learning Path</strong>
                          <small>AI-assisted guidance matched to learner needs</small>
                        </div>
                        <span className="panel-tag">Guided</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="laptop-base" aria-hidden="true">
              <div className="laptop-notch" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero-trust-strip">
          {trustHighlights.map(({ icon: Icon, title, subtitle }) => (
            <div className="trust-item" key={title}>
              <span className="trust-icon">
                <Icon size={19} />
              </span>
              <div className="trust-text">
                <strong>{title}</strong>
                <span>{subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
