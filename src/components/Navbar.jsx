import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-2xl">
          Maw3idi
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/providers" className="hover:underline">
            Providers
          </Link>

          {user?.role === "client" && (
            <Link to="/appointments" className="hover:underline">
              My Appointments
            </Link>
          )}

          {user?.role === "provider" && (
            <Link to="/provider/dashboard" className="hover:underline">
              Dashboard
            </Link>
          )}

          {user?.role === "admin" && (
            <Link to="/admin/dashboard" className="hover:underline">
              Admin Dashboard
            </Link>
          )}

          {!user ? (
            <>
              <Link to="/login" className="hover:underline">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-black text-white px-3 py-2 rounded"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="bg-gray-100 px-3 py-1 rounded text-sm">
                {user.name}
              </span>

              <button
                onClick={logout}
                className="border px-3 py-2 rounded hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
