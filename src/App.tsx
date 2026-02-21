import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Announcements from './pages/Announcements';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import HoDDashboard from './pages/HoDDashboard';
import DeanDashboard from './pages/DeanDashboard';
import Messaging from './pages/Messaging';
import Profile from './pages/Profile';

const DashboardRoutes: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" />;

  return (
    <Routes>
      <Route index element={
        user.role === 'ADMIN' ? <AdminDashboard /> : 
        user.role === 'HOD' ? <HoDDashboard /> : <DeanDashboard />
      } />
      
      {/* Role specific sub-routes can be added here if needed, 
          but for simplicity we handle general dashboard views */}
      
      {/* Common Dashboard Pages */}
      <Route path="profile" element={<Profile />} />
      <Route path="messages" element={<Messaging />} />
      
      {/* Admin specific */}
      <Route path="admin/departments" element={<AdminDashboard />} />
      <Route path="admin/staff" element={<AdminDashboard />} />
      <Route path="admin/hods" element={<AdminDashboard />} />
      <Route path="admin/programs" element={<AdminDashboard />} />
      <Route path="admin/campuses" element={<AdminDashboard />} />
      <Route path="admin/announcements" element={<AdminDashboard />} />
      <Route path="admin/messages" element={<Messaging />} />

      {/* HoD specific */}
      <Route path="hod/courses" element={<HoDDashboard />} />
      <Route path="hod/leaves" element={<HoDDashboard />} />
      <Route path="hod/reports" element={<HoDDashboard />} />
      <Route path="hod/messages" element={<Messaging />} />

      {/* Dean specific */}
      <Route path="dean/staff" element={<DeanDashboard />} />
      <Route path="dean/approvals" element={<DeanDashboard />} />
      <Route path="dean/programs" element={<DeanDashboard />} />
      <Route path="dean/reports" element={<DeanDashboard />} />
      <Route path="dean/messages" element={<Messaging />} />

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard/*" element={<DashboardRoutes />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
};

export default App;