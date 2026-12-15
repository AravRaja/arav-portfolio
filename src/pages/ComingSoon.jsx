import { Link } from "react-router-dom";
import "./Portfolio.css";

export default function ComingSoon({ section }) {
  return (
    <main className="portfolio-page">
      <div className="portfolio-inner">
        <p className="portfolio-kicker">Arav Raja / {section}</p>
        <h1 className="portfolio-heading">Coming soon.</h1>
        <footer className="portfolio-footer">
          <span>Robotics / Machine learning / Software</span>
          <div>
            <Link to="/">Back to the decks ↗</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
