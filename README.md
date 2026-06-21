📅 Maw3idi – Frontend

A modern appointment booking frontend built with React + Vite + Tailwind CSS.
This application allows users to browse service providers, book appointments, and manage schedules with role-based dashboards for clients, providers, and admins.

🚀 Live Demo
Frontend: https://your-vercel-url.vercel.app
Backend API: https://maw3idi-api.onrender.com/api

📌 Features
👤 Authentication
User registration (client / provider)
Login with JWT authentication
Persistent sessions using localStorage
🏥 Client Features
Browse approved service providers
View provider details and availability
Book appointments
View and cancel bookings
🧑‍⚕️ Provider Features
Provider dashboard
Manage profile (bio, specialty, phone)
Set weekly availability
View incoming appointments
🛠 Admin Features
Admin dashboard
View platform statistics
Approve new providers
Monitor system activity

🧱 Tech Stack
React (Vite)
React Router DOM
Axios
Tailwind CSS
Context API (Auth management)

📁 Project Structure
src/
│
├── api/ # Axios instance
├── components/ # Reusable UI components
│ ├── Navbar.jsx
│ ├── ProtectedRoute.jsx
│ ├── RoleRoute.jsx
│ └── Loader.jsx
│
├── context/ # Auth context
│ └── AuthContext.jsx
│
├── pages/ # Application pages
│ ├── HomePage.jsx
│ ├── LoginPage.jsx
│ ├── RegisterPage.jsx
│ ├── ProvidersPage.jsx
│ ├── ProviderDetailsPage.jsx
│ ├── MyAppointmentsPage.jsx
│ ├── ProviderDashboardPage.jsx
│ └── AdminDashboardPage.jsx
│
├── App.jsx
└── main.jsx
⚙️ Installation & Setup

1. Clone the repository
   git clone https://github.com/your-username/maw3idi-frontend.git
   cd maw3idi-frontend
2. Install dependencies
   npm install
3. Create environment variables

Create a .env file in the root:

VITE_API_URL=https://maw3idi-api.onrender.com/api 4. Run development server
npm run dev 5. Build for production
npm run build

🌐 Deployment (Vercel)
Push project to GitHub
Import repo in Vercel
Set environment variable:
VITE_API_URL=https://maw3idi-api.onrender.com/api
Deploy

🔐 Role System
Role Permissions
Client Book/cancel appointments
Provider Manage availability & view bookings
Admin Approve providers + view stats

⚠️ Important Notes
Backend must allow CORS from Vercel domain
JWT token is stored in localStorage
Provider must be approved by admin before appearing in list
Appointments prevent overlapping time slots

🧠 Future Improvements
Email notifications for bookings
Calendar UI for scheduling
Pagination for providers
Real-time availability updates
Payment integration (optional SaaS upgrade)

👨‍💻 Author
Built as a full-stack MERN portfolio project focused on real-world scheduling systems.
