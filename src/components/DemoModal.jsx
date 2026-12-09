import { useEffect, useState } from "react";
import { ArrowRightIcon, CheckCircleIcon, XIcon } from "./Icons.jsx";

const orgTypes = [
  "Corporate Company",
  "School or College",
  "Training Institute",
  "Consultant or Coach",
  "Franchise Business",
  "Technology Company",
];

function DemoModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orgType, setOrgType] = useState(orgTypes[0]);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setNotes("");
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) resetAndClose();
      }}
    >
      <div
        className="demo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
      >
        <div className="demo-modal-head">
          <div className="demo-modal-brand">
            <img
              className="demo-modal-logo"
              src="/images/btrained-logo.png"
              alt="BTrained"
              width="178"
              height="59"
            />
            <div>
              <span className="demo-modal-kicker">Baigen Technolabs</span>
              <h2 id="demo-modal-title">Book Your Personalised Demo</h2>
            </div>
          </div>
          <button
            type="button"
            className="demo-modal-close"
            onClick={resetAndClose}
            aria-label="Close demo request dialog"
          >
            <XIcon size={18} />
          </button>
        </div>

        {submitted ? (
          <div className="demo-modal-success">
            <span className="demo-success-icon">
              <CheckCircleIcon size={40} />
            </span>
            <h3>Demo Request Prepared</h3>
            <p>
              Thank you, <strong>{name}</strong>. Continue directly to the official
              BTrained portal at Baigen Technolabs to complete your personalised
              walkthrough for <strong>{orgType}</strong>.
            </p>
            <div className="demo-modal-actions">
              <a
                className="button button-primary"
                href="https://btrained.baigenlabs.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit BTrained Portal <ArrowRightIcon size={17} />
              </a>
              <button
                type="button"
                className="button button-outline"
                onClick={resetAndClose}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form className="demo-modal-form" onSubmit={handleSubmit}>
            <p className="demo-modal-intro">
              Share your organisation details to schedule a tailored walkthrough of
              BTrained&apos;s white-label and AI-powered learning capabilities.
            </p>

            <label className="demo-field">
              <span>Full Name</span>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="demo-field">
              <span>Work Email</span>
              <input
                type="email"
                required
                placeholder="you@organisation.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="demo-field">
              <span>Organisation Type</span>
              <select value={orgType} onChange={(e) => setOrgType(e.target.value)}>
                {orgTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="demo-field">
              <span>Learning Academy Goals (Optional)</span>
              <textarea
                rows={3}
                placeholder="Tell us about your courses, branding or learner requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>

            <div className="demo-modal-actions">
              <button type="submit" className="button button-primary">
                Request Personalised Demo <ArrowRightIcon size={17} />
              </button>
              <a
                className="button button-outline"
                href="https://btrained.baigenlabs.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact Baigen Technolabs
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default DemoModal;
