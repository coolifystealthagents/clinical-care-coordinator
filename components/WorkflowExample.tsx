export function WorkflowExample() {
  return (
    <section className="workflow-example" aria-labelledby="workflow-example-title">
      <header>
        <p className="example-label">Illustrative workflow</p>
        <h2 id="workflow-example-title">When a referral arrives incomplete</h2>
        <p>A referral reaches the front desk without the destination office’s intake form.</p>
      </header>
      <ol className="example-stages">
        <li><strong>Receive</strong><p>Log the referral source and the document that is missing.</p></li>
        <li><strong>Coordinate</strong><p>Request the approved form through the practice’s designated channel.</p></li>
        <li><strong>Hand back</strong><p>Send the completed packet to the designated reviewer. Clinical urgency stays with licensed staff.</p></li>
      </ol>
    </section>
  );
}
