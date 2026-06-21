import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="max-w-3xl mx-auto p-10 text-center">
      <h1 className="text-5xl font-bold mb-4">404</h1>

      <p className="text-gray-600 mb-6">
        The page you're looking for doesn't exist.
      </p>

      <Link to="/" className="bg-black text-white px-4 py-2 rounded">
        Go Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
