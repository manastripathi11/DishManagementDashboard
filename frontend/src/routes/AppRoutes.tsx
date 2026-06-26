import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { DashboardPage } from "../pages/DashboardPage";

export const AppRoutes = () => (
  <Routes>
    <Route
      path="/"
      element={
        <DashboardLayout>
          <DashboardPage />
        </DashboardLayout>
      }
    />
    <Route path="*" element={<Navigate replace to="/" />} />
  </Routes>
);
