import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PageLoader from "./components/PageLoader";


// Lazy-loaded pages
const Login = lazy(() => import("./pages/Login"));

const Register = lazy(() => import("./pages/Register"));

const AnalyzeJob = lazy(() => import("./pages/AnalyzeJob"));

const Dashboard = lazy(() => import("./pages/Dashboard"));

const History = lazy(() => import("./pages/History"));


function App() {
  return (

    <BrowserRouter>

      <AuthProvider>

        <Suspense fallback={<PageLoader />}>

          <Routes>

            {/* Public Routes */}

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />


            {/* Protected Routes */}

            <Route
              path="/analyze"
              element={
                <ProtectedRoute>
                  <AnalyzeJob />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  <History />
                </ProtectedRoute>
              }
            />

          </Routes>

        </Suspense>

      </AuthProvider>

    </BrowserRouter>

  );
}

export default App;