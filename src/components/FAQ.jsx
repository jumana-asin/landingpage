import { useState } from "react";
import { ArrowRightIcon } from "./Icons.jsx";

const questions = [
  [
    "What is BTrained?",
    "BTrained is an AI-powered, white-label learning platform that helps organisations create and manage their own online academies.",
  ],
  [
    "Who can use BTrained?",
    "Companies, colleges, training institutes, consultants, coaches and educational organisations.",
  ],
  [
    "Can I use my company logo and branding?",
    "Yes, BTrained is designed to support custom branding options based on the selected package.",
  ],
  [
    "Can I create my own courses?",
    "Yes, the platform is designed to support course and training programme management.",
  ],
  [
    "Does BTrained support AI?",
    "Yes, its product direction includes AI-assisted content development and learning support.",
  ],
  [
    "Can I use BTrained for employee training?",
    "Yes, organisations can use it for employee onboarding, training and professional development.",
  ],
  [
    "Can I launch my own learning website?",
    "Yes, BTrained offers white-label capabilities, including custom branding and domain options depending on implementation.",
  ],
  [
    "How can I get started?",
    "Contact the Baigen Technolabs team to understand the platform and request a personalised demo.",
  ],
];

function FAQ({ onOpenDemo }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section section-pad" id="faq">
      <div className="container faq-grid">
        <div className="faq-intro">
          <span className="section-pill">Answers &amp; Guidance</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Clear answers about BTrained&apos;s white-label capabilities, AI
            learning tools and getting started with your own academy.
          </p>
          <button
            type="button"
            className="button button-outline faq-demo-btn"
            onClick={onOpenDemo}
          >
            Book a Personalised Demo <ArrowRightIcon size={16} />
          </button>
        </div>

        <div className="faq-list">
          {questions.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={question}>
                <h3>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="faq-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-answer" hidden={!isOpen}>
                  <p>{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
