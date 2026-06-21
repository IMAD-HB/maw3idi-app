import { useEffect, useState } from "react";

import api from "../api/axios";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const ProviderDashboardPage = () => {
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    name: "",
    specialty: "",
    bio: "",
    phone: "",
  });

  const [availability, setAvailability] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [profileLoading, setProfileLoading] = useState(false);

  const [availabilityLoading, setAvailabilityLoading] = useState(false);

  const [availabilityForm, setAvailabilityForm] = useState({
    dayOfWeek: 1,
    startTime: "",
    endTime: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await api.get("/providers/me");

        const provider = profileRes.data.provider;

        setProfile({
          name: provider.name || "",
          specialty: provider.specialty || "",
          bio: provider.bio || "",
          phone: provider.phone || "",
        });

        const [availabilityRes, appointmentsRes] = await Promise.all([
          api.get(`/availability/${provider._id}`),
          api.get("/appointments/my"),
        ]);

        setAvailability(
          [...(availabilityRes.data.availability || [])].sort(
            (a, b) => a.dayOfWeek - b.dayOfWeek,
          ),
        );

        setAppointments(appointmentsRes.data.appointments || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    try {
      setProfileLoading(true);

      await api.patch("/providers/me", profile);

      alert("Profile updated");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update profile");
    } finally {
      setProfileLoading(false);
    }
  };

  const handleAvailabilityChange = (e) => {
    setAvailabilityForm({
      ...availabilityForm,
      [e.target.name]:
        e.target.name === "dayOfWeek" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleAvailabilitySubmit = async (e) => {
    e.preventDefault();

    try {
      setAvailabilityLoading(true);

      const res = await api.post("/availability", availabilityForm);

      setAvailability((prev) =>
        [...prev, res.data.availability].sort(
          (a, b) => a.dayOfWeek - b.dayOfWeek,
        ),
      );

      setAvailabilityForm({
        dayOfWeek: 1,
        startTime: "",
        endTime: "",
      });
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add availability");
    } finally {
      setAvailabilityLoading(false);
    }
  };

  const handleDeleteAvailability = async (id) => {
    const confirmed = window.confirm("Delete this availability slot?");

    if (!confirmed) return;

    try {
      await api.delete(`/availability/${id}`);

      setAvailability((prev) => prev.filter((slot) => slot._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete availability");
    }
  };

  if (loading) {
    return <div className="max-w-6xl mx-auto p-6">Loading dashboard...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Provider Dashboard</h1>

      {/* Profile */}

      <section className="border rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Profile</h2>

        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            placeholder="Name"
            className="w-full border rounded p-2"
          />

          <input
            type="text"
            name="specialty"
            value={profile.specialty}
            onChange={handleProfileChange}
            placeholder="Specialty"
            className="w-full border rounded p-2"
          />

          <input
            type="text"
            name="phone"
            value={profile.phone}
            onChange={handleProfileChange}
            placeholder="Phone"
            className="w-full border rounded p-2"
          />

          <textarea
            name="bio"
            value={profile.bio}
            onChange={handleProfileChange}
            placeholder="Bio"
            rows={4}
            className="w-full border rounded p-2"
          />

          <button
            type="submit"
            disabled={profileLoading}
            className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {profileLoading ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </section>

      {/* Availability */}

      <section className="border rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Availability</h2>

        <form
          onSubmit={handleAvailabilitySubmit}
          className="grid md:grid-cols-4 gap-4 mb-6"
        >
          <select
            name="dayOfWeek"
            value={availabilityForm.dayOfWeek}
            onChange={handleAvailabilityChange}
            className="border rounded p-2"
          >
            {DAYS.map((day, index) => (
              <option key={index} value={index}>
                {day}
              </option>
            ))}
          </select>

          <input
            type="time"
            name="startTime"
            value={availabilityForm.startTime}
            onChange={handleAvailabilityChange}
            className="border rounded p-2"
          />

          <input
            type="time"
            name="endTime"
            value={availabilityForm.endTime}
            onChange={handleAvailabilityChange}
            className="border rounded p-2"
          />

          <button
            type="submit"
            disabled={availabilityLoading}
            className="bg-black text-white rounded px-4 py-2"
          >
            Add Slot
          </button>
        </form>

        {availability.length === 0 ? (
          <p className="text-gray-500">No availability configured.</p>
        ) : (
          <div className="space-y-2">
            {availability.map((slot) => (
              <div
                key={slot._id}
                className="border rounded p-3 flex justify-between items-center"
              >
                <span>
                  {DAYS[slot.dayOfWeek]}
                  {" • "}
                  {slot.startTime}
                  {" - "}
                  {slot.endTime}
                </span>

                <button
                  onClick={() => handleDeleteAvailability(slot._id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Incoming Appointments */}

      <section className="border rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Incoming Appointments</h2>

        {appointments.length === 0 ? (
          <p className="text-gray-500">No appointments yet.</p>
        ) : (
          <div className="space-y-3">
            {appointments.map((appointment) => (
              <div key={appointment._id} className="border rounded p-4">
                <h3 className="font-semibold">{appointment.client?.name}</h3>

                <p>{appointment.client?.email}</p>

                <p className="mt-2">
                  {new Date(appointment.date).toLocaleDateString()}
                </p>

                <p>
                  {appointment.startTime}
                  {" - "}
                  {appointment.endTime}
                </p>

                <p className="mt-2 capitalize">Status: {appointment.status}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ProviderDashboardPage;
