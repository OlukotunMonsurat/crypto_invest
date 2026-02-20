import PlanCard from "./PlanCard";
import "./Plans.css";

function Plans() {
  return (
    <section className="plans-section">
      <h2>Choose Your Investment Plan</h2>
      <p className="plans-sub">
        Flexible plans designed for every level of investor
      </p>

      <div className="plans-container">
        <PlanCard
          title="Starter Plan"
          min="$100"
          returnRate="2.5%"
          duration="7 days"
        />

        <PlanCard
          title="Growth Plan"
          min="$500"
          returnRate="4.5%"
          duration="14 days"
          highlight={true}
        />

        <PlanCard
          title="Premium Plan"
          min="$1000"
          returnRate="7%"
          duration="30 days"
        />
      </div>
    </section>
  );
}

export default Plans;