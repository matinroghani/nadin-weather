import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";

import useAuth from "../features/auth/hooks/useAuth";

import GuestRoute from "../features/auth/components/GuestRoute";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

import DashboardProvider from "../features/dashboard/context/DashboardProvider";

import MainLayout from "../layouts/MainLayout";

const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const DashboardPage = lazy(() => import("../pages/dashboard/DashboardPage"));

function PageLoader() {
  return (
    <Box
      sx={{
        minHeight: "50vh",
        display: "grid",
        placeItems: "center",
      }}
    >
      <CircularProgress />
    </Box>
  );
}

export default function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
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
            <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
          }
        />
      </Routes>
    </Suspense>
  );
}
