import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProvidersPage from "./pages/ProvidersPage.jsx";
import ProviderDetailsPage from "./pages/ProviderDetailsPage.jsx";
import MyAppointmentsPage from "./pages/MyAppointmentsPage.jsx";
import ProviderDashboardPage from "./pages/ProviderDashboardPage.jsx";
import AdminDashboardPage from "./pages/AdminDashboardPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="max-w-7xl mx-auto p-4">
        <Routes>
          {/* Public */}

          <Route path="/" element={<HomePage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />

          <Route path="/providers" element={<ProvidersPage />} />

          <Route path="/providers/:id" element={<ProviderDetailsPage />} />

          {/* Client */}

          <Route
            path="/appointments"
            element={
              <ProtectedRoute>
                <MyAppointmentsPage />
              </ProtectedRoute>
            }
          />

          {/* Provider */}

          <Route
            path="/provider/dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute role="provider">
                  <ProviderDashboardPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* Admin */}

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute role="admin">
                  <AdminDashboardPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* 404 */}

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
