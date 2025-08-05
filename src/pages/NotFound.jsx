import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-100 text-center px-4">
      <h1 className="text-5xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-6">Oops! Page not found.</p>
      <div className="flex gap-4">
        <Link
          to="/"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Go Home
        </Link>
        <Link
          to="/login"
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
