export function NextStepsPanel({ warnings, nextSteps }: { warnings: string[]; nextSteps: string[] }) {
  return (
    <section className="report-card">
      <p className="kicker">Buyer next steps</p>
      {warnings.length > 0 ? (
        <div className="warning-box">
          {warnings.map((warning) => (
            <p key={warning}>{warning}</p>
          ))}
        </div>
      ) : null}
      <ul className="next-list">
        {nextSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
    </section>
  );
}
