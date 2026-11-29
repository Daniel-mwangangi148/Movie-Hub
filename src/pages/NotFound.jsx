import { Link } from "react-router-dom";

function NotFound() {
  // Give visitors a clear way back when a route does not exist.
  // Keep the recovery link prominent so a broken URL is easy to leave.
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 text-center">

      <h1 className="text-8xl font-bold text-red-600">
        404
      </h1>

      <h2 className="text-3xl font-bold text-white mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3 max-w-md">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="
          mt-8
          bg-red-600
          hover:bg-red-700
          px-6
          py-3
          rounded-xl
          font-semibold
          transition
        "
      >
        ← Back to Home
      </Link>

    </div>
  );
}

export default NotFound;
