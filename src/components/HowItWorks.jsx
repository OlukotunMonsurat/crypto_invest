import "./HowItWorks.css";

function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Choose a Plan",
      description: "Select a plan that matches your deposit preference.",
    },
    {
      number: 2,
      title: "Submit Details",
      description: "Fill the request form and copy the BTC wallet address.",
    },
    {
      number: 3,
      title: "Pay & Paste TXID",
      description: "Send BTC and paste your transaction hash for faster verification.",
    },
  ];

  return (
    <section className="how-section">
      <h2>How It Works</h2>
    
      <div className="how-grid">
        {steps.map((step) => (
          <div key={step.number} className="how-card">
            <div className="step-circle">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;