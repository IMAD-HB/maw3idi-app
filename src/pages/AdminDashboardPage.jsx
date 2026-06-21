import { useEffect, useState } from "react";
import api from "../api/axios";

const AdminDashboardPage = () => {
  const [loading, setLoading] = useState(true);

  const [providers, setProviders] = useState([]);
  const [stats, setStats] = useState(null);

  const [error, setError] = useState("");
  const [approvingId, setApprovingId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [providersRes, statsRes] = await Promise.all([
          api.get("/admin/providers"),
          api.get("/admin/stats"),
        ]);

        setProviders(providersRes.data.providers || []);
        setStats(statsRes.data.stats || null);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load admin dashboard",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleApprove = async (id) => {
    try {
      setApprovingId(id);

      await api.patch(`/admin/providers/${id}/approve`);

      setProviders((prev) =>
        prev.map((provider) =>
          provider._id === id ? { ...provider, isApproved: true } : provider,
        ),
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to approve provider");
    } finally {
      setApprovingId(null);
    }
  };

  if (loading) {
    return <div className="max-w-6xl mx-auto p-6">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="max-w-6xl mx-auto p-6 text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* STATS */}
      {stats && (
        <section className="grid md:grid-cols-3 gap-4">
          <div className="border rounded-lg p-6">
            <h2 className="text-gray-500">Total Users</h2>
            <p className="text-3xl font-bold mt-2">{stats.users}</p>
          </div>

          <div className="border rounded-lg p-6">
            <h2 className="text-gray-500">Providers</h2>
            <p className="text-3xl font-bold mt-2">{stats.providers}</p>
          </div>

          <div className="border rounded-lg p-6">
            <h2 className="text-gray-500">Appointments</h2>
            <p className="text-3xl font-bold mt-2">{stats.appointments}</p>
          </div>
        </section>
      )}

      {/* PROVIDERS */}
      <section className="border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Provider Management</h2>

        {providers.length === 0 ? (
          <p className="text-gray-500">No providers found.</p>
        ) : (
          <div className="space-y-3">
            {providers.map((provider) => (
              <div
                key={provider._id}
                className="border rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold">{provider.name}</h3>

                  <p className="text-gray-600">{provider.email}</p>

                  <p className="text-gray-600">{provider.specialty}</p>
                </div>

                {provider.isApproved ? (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
                    Approved
                  </span>
                ) : (
                  <button
                    onClick={() => handleApprove(provider._id)}
                    disabled={approvingId === provider._id}
                    className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
                  >
                    {approvingId === provider._id ? "Approving..." : "Approve"}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminDashboardPage;
