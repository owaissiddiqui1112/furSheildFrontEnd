import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Navigation from './components/Navigation';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import PetOwnerDashboard from './pages/dashboards/PetOwnerDashboard';
import VeterinarianDashboard from './pages/dashboards/VeterinarianDashboard';
import ShelterDashboard from './pages/dashboards/ShelterDashboard';
import ProductsPage from './pages/ProductsPage';
import CareHub from './pages/CareHub';
import AppointmentBooking from './pages/AppointmentBooking';
import FeedbackPage from './pages/FeedbackPage';
import AboutContact from './pages/AboutContact';
import NotificationPanel from './components/NotificationPanel';

function App() {
  return (
    <Router>
      <UserProvider>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
          <Navigation />
          <NotificationPanel />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard/pet-owner" element={<PetOwnerDashboard />} />
            <Route path="/dashboard/veterinarian" element={<VeterinarianDashboard />} />
            <Route path="/dashboard/shelter" element={<ShelterDashboard />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/care-hub" element={<CareHub />} />
            <Route path="/appointments" element={<AppointmentBooking />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="/about" element={<AboutContact />} />

          </Routes>
        </div>
      </UserProvider>
    </Router>
  );
}

export default App;