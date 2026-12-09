import { CheckIcon, MinusIcon } from "./Icons.jsx";

const rows = [
  ["Generic learning platform", "Your branded academy"],
  ["Limited brand identity", "Custom branding options"],
  ["Separate learning activities", "Connected learning environment"],
  ["Basic course delivery", "AI-assisted learning direction"],
  ["Third-party learner experience", "Your own learning destination"],
];

function Comparison() {
  return (
    <section className="comparison-section section-pad" id="comparison">
      <div className="container">
        <div className="lined-heading">
          <h2>A Different Approach to Online Learning.</h2>
          <p>See how BTrained replaces fragmented third-party tools with your own branded destination.</p>
        </div>

        <div
          className="comparison-table"
          role="table"
          aria-label="Traditional approach compared with BTrained approach"
        >
          <div className="comparison-row comparison-head" role="row">
            <span role="columnheader">Traditional approach</span>
            <span role="columnheader">BTrained approach</span>
          </div>
          {rows.map(([traditional, btrained]) => (
            <div className="comparison-row" role="row" key={traditional}>
              <div role="cell" className="cell-traditional">
                <i className="compare-badge is-muted" aria-hidden="true">
                  <MinusIcon size={13} />
                </i>
                <div>
                  <span className="mobile-col-label">Traditional approach</span>
                  <span>{traditional}</span>
                </div>
              </div>
              <div role="cell" className="cell-btrained">
                <i className="compare-badge is-brand" aria-hidden="true">
                  <CheckIcon size={13} />
                </i>
                <div>
                  <span className="mobile-col-label">BTrained approach</span>
                  <strong>{btrained}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Comparison;
