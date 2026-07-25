import { Link } from "react-router";
import "../styles/notFound.css";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link to="/" className="home-btn">
        Back to Dashboard
      </Link>
    </section>
  );
}

export default NotFound;