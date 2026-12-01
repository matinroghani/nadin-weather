import { Routes, Route, Navigate } from "react-router-dom";

import useAuth from "../features/auth/hooks/useAuth";

import GuestRoute from "../features/auth/components/GuestRoute";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

import DashboardProvider from "../features/dashboard/context/DashboardProvider";

import MainLayout from "../layouts/MainLayout";
import LoginPage from "../pages/auth/LoginPage";
import DashboardPage from "../pages/dashboard/DashboardPage";

export default function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />

      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route
          element={
            <DashboardProvider>
              <MainLayout />
            </DashboardProvider>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>
      </Route>

      <Route
        path="*"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />
    </Routes>
  );
}