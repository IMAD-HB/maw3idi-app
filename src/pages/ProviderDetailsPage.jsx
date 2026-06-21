import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const ProviderDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [provider, setProvider] = useState(null);
  const [availability, setAvailability] = useState([]);

  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  useEffect(() => {
    const fetchProvider = async () => {
      try {
        setLoading(true);
        setError("");

        const [providerRes, availabilityRes] = await Promise.all([
          api.get(`/providers/${id}`),
          api.get(`/availability/${id}`),
        ]);

        setProvider(providerRes.data.provider);

        setAvailability(
          [...(availabilityRes.data.availability || [])].sort(
            (a, b) => a.dayOfWeek - b.dayOfWeek,
          ),
        );
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load provider");
      } finally {
        setLoading(false);
      }
    };

    fetchProvider();
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();

    if (bookingLoading) return;

    try {
      setBookingLoading(true);
      setSuccessMessage("");

      await api.post("/appointments", {
        provider: id,
        date,
        startTime,
        endTime,
      });

      setSuccessMessage("Appointment booked successfully");

      setDate("");
      setStartTime("");
      setEndTime("");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return <div className="max-w-4xl mx-auto p-6">Loading provider...</div>;
  }

  if (error) {
    return <div className="max-w-4xl mx-auto p-6 text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Provider Info */}
      <div className="border rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold">{provider.name}</h1>

        <p className="mt-2 text-gray-600">
          {provider.specialty || "No specialty provided"}
        </p>

        {provider.email && (
          <p className="mt-2 text-gray-600">{provider.email}</p>
        )}

        {provider.phone && <p className="mt-2">Phone: {provider.phone}</p>}

        <div className="mt-4">
          <h2 className="font-semibold mb-2">About</h2>

          <p className="text-gray-700">
            {provider.bio || "No biography available."}
          </p>
        </div>
      </div>

      {/* Availability */}
      <div className="border rounded-lg p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">Availability</h2>

        {availability.length === 0 ? (
          <p className="text-gray-500">No availability configured yet.</p>
        ) : (
          <div className="space-y-2">
            {availability.map((slot) => (
              <div
                key={slot._id}
                className="border rounded p-3 flex justify-between"
              >
                <span className="font-medium">{DAYS[slot.dayOfWeek]}</span>

                <span>
                  {slot.startTime} - {slot.endTime}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Form */}
      {user?.role === "client" && (
        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Book Appointment</h2>

          {successMessage && (
            <div className="mb-4 rounded bg-green-100 p-3 text-green-700">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleBook} className="space-y-4">
            <div>
              <label className="block mb-1">Date</label>

              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border rounded p-2"
                required
              />
            </div>

            <div>
              <label className="block mb-1">Start Time</label>

              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full border rounded p-2"
                required
              />
            </div>

            <div>
              <label className="block mb-1">End Time</label>

              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full border rounded p-2"
                required
              />
            </div>

            <button
              type="submit"
              disabled={bookingLoading}
              className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
            >
              {bookingLoading ? "Booking..." : "Book Appointment"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ProviderDetailsPage;
