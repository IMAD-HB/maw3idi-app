import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";

const ProvidersPage = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        setLoading(true);

        const res = await api.get("/providers");

        setProviders(res.data.providers || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load providers");
      } finally {
        setLoading(false);
      }
    };

    fetchProviders();
  }, []);

  const filteredProviders = providers.filter((p) => {
    const q = search.toLowerCase().trim();

    if (!q) return true;

    return (
      (p.name || "").toLowerCase().includes(q) ||
      (p.specialty || "").toLowerCase().includes(q)
    );
  });

  if (loading) return <Loader />;

  if (error)
    return <div className="max-w-6xl mx-auto p-6 text-red-500">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Providers</h1>

      <input
        type="text"
        placeholder="Search by name or specialty..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded p-3 mb-6"
      />

      {/* EMPTY STATE */}
      {providers.length === 0 ? (
        <div className="text-center text-gray-500 border rounded p-8">
          No providers available yet.
        </div>
      ) : filteredProviders.length === 0 ? (
        <div className="text-center text-gray-500 border rounded p-8">
          No matching providers.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProviders.map((provider) => (
            <Link
              key={provider._id}
              to={`/providers/${provider._id}`}
              className="border rounded-lg p-5 hover:shadow-md transition"
            >
              <h2 className="font-bold text-lg">{provider.name}</h2>

              <p className="text-gray-600 mt-2">
                {provider.specialty || "General"}
              </p>

              <p className="mt-4 text-sm text-blue-600">View details →</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProvidersPage;
