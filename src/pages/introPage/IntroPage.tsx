import { Link } from "react-router-dom";
import "./IntroPage.css";

export default function HomePage() {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">
          Welcome to the User Information Viewer System
        </h1>

        <Link to="/users" className="home-button">
          View Users
        </Link>
      </div>
    </div>
  );
}
