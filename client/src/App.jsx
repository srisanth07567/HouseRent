import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import PropertyListings from './pages/PropertyListings';
import PropertyDetail from './pages/PropertyDetail';
import AddEditProperty from './pages/AddEditProperty';
import Login from './pages/Login';
import Register from './pages/Register';
import TenantDashboard from './pages/TenantDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import BillingPage from './pages/BillingPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container d-flex flex-column">
          <Navbar />
          <main className="flex-grow-1 d-flex flex-column">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/properties" element={<PropertyListings />} />
              <Route path="/properties/:id" element={<PropertyDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Common User Routes */}
              <Route element={<ProtectedRoute roles={['tenant', 'owner', 'admin']} />}>
                <Route path="/billing" element={<BillingPage />} />
                <Route path="/billing/:id" element={<BillingPage />} />
              </Route>

              {/* Protected Tenant Routes */}
              <Route element={<ProtectedRoute roles={['tenant']} />}>
                <Route path="/tenant-dashboard" element={<TenantDashboard />} />
              </Route>

              {/* Protected Owner / Admin Routes */}
              <Route element={<ProtectedRoute roles={['owner', 'admin']} />}>
                <Route path="/owner-dashboard" element={<OwnerDashboard />} />
                <Route path="/add-property" element={<AddEditProperty />} />
                <Route path="/edit-property/:id" element={<AddEditProperty />} />
              </Route>

              {/* Protected Admin Routes */}
              <Route element={<ProtectedRoute roles={['admin']} />}>
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
              </Route>
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
