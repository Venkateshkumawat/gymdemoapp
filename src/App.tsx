import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Gyms } from './pages/Gyms';
import { Members } from './pages/Members';
import { Trainers } from './pages/Trainers';
import { Plans } from './pages/Plans';
import { Payments } from './pages/Payments';
import { Attendance } from './pages/Attendance';
import { Workouts } from './pages/Workouts';
import { DietPlans } from './pages/DietPlans';
import { Settings } from './pages/Settings';
import { CheckIn } from './pages/CheckIn';

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          
          {/* Protected Dashboard Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/gyms" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Gyms />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/members" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Members />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/trainers" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Trainers />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/plans" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Plans />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/payments" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Payments />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/attendance" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Attendance />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/workouts" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Workouts />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/diet-plans" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DietPlans />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/check-in" element={
            <ProtectedRoute>
              <DashboardLayout>
                <CheckIn />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/settings" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Settings />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
      </DataProvider>
    </AuthProvider>
  );
}
