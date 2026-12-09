import { useState } from "react";
import { BookOpenIcon, CheckCircleIcon, LayersIcon, SparklesIcon } from "./Icons.jsx";

const aiModes = [
  {
    id: "transform",
    label: "Content Transformation",
    title: "Turn Existing Knowledge into Structured Learning",
    input: "Source: Company Onboarding Handbook & Training Notes",
    outputs: [
      "Structured Course Outline & Module Flow",
      "Lesson Summaries & Concept Guides",
      "Knowledge Check Questions",
    ],
  },
  {
    id: "development",
    label: "Course Development",
    title: "AI-Assisted Course Preparation",
    input: "Prompt: Prepare a training module for new programme participants",
    outputs: [
      "Clear Learning Objectives & Module Structure",
      "Engaging Topic Explanations",
      "Assessment Drafts Ready for Review",
    ],
  },
  {
    id: "support",
    label: "Learning Assistance",
    title: "Personalised Guidance for Learners",
    input: "Learner Goal: Understand core concepts at an individual pace",
    outputs: [
      "Contextual Concept Explanations",
      "Adaptive Learning Journey Support",
      "Focused Revision Guidance",
    ],
  },
];

const aiFeatures = [
  {
    title: "AI-Assisted Course Development",
    copy: "Simplify the process of preparing course content.",
  },
  {
    title: "Intelligent Learning Assistance",
    copy: "Help learners understand topics and concepts.",
  },
  {
    title: "Personalised Learning",
    copy: "Support learning journeys based on different needs.",
  },
  {
    title: "Content Transformation",
    copy: "Turn existing knowledge and documents into structured learning resources.",
  },
];

function AISection() {
  const [activeMode, setActiveMode] = useState(aiModes[0]);

  return (
    <section className="ai-section section-pad" id="ai-learning">
      <div className="container ai-grid">
        <div className="ai-copy">
          <span className="section-pill pill-light">AI-Powered Learning</span>
          <h2>Make Learning Smarter with AI.</h2>
          <p className="ai-lead">
            Bring intelligence into your learning environment with AI-assisted
            capabilities.
          </p>

          <div className="ai-cards">
            {aiFeatures.map((item) => (
              <div className="ai-feature-card" key={item.title}>
                <strong>{item.title}</strong>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ai-visual">
          <div className="ai-interface-window">
            <div className="ai-window-head">
              <span className="ai-orb">
                <SparklesIcon size={18} />
              </span>
              <div>
                <strong>AI-Powered Learning Interface</strong>
                <small>Intelligent Learning &amp; Content Studio</small>
              </div>
              <span className="ai-live-tag">AI Assist</span>
            </div>

            <div className="ai-mode-tabs" role="tablist" aria-label="AI workflow capabilities">
              {aiModes.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={activeMode.id === mode.id}
                  className={activeMode.id === mode.id ? "is-active" : undefined}
                  onClick={() => setActiveMode(mode)}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="ai-workspace-body" role="tabpanel">
              <div className="ai-source-box">
                <LayersIcon size={16} />
                <span>{activeMode.input}</span>
              </div>

              <div className="ai-output-card">
                <div className="ai-output-title">
                  <BookOpenIcon size={16} />
                  <strong>{activeMode.title}</strong>
                </div>
                <ul>
                  {activeMode.outputs.map((line) => (
                    <li key={line}>
                      <CheckCircleIcon size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AISection;
