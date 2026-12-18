
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ShieldCheck,
  LogOut,
  User,
  ScanSearch,
  History,
  LayoutDashboard,
  ArrowRight
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Dashboard() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const fullName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "User";

  // Handle logout
  const handleLogout = async () => {

    setError("");
    setLoggingOut(true);

    try {

      await logout();

      navigate("/login", { replace: true });

    } catch (err) {

      setError(err.message || "Logout failed.");

    } finally {

      setLoggingOut(false);

    }
  };

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}

      <nav className="border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">

          <Link to="/" className="flex items-center gap-2">

            <ShieldCheck
              size={32}
              className="text-blue-400"
            />

            <h1 className="text-2xl font-bold">
              Job<span className="text-blue-400">Shield</span>
            </h1>

          </Link>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 px-4 py-2 rounded-lg cursor-pointer disabled:opacity-50"
          >

            <LogOut size={18} />

            {loggingOut ? "Logging out..." : "Logout"}

          </button>

        </div>

      </nav>

      {/* Main Content */}

      <main className="max-w-7xl mx-auto px-6 py-12">

        {error && (
          <p role="alert" className="text-red-400 mb-4">
            {error}
          </p>
        )}

        {/* Welcome Section */}

        <div className="flex items-center gap-2 text-blue-400 mb-4">

          <LayoutDashboard size={22} />
          Dashboard

        </div>

        <h2 className="text-3xl md:text-4xl font-bold">

          Welcome, {fullName}!

        </h2>

        <p className="text-slate-400 mt-3">

          Protect your career by analyzing suspicious job postings.

        </p>

        {/* User Information */}

        <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-6 flex items-center gap-4">

          <div className="bg-blue-500/10 rounded-full p-4">

            <User size={30} className="text-blue-400" />

          </div>

          <div className="min-w-0">

            <h3 className="text-xl font-semibold">
              {fullName}
            </h3>

            <p className="text-slate-400 break-all">
              {user?.email}
            </p>

            <p className="text-green-400 text-sm mt-2">
              Successfully authenticated
            </p>

          </div>

        </div>

        {/* Quick Action Cards */}

        <h2 className="text-2xl font-bold mt-12 mb-6">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Analyze Job Card */}

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition">

            <ScanSearch
              size={36}
              className="text-blue-400"
            />

            <h3 className="text-xl font-bold mt-4">
              Analyze a Job
            </h3>

            <p className="text-slate-400 mt-3">
              Check suspicious job descriptions for potential fraud indicators.
            </p>

            <Link
              to="/analyze"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg mt-6"
            >
              Analyze Job
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* History Card */}

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition">

            <History
              size={36}
              className="text-blue-400"
            />

            <h3 className="text-xl font-bold mt-4">
              Analysis History
            </h3>

            <p className="text-slate-400 mt-3">
              View your previously analyzed job postings.
            </p>

            <Link
              to="/history"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg mt-6"
            >
              View History
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </main>

    </div>

  );
}

export default Dashboard;
