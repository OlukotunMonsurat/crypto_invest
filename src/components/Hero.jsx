import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="badge">
          Bitcoin-only deposits • Automated growth engine
        </span>

        <h1>
          Invest in Bitcoin with <br />
          Confidence and Precision
        </h1>

        <p>
          Join thousands of investors growing their BTC portfolio with our
          automated investment engine. Transparent returns, secure custody,
          and professional management.
        </p>

        <div className="hero-buttons">
          <Link to="/start" className="primary-btn">
            Start Investment
          </Link>
          <button className="secondary-btn">View Plans</button>
        </div>

        <div className="features">
          <span>✔ Minimum $100 investment</span>
          <span>✔ Transparent daily returns</span>
          <span>✔ Secure wallet integration</span>
        </div>
      </div>

      <div className="hero-right">
        <div className="overview-card">
          <h3>Today's Overview</h3>
          <p className="btc">$42,847.23</p>
          <p className="profit">+2.14% today</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;