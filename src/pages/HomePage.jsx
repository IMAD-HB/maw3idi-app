import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero */}

      <section className="text-center py-20">
        <h1 className="text-5xl font-bold mb-6">
          Book Appointments Easily
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Maw3idi helps clients book appointments with
          healthcare providers, consultants, and service
          professionals without endless phone calls.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/providers"
            className="bg-black text-white px-6 py-3 rounded"
          >
            Browse Providers
          </Link>

          {!user && (
            <Link
              to="/register"
              className="border px-6 py-3 rounded"
            >
              Get Started
            </Link>
          )}
        </div>
      </section>

      {/* Features */}

      <section className="grid md:grid-cols-3 gap-6 py-12">
        <div className="border rounded-lg p-6">
          <h2 className="font-semibold text-lg mb-2">
            Find Providers
          </h2>

          <p className="text-gray-600">
            Browse approved providers and discover
            available services.
          </p>
        </div>

        <div className="border rounded-lg p-6">
          <h2 className="font-semibold text-lg mb-2">
            Book Online
          </h2>

          <p className="text-gray-600">
            Schedule appointments in seconds without
            making phone calls.
          </p>
        </div>

        <div className="border rounded-lg p-6">
          <h2 className="font-semibold text-lg mb-2">
            Manage Appointments
          </h2>

          <p className="text-gray-600">
            Track upcoming bookings and cancel when
            needed.
          </p>
        </div>
      </section>

      {/* User Quick Actions */}

      {user && (
        <section className="border rounded-lg p-8 mt-8">
          <h2 className="text-2xl font-semibold mb-4">
            Welcome back, {user.name}
          </h2>

          {user.role === "client" && (
            <Link
              to="/appointments"
              className="bg-black text-white px-4 py-2 rounded"
            >
              View My Appointments
            </Link>
          )}

          {user.role === "provider" && (
            <Link
              to="/provider/dashboard"
              className="bg-black text-white px-4 py-2 rounded"
            >
              Open Dashboard
            </Link>
          )}

          {user.role === "admin" && (
            <Link
              to="/admin/dashboard"
              className="bg-black text-white px-4 py-2 rounded"
            >
              Open Admin Dashboard
            </Link>
          )}
        </section>
      )}
    </div>
  );
};

export default HomePage;