import { useEffect, useState } from "react";
import api from "../api/axios";

const MyAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cancellingId, setCancellingId] = useState(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/appointments/my");

      setAppointments(res.data.appointments || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (appointmentId) => {
    const confirmed = window.confirm("Cancel this appointment?");

    if (!confirmed) return;

    try {
      setCancellingId(appointmentId);

      await api.patch(`/appointments/${appointmentId}/cancel`);

      // SAFE STATE UPDATE (no stale state bug)
      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === appointmentId
            ? {
                ...appt,
                status: "cancelled",
              }
            : appt,
        ),
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel appointment");
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return <div className="max-w-5xl mx-auto p-6">Loading appointments...</div>;
  }

  if (error) {
    return <div className="max-w-5xl mx-auto p-6 text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Appointments</h1>

      {appointments.length === 0 ? (
        <div className="border rounded-lg p-6 text-gray-500">
          No appointments found.
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div
              key={appointment._id}
              className="border rounded-lg p-5 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold">
                    {appointment.provider?.name}
                  </h2>

                  <p className="text-gray-600">
                    {appointment.provider?.specialty}
                  </p>

                  <p className="mt-2">
                    Date: {new Date(appointment.date).toLocaleDateString()}
                  </p>

                  <p>
                    Time: {appointment.startTime} - {appointment.endTime}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded text-sm ${
                    appointment.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {appointment.status}
                </span>
              </div>

              {appointment.status !== "cancelled" && (
                <button
                  onClick={() => handleCancel(appointment._id)}
                  disabled={cancellingId === appointment._id}
                  className="mt-4 bg-red-500 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                  {cancellingId === appointment._id
                    ? "Cancelling..."
                    : "Cancel Appointment"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointmentsPage;
