import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="dot"></span>
        VaultGrow Capital
      </div>

      <div className="nav-links">
        <a href="#">Plans</a>
        <a href="#">How it works</a>
        <Link to="/start" className="start-btn">
          Start Investment
        </Link>
        <a href="#">Reviews</a>
        <a href="#">Admin</a>
      </div>
    </nav>
  );
}

export default Navbar;