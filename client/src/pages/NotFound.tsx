import { AlertCircle, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="error-page">
      <AlertCircle size={42} aria-hidden="true" />
      <span className="utility-label">ERROR / 404</span>
      <h1>That route is not marked.</h1>
      <p>
        The page may have moved. Return to Urban Snow Patrol and continue from
        the main page.
      </p>
      <a className="button button-orange" href="/">
        <Home size={16} aria-hidden="true" /> Return home
      </a>
    </main>
  );
}
