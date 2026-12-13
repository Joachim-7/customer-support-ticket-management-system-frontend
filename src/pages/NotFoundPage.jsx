import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main>
      <h2>Page not found</h2>
      <Link to="/">Back to Home</Link>
    </main>
  );
}

export default NotFoundPage;
