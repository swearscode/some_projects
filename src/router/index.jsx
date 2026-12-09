import { Routes, Route, Navigate } from "react-router-dom"

import Login from "../auth/Login"
import ProtectedRoute from "../auth/ProtectedRoute"
import Dashboard from "../pages/Dashboard"
import MapView from "../pages/MapView"

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/map/:mapId"
        element={
          <ProtectedRoute>
            <MapView />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
