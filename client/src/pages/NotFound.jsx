import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="my-4">Page not found</p>
      <Link to="/login" className="text-blue-600">
        Go Home
      </Link>
    </div>
  );
}
