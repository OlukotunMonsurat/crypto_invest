import "./PlanCard.css";
import { Link } from "react-router-dom";

function PlanCard({ title, min, returnRate, duration, highlight }) {
  return (
    <div className={`plan-card ${highlight ? "highlight" : ""}`}>
      {highlight && <div className="popular">Most Popular</div>}

      <h3>{title}</h3>

      <p><strong>Minimum:</strong> {min}</p>
      <p><strong>Daily Return:</strong> {returnRate}</p>
      <p><strong>Duration:</strong> {duration}</p>

      <Link to="/start" className="plan-btn">
        Start Now
      </Link>
    </div>
  );
}

export default PlanCard;